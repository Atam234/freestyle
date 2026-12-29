// Checks the rhymes, then renders the video. node tools/render.js out.mp4 [--stills dir]
const {chromium}=require('playwright'),{spawn,execFileSync}=require('child_process'),fs=require('fs'),os=require('os'),path=require('path');
(async()=>{
 const out=process.argv[2],stills=process.argv[4],BPM=84,FPS=30,W=4,tmp=fs.mkdtempSync(path.join(os.tmpdir(),'mb-'));
 const brs=[],errs=[];
 const open=async()=>{const br=await chromium.launch();brs.push(br);const p=await br.newPage({viewport:{width:390,height:844},deviceScaleFactor:1});p.on('pageerror',e=>errs.push(e.message));
  await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.evaluate(()=>document.fonts.ready);
  await p.evaluate(()=>{build(SETS.slice(0,8));window.vc=document.createElement('canvas');vc.width=1080;vc.height=1920;window.vg=vc.getContext('2d',{willReadFrequently:true});
   window.frame=b=>{draw(vg,1920,b,false);return vc.toDataURL('image/jpeg',.94).split(',')[1]}});return p};
 const p0=await open();
 const pats=await p0.evaluate(()=>SETS.map(s=>[...new Set(s.syl.map(y=>y.map(v=>v.v).join('-')))]));
 pats.forEach((x,i)=>{console.log(i+1,x.join(' != '));if(x.length>1)throw Error('hindi tugma ang set '+(i+1))});
 if(stills){fs.mkdirSync(stills,{recursive:true});for(const b of [-1.5,.5,15.2,51,99.1,109,129]){fs.writeFileSync(`${stills}/f${b}.jpg`,Buffer.from(await p0.evaluate(b=>frame(b),b),'base64'))}
  await p0.screenshot({path:`${stills}/page.png`,fullPage:true});await p0.click('#play');await p0.waitForTimeout(4500);await p0.screenshot({path:`${stills}/playing.png`});await p0.click('#play');
  console.log('overflow',await p0.evaluate(()=>document.documentElement.scrollWidth-innerWidth),'errors',errs);await Promise.all(brs.map(b=>b.close()));return}
 const beat=60/BPM,dur=(4+32*4)*beat+3,n=+process.env.FRAMES||Math.ceil(dur*FPS);
 const wav=await p0.evaluate(async([beat,dur])=>{const sr=44100,len=Math.ceil(dur*sr),mix=new Float32Array(len);
  // Two bars per context: one context for the whole song slows down sharply with its node count.
  for(let b=-1;b<32;b+=2){const ac=new OfflineAudioContext(1,Math.ceil((8*beat+2)*sr),sr),k=kit(ac,ac.destination),o=Math.round((b+1)*4*beat*sr);
   for(let j=0;j<2&&b+j<32;j++)k(b+j,j*4*beat+.001,beat);
   const x=(await ac.startRendering()).getChannelData(0);for(let i=0;i<x.length&&o+i<len;i++)mix[o+i]+=x[i]}
  const ac=new OfflineAudioContext(1,len,sr),bf=ac.createBuffer(1,len,sr),src=ac.createBufferSource();bf.copyToChannel(mix,0);src.buffer=bf;src.connect(master(ac));src.start();
  const d=(await ac.startRendering()).getChannelData(0),u=new Uint8Array(d.buffer,d.byteOffset,d.byteLength);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)},[beat,dur]);
 fs.writeFileSync(tmp+'/a.f32',Buffer.from(wav,'base64'));
 await Promise.all([...Array(W)].map(async(_,w)=>{const p=await open(),a=Math.floor(n*w/W),z=Math.floor(n*(w+1)/W);
  const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate',FPS,'-i','-','-c:v','libx264','-threads','1','-preset','veryfast','-crf','20','-pix_fmt','yuv420p',`${tmp}/${w}.mp4`],{stdio:['pipe','inherit','inherit']});
  const end=new Promise((r,j)=>ff.on('close',c=>c?j(Error('ffmpeg '+c)):r()));
  for(let i=a;i<z;i++)if(!ff.stdin.write(Buffer.from(await p.evaluate(b=>frame(b),i/FPS/beat-4),'base64')))await new Promise(r=>ff.stdin.once('drain',r));
  ff.stdin.end();await end}));
 fs.writeFileSync(tmp+'/l.txt',[...Array(W)].map((_,w)=>`file '${tmp}/${w}.mp4'`).join('\n'));
 execFileSync('ffmpeg',['-v','error','-y','-f','concat','-safe','0','-i',tmp+'/l.txt','-f','f32le','-ar','44100','-ac','1','-i',tmp+'/a.f32','-c:v','copy','-af','loudnorm=I=-14:TP=-1.5','-ar','44100','-ac','2','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',out]);
 await Promise.all(brs.map(b=>b.close()));if(errs.length)throw Error(errs.join());console.log('ok',n,'frames');
})().catch(e=>{console.error(e);process.exit(1)});
