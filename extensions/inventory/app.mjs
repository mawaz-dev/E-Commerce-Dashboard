import {sample,summarize,search} from './inventory.mjs';
const $=id=>document.getElementById(id);let model=summarize(sample),request=0;
const currency=n=>'PKR '+new Intl.NumberFormat('en-PK').format(n);
const el=(t,v)=>{const n=document.createElement(t);n.textContent=v;return n};
function render(){
 $('metrics').replaceChildren(...[['Products',model.products],['Units in stock',model.units],['Stock value',currency(model.value)],['Reorder candidates',model.reorder],['Out of stock',model.out]].map(([k,v])=>{const b=document.createElement('div');b.append(el('span',k),el('strong',v));return b}));
 const rows=search(model.rows,$('query').value,$('low').checked);
 $('rows').replaceChildren(...rows.map(r=>{const tr=document.createElement('tr'),name=document.createElement('td');name.append(el('strong',r.name),el('small',r.sku));tr.append(name,...[r.category,r.stock,r.reorder,currency(r.stockValue)].map(v=>el('td',v)));const status=el('td',r.status);status.className=r.stock===0?'out':r.needsReorder?'reorder':'good';tr.append(status);return tr}));$('status').textContent=rows.length+' of '+model.products+' products shown.';
}
for(const id of ['query','low'])$(id).addEventListener('input',render);
$('file').addEventListener('change',async()=>{const serial=++request;const file=$('file').files[0];if(!file)return;try{if(file.size>500000)throw new Error('JSON file exceeds 500 KB.');const next=summarize(JSON.parse(await file.text()));if(serial!==request)return;model=next;render()}catch(e){if(serial===request)$('status').textContent=e.message}});
$('reset').addEventListener('click',()=>{request++;model=summarize(sample);$('query').value='';$('low').checked=false;$('file').value='';render()});render();
