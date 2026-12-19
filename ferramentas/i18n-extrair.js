// Lista (ou aplica) os textos do jogo que vão para tradução.
// node ferramentas/i18n-extrair.js lista   -> imprime JSON com os textos
// node ferramentas/i18n-extrair.js aplica  -> reescreve js/*.js envolvendo os textos com __() / __t()
const a=require(process.env.ACORN||'acorn'),fs=require('fs');
const MODE=process.argv[2]||'lista';
const FILES=['base','jogo','interface','desenho','parallax','menus','online'].map(f=>'js/'+f+'.js');
const isMarkup=s=>/^\s*</.test(s)&&!/>[^<]*[A-Za-zÀ-ú]{2}[^<]*</.test(s)&&!/^[^<]*[A-Za-zÀ-ú]{3}/.test(s);
const looksText=s=>{const t=s.replace(/<[^>]*>/g,' ');
  if(!/[A-Za-zÀ-ú]{2}/.test(t))return false;
  if(/^(rgba?|hsla?)\(|^#[0-9a-f]{3,8}$|px|^[\d. ]+$/i.test(s.trim()))return false;
  if(/^[a-z0-9_.\-#:\[\]=" ()>,*]+$/.test(s)&&!/ [a-zà-ú]{3,}/.test(s))return false;   // chaves, seletores, nomes internos
  if(/^(Key|Arrow|Digit|Space|Enter|Escape|Shift|Control|Backspace|Tab)/.test(s))return false;
  return /[À-ú]|[A-Za-z]{2,} [A-Za-zÀ-ú]|^[A-ZÀ-Ú][a-zà-ú]{2,}|[!?.]$|^ · |^\s|\s$/.test(t);
};
const all=[];
for(const f of FILES){
  const src=fs.readFileSync(f,'utf8');const ast=a.parse(src,{ecmaVersion:2022,locations:true});const edits=[];
  const skipLit=(parent,key)=>parent&&((parent.type==='BinaryExpression'&&/[!=]==?/.test(parent.operator))||(parent.type==='Property'&&key==='key')||(parent.type==='MemberExpression'&&key==='property')||parent.type==='SwitchCase'||(parent.type==='CallExpression'&&key==='arguments'&&parent.callee&&/^(querySelector|querySelectorAll|getElementById|\$|addEventListener|setAttribute|getItem|setItem|removeItem|toggle|add|remove|createElement|includes|indexOf|startsWith|test|sfx)$/.test((parent.callee.property||parent.callee).name||'')));
  const walk=(n,parent,key)=>{if(!n||typeof n.type!=='string')return;
    if(n.type==='Literal'&&typeof n.value==='string'){
      if(!skipLit(parent,key)&&!isMarkup(n.value)&&looksText(n.value)){all.push(n.value);edits.push({s:n.start,e:n.end,lit:n.value})}
      return}
    if(n.type==='TemplateLiteral'&&parent&&parent.type!=='TaggedTemplateExpression'){
      const qs=n.quasis.map(q=>q.value.cooked);
      if(qs.some(q=>looksText(q)&&!isMarkup(q))){qs.forEach(q=>{if(looksText(q))all.push(q)});edits.push({s:n.start,e:n.end,tpl:qs,ex:n.expressions.map(x=>[x.start,x.end])})}
    }
    for(const k in n){const v=n[k];if(Array.isArray(v))v.forEach(x=>walk(x,n,k));else if(v&&typeof v.type==='string')walk(v,n,k)}};
  walk(ast,null,null);
  edits.sort((x,y)=>x.s-y.s);
  // monta o texto novo; edições podem estar dentro das expressões de um template
  const render=(s0,e0)=>{let out='',p=s0;for(const ed of edits){if(ed.s<p||ed.e>e0||ed.s<s0)continue;
      out+=src.slice(p,ed.s);
      if(ed.lit!=null)out+='__('+JSON.stringify(ed.lit)+')';
      else out+='__t('+JSON.stringify(ed.tpl)+(ed.ex.length?','+ed.ex.map(([a1,b1])=>render(a1,b1)).join(','):'')+')';
      p=ed.e}
    return out+src.slice(p,e0)};
  if(MODE==='aplica')fs.writeFileSync(f,render(0,src.length));
}
if(MODE==='lista')console.log(JSON.stringify([...new Set(all)],null,1));else console.log('aplicado em',FILES.length,'arquivos,',all.length,'textos');
