import fs from 'node:fs';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import path from 'node:path';
const root='videos/how-google-pay-transfers-money-in-seconds';
const timeline=JSON.parse(fs.readFileSync(`${root}/timeline.json`));
const original=`${root}/voiceover.m4a`;
const hash=crypto.createHash('sha256').update(fs.readFileSync(original)).digest('hex');
assert.equal(hash,timeline.sourceSha256,'Original narration hash must match');
const manifestFile=`${root}/analysis/render-settings.json`;
if(fs.existsSync(manifestFile))for(const [file,expected]of Object.entries(JSON.parse(fs.readFileSync(manifestFile)).sources))assert.equal(crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex'),expected,`Source changed after render freeze: ${file}`);
assert.equal(timeline.scenes.length,11);
assert.equal(timeline.scenes[0].startFrame,0);
let end=0;const paragraphIds=[];
for(const scene of timeline.scenes){
 assert.equal(scene.startFrame,end,'Scene coverage must be continuous');
 assert.ok(scene.durationInFrames>0);end+=scene.durationInFrames;
 for(const cue of scene.animationCues){assert.ok(cue.startFrame>=scene.startFrame&&cue.startFrame<end,`Cue ${cue.id} outside scene ${scene.id}`);if(/^\d+$/.test(cue.id))paragraphIds.push(Number(cue.id));}
}
assert.equal(end,timeline.durationInFrames);
assert.deepEqual(paragraphIds,Array.from({length:77},(_,i)=>i));
assert.ok(timeline.durationInFrames/30>=timeline.durationSeconds);
assert.ok(timeline.durationInFrames/30-timeline.durationSeconds<1/30);
const sources=['Video.tsx','scenes.tsx','graphics.tsx','motion.tsx','theme.ts'].map(f=>fs.readFileSync(`${root}/${f}`,'utf8')).join('\n');
assert.ok(!/https?:\/\/|<img\b|from\s+['"][^'"]*styles\//.test(sources),'Visuals must be self-contained');
const dependencyNames=Object.keys({...JSON.parse(fs.readFileSync('package.json')).dependencies,...JSON.parse(fs.readFileSync('package.json')).devDependencies});
const installedVersions=Object.fromEntries(dependencyNames.map(name=>[name,JSON.parse(fs.readFileSync(`node_modules/${name}/package.json`)).version]));
const results={sourceSha256:hash,originalAudioUnchanged:true,scenes:11,dialogueParagraphs:77,frameCoverage:'complete and contiguous',timingPrecision:timeline.precision,width:timeline.width,height:timeline.height,fps:timeline.fps,durationSeconds:timeline.durationSeconds,frameDurationSeconds:timeline.durationInFrames/30,framePaddingSeconds:timeline.framePaddingSeconds,installedVersions,node:process.version};
const final=`${root}/output/how-google-pay-transfers-money-in-seconds.mp4`;
if(fs.existsSync(final)){
 const probe=JSON.parse(execFileSync(path.resolve('node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe'),['-v','error','-show_streams','-show_format','-of','json',final],{encoding:'utf8'}));
 const video=probe.streams.find(s=>s.codec_type==='video'),audio=probe.streams.find(s=>s.codec_type==='audio');
 assert.equal(video.width,1920);assert.equal(video.height,1080);assert.equal(video.avg_frame_rate,'30/1');assert.equal(video.codec_name,'h264');assert.ok(audio,'Narration track required');
 assert.ok(Math.abs(Number(probe.format.duration)-timeline.durationInFrames/30)<.1);
 assert.ok(Math.abs(Number(audio.duration)-timeline.durationSeconds)<.1);
 execFileSync(path.resolve('node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe'),['-v','error','-i',final,'-c:v','rawvideo','-c:a','pcm_s16le','-f','null','-'],{stdio:['ignore','ignore','pipe']});
 results.render={path:final,bytes:fs.statSync(final).size,probe,decodeCheck:'Entire file decoded without FFmpeg errors'};
 results.mediaToolVersions=Object.fromEntries(['ffmpeg','ffprobe'].map(tool=>[tool,execFileSync(path.resolve(`node_modules/@remotion/compositor-win32-x64-msvc/${tool}.exe`),['-version'],{encoding:'utf8'}).split(/\r?\n/)[0]]));
 const decodedAudio=`${root}/analysis/final-audio-16khz.wav`;
 execFileSync(path.resolve('node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe'),['-v','error','-y','-i',final,'-vn','-ar','16000','-ac','1','-c:a','pcm_s16le',decodedAudio]);
 const readPcm=file=>{const b=fs.readFileSync(file);let offset=12;while(b.toString('ascii',offset,offset+4)!=='data')offset+=8+b.readUInt32LE(offset+4);return b.subarray(offset+8,offset+8+b.readUInt32LE(offset+4));};
 const reference=readPcm(`${root}/analysis/transcription-16khz.wav`),rendered=readPcm(decodedAudio);
 results.audioCorrespondence=[.5,220,440].map(start=>{
  let best=-1,bestLag=0;const first=Math.round(start*16000),length=8000;
  for(let lag=-800;lag<=800;lag+=4){let xy=0,xx=0,yy=0;for(let i=0;i<length;i+=2){const x=reference.readInt16LE((first+i)*2),y=rendered.readInt16LE((first+i+lag)*2);xy+=x*y;xx+=x*x;yy+=y*y;}const correlation=xy/Math.sqrt(xx*yy);if(correlation>best){best=correlation;bestLag=lag;}}
  assert.ok(best>.9,`Narration waveform correspondence failed at ${start}s`);
  return {startSeconds:start,correlation:best,lagMilliseconds:bestLag/16};
 });
 results.finalPreviewFrames=[8.9,227,306,438].map(seconds=>{
  const output=`${root}/output/final-preview-${String(seconds).replace('.','-')}.png`;
  execFileSync(path.resolve('node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe'),['-v','error','-y','-ss',String(seconds),'-i',final,'-frames:v','1','-vf','scale=960:540',output]);
  return {seconds,path:output};
 });
}
fs.writeFileSync(`${root}/analysis/validation.json`,JSON.stringify(results,null,2));
console.log(JSON.stringify(results.render?{...results,render:{path:final,bytes:results.render.bytes,decodeCheck:results.render.decodeCheck}}:results,null,2));
