import {theme} from '../../theme';

// Seconds copied from the user-verified Part 01 production brief.
// Small gaps between spoken beats are held visually. No audio is used.
const source = [
  {title:'Programming Language Landscape', start:0, end:23, beats:[[.194,10.459],[10.701,15.358],[15.566,22.918]]},
  {title:'Introducing Blood', start:23, end:49.4, beats:[[.150,10.747],[10.948,16.796],[17.034,22.847],[23.062,26.321]]},
  {title:'What is Blood?', start:49.4, end:74.6, beats:[[.130,4.926],[5.126,10.046],[10.238,15.419],[15.658,25.123]]},
  {title:'Compiled Programming Language', start:74.6, end:98.25, beats:[[.145,2.693],[2.949,12.566],[12.734,16.185],[16.382,23.562]]},
  {title:'Memory Management', start:98.25, end:113.4, beats:[[.090,5.257],[5.418,11.702],[11.884,15.061]]},
  {title:'Ownership and Borrowing', start:113.4, end:133.3, beats:[[.112,4.551],[4.712,14.222],[14.402,19.828]]},
  {title:'Typed Effects', start:133.3, end:166.8, beats:[[.118,4.056],[4.263,9.938],[10.098,19.242],[19.394,26.798],[26.958,33.393]]},
  {title:'Advanced Features', start:166.8, end:177, beats:[[.059,10.126]]},
  {title:'Self-Hosting Compiler', start:177, end:194.1, beats:[[.120,5.648],[5.830,8.267],[8.426,17.026]]},
  {title:'What Can You Build with Blood?', start:194.1, end:210.4, beats:[[.113,4.081],[4.289,16.235]]},
  {title:'Pre-Alpha Stage and Limitations', start:210.4, end:235.7, beats:[[.110,3.855],[4.007,6.250],[6.387,9.996],[10.106,15.291],[15.426,19.083],[19.222,25.256]]},
  {title:'What You Will Learn in This Course', start:235.7, end:263, beats:[[.090,3.954],[4.115,18.975],[19.111,27.210]]},
  {title:'Next Lesson Transition', start:263, end:280.686, beats:[[.054,17.686]]},
] as const;
export const durationInFrames = Math.ceil(source[source.length-1].end * theme.canvas.fps);
export const scenes = source.map((scene, index) => ({...scene, id:index+1,
  from:Math.round(scene.start * theme.canvas.fps),
  to:index===source.length-1 ? durationInFrames : Math.round(scene.end * theme.canvas.fps),
  source:'User-verified final script in the Part 01 visual-production request',
}));
export const part01Settings = {...theme.canvas, durationInFrames};
export const paddingSeconds = durationInFrames/theme.canvas.fps-source[source.length-1].end;
