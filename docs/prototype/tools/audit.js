module.exports=async(p,label,out)=>{const r=await p.evaluate(()=>{const res=[];const W=innerWidth,H=innerHeight;
const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let t;while(t=tw.nextNode()){const s=t.textContent;if(!s.trim())continue;const el=t.parentElement;const cs=getComputedStyle(el);if(cs.visibility==='hidden'||cs.display==='none')continue;let a=el,vis=true;while(a){const c=getComputedStyle(a);if(c.display==='none'||+c.opacity===0){vis=false;break}a=a.parentElement}if(!vis)continue;
const rg=document.createRange();rg.selectNodeContents(t);const rects=[...rg.getClientRects()].filter(x=>x.width>0);if(!rects.length)continue;
const tops=[...new Set(rects.map(x=>Math.round(x.top)))];
// find split positions by char
let lines=[];if(tops.length>1){let cur='',lt=null;for(let i=0;i<s.length;i++){const r2=document.createRange();r2.setStart(t,i);r2.setEnd(t,i+1);const rr=r2.getClientRects()[0];if(!rr){cur+=s[i];continue}const tp=Math.round(rr.top);if(lt!==null&&Math.abs(tp-lt)>4){lines.push(cur);cur=''}lt=tp;cur+=s[i]}lines.push(cur)}
const bb=rg.getBoundingClientRect();const off=bb.left<-1||bb.right>W+1||bb.top<-1||bb.bottom>H+1;
// overflow beyond nearest box with border/background
let box=el.closest('button,.bub,.why,.ch,.pol,.sg,.want,.hbub,.cbub,.vbub,.btnS,.chf,#nb,.mini,.part,.lens,.phone');let over=false;if(box){const b2=box.getBoundingClientRect();over=bb.left<b2.left-1||bb.right>b2.right+1||bb.top<b2.top-1||bb.bottom>b2.bottom+1}
if(tops.length>1||off||over)res.push({txt:s.trim().slice(0,60),lines:lines.map(x=>x.trim()),off,over})}return res});
if(r.length)out.push(label+': '+JSON.stringify(r))};
