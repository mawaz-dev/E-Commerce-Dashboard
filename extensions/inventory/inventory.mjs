export const sample=[
 {sku:'SKU-101',name:'Desk lamp',category:'Home',stock:18,reorder:10,price:4500},
 {sku:'SKU-102',name:'Notebook',category:'Stationery',stock:4,reorder:10,price:650},
 {sku:'SKU-103',name:'Wireless mouse',category:'Electronics',stock:0,reorder:5,price:2500},
 {sku:'SKU-104',name:'Travel mug',category:'Home',stock:32,reorder:8,price:1900},
 {sku:'SKU-105',name:'USB cable',category:'Electronics',stock:8,reorder:8,price:850},
 {sku:'SKU-106',name:'Pencil set',category:'Stationery',stock:21,reorder:10,price:350}
];
const bounded = (x,max) => Number.isSafeInteger(x)&&x>=0&&x<=max;
export function summarize(items){
 if(!Array.isArray(items)||items.length>1000)throw new Error('Inventory must have at most 1000 items.');
 const seen=new Set();let units=0,value=0,low=0,out=0;
 const rows=items.map(x=>{
  if(!x||typeof x.sku!=='string'||!/^[A-Z0-9-]{1,24}$/.test(x.sku)||seen.has(x.sku)||typeof x.name!=='string'||!x.name.trim()||x.name.length>100||typeof x.category!=='string'||!x.category.trim()||x.category.length>60||!bounded(x.stock,100000)||!bounded(x.reorder,100000)||!bounded(x.price,10000000))throw new Error('Invalid or duplicate inventory item.');
  seen.add(x.sku);units+=x.stock;const amount=x.stock*x.price;value+=amount;const needs=x.stock<=x.reorder;if(needs)low++;if(x.stock===0)out++;
  return {...x,needsReorder:needs,stockValue:amount,status:x.stock===0?'Out of stock':needs?'Reorder':'In stock'};
 });
 if(!Number.isSafeInteger(value))throw new Error('Value exceeds safe integer range.');
 return {products:rows.length,units,value,reorder:low,out,rows};
}
export function search(rows,query,lowOnly){
 const q=query.trim().toLowerCase();return rows.filter(x=>(!lowOnly||x.needsReorder)&&[x.sku,x.name,x.category].some(v=>v.toLowerCase().includes(q)));
}
