// node tools/check.js : every set must share one full vowel pattern, and no phrase may repeat.
const fs=require('fs'),path=require('path');
const syllables=require('./syllables.js');
const L=fs.readFileSync(path.join(__dirname,'../src/rhymes.txt'),'utf8').split('\n').filter(l=>l&&l[0]!=='#');
const seen=new Map(),by={};let bad=0,n=0;
L.forEach(l=>{const [h,r]=l.split('|'),[e,huli]=h.split(' '),p=r.split('/'),v=p.map(x=>{const y=syllables(x);return huli?y[y.length-1].t.replace(/^[^aeiou]+/,''):y.map(s=>s.v).join('-')});n+=p.length;
 if(p.length!==4||!/^[12]$/.test(e)||new Set(v).size>1){bad++;console.log('MALI',p.map((x,i)=>x+' ['+v[i]+']').join(' / '))}
 const tails=p.map(x=>x.split(' ').pop());if(new Set(tails).size<4){bad++;console.log('ULIT NA DULO',l)}
 p.forEach(x=>{if(seen.has(x)){bad++;console.log('DOBLE',x)}seen.set(x,1)});const k=huli?1:v[0].split('-').length;by[k]=(by[k]||0)+4});
console.log(L.length,'set',n,'parirala',seen.size,'magkakaiba',JSON.stringify(by));process.exit(bad?1:0);
