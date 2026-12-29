// Tagalog syllables: a consonant cluster gives its first consonant to the syllable before it. "ng" is one consonant.
// A written hyphen (nag-aalab) always ends a syllable and stays in the text.
function syllables(phrase){
  const out=[];
  phrase.split(" ").forEach((w,i)=>{
    const parts=w==="ng"?["ng"]:w.replace(/ng/g,"ŋ").split("-").map(h=>h.replace(/([aeiou])([^aeiou]?)(?=[^aeiou]*[aeiou])/g,(m,v,c,at,all)=>{
      const next=all[at+m.length];return c&&/[aeiou]/.test(next)?v+"-"+c:v+c+"-";
    })).join("~-").replace(/ŋ/g,"ng").split("-").map(t=>t.replace("~","-"));
    parts.forEach((t,j)=>out.push({t,sp:i>0&&j===0,v:t==="ng"?"a":t.match(/[aeiou]/)[0]}));
  });
  return out;
}
if(typeof module!=="undefined")module.exports=syllables;
