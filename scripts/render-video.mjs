import fs from 'node:fs';
import path from 'node:path';
import {bundle} from '@remotion/bundler';
import {selectComposition,renderStill,renderMedia,openBrowser} from '@remotion/renderer';
const root='videos/how-google-pay-transfers-money-in-seconds';
const timeline=JSON.parse(fs.readFileSync(`${root}/timeline.json`));
const mode=process.argv[2]??'qa';
const requestedCues=process.argv[3]?.split(',');
const output=path.resolve(root,'output');fs.mkdirSync(output,{recursive:true});
const serveUrl=await bundle({entryPoint:path.resolve('src/index.ts'),publicDir:path.resolve('.cache/public'),outDir:path.resolve('.cache/bundle'),onProgress:p=>{if(p===100)console.log('Bundle ready');}});
const browser=await openBrowser('chrome');
try{
 const composition=await selectComposition({serveUrl,id:'GooglePayExplained',puppeteerInstance:browser});
 fs.writeFileSync(`${root}/analysis/${mode==='targeted'||mode==='final-v2'?'composition-v2':'composition'}.json`,JSON.stringify(composition,null,2));
 if(mode==='targeted'){
  const qa=path.join(output,'qa-v2');fs.mkdirSync(qa,{recursive:true});
  for(const seconds of [2,306,418,424]){
   await renderStill({serveUrl,composition,frame:seconds*composition.fps,output:path.join(qa,`at-${seconds}s.png`),imageFormat:'png',scale:1,puppeteerInstance:browser,overwrite:false});
   console.log(`Targeted frame: ${seconds}s`);
  }
 }else if(mode==='qa'||mode==='qa-fixes'){
  const qa=path.join(output,mode);fs.mkdirSync(qa,{recursive:true});
  const samples=[];
  for(const scene of timeline.scenes){
   const fixedIds=['0','hook.communication','23','28','37','40','41','54','55','56','66','67','settlement.net'];
   const primary=scene.animationCues.filter(c=>requestedCues?requestedCues.includes(c.id):mode==='qa-fixes'?fixedIds.includes(c.id):/^\d+$/.test(c.id));
   for(const cue of primary){
    const frame=Math.min(scene.startFrame+scene.durationInFrames-12,cue.startFrame+(cue.id==='66'?25:Math.min(65,Math.max(20,Math.round((cue.endSeconds-cue.startSeconds)*15)))));
    const filename=`scene-${String(scene.id).padStart(2,'0')}-cue-${cue.id}.png`;
    await renderStill({serveUrl,composition,frame,output:path.join(qa,filename),imageFormat:'png',scale:.5,puppeteerInstance:browser,overwrite:true});
    samples.push({scene:scene.id,cue:cue.id,frame,file:filename});
   }
   console.log(`QA scene ${scene.id}: ${primary.length} dialogue frames`);
  }
  fs.writeFileSync(`${root}/analysis/${mode}${requestedCues?'-extra':''}-samples.json`,JSON.stringify(samples,null,2));
 }else if(mode==='final'||mode==='final-v2'){
  const filename=path.join(output,`how-google-pay-transfers-money-in-seconds${mode==='final-v2'?'-v2':''}.mp4`);
  if(fs.existsSync(filename))throw new Error('Final output already exists. Preserve it or select a new name.');
  let last=-5;
  await renderMedia({serveUrl,composition,codec:'h264',outputLocation:filename,crf:18,pixelFormat:'yuv420p',audioCodec:'aac',audioBitrate:'192k',imageFormat:'jpeg',jpegQuality:95,concurrency:4,puppeteerInstance:browser,onProgress:p=>{const percent=Math.floor(p.progress*100);if(percent>=last+5){last=percent;console.log(`Render ${percent}% · ${p.renderedFrames}/${composition.durationInFrames} frames`);}}});
  console.log('FINAL VIDEO:',filename);
 }else throw new Error('Use qa or final');
}finally{await browser.close({silent:true});}
