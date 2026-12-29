// Tagalog syllables: a consonant cluster gives its first consonant to the syllable before it. "ng" is one consonant.
function syllables(phrase){
  const out=[];
  phrase.split(" ").forEach((w,i)=>{
    const parts=w==="ng"?["ng"]:w.replace(/ng/g,"ŋ").replace(/([aeiou])([^aeiou]?)(?=[^aeiou]*[aeiou])/g,(m,v,c,at,all)=>{
      const next=all[at+m.length];return c&&/[aeiou]/.test(next)?v+"-"+c:v+c+"-";
    }).replace(/ŋ/g,"ng").split("-");
    parts.forEach((t,j)=>out.push({t,sp:i>0&&j===0,v:t==="ng"?"a":t.match(/[aeiou]/)[0]}));
  });
  return out;
}
if(typeof module!=="undefined")module.exports=syllables;
