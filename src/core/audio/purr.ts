// Original procedural purr: low resonant harmonics and filtered breath noise.
export function synthesizePurr(sampleRate:number,seconds:number):Float32Array{
 const length=Math.round(sampleRate*seconds), out=new Float32Array(length);
 let seed=12713, low=0, smooth=0;
 for(let i=0;i<length;i++){
  const t=i/sampleRate;
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  low+=0.12*(seed/2147483648-1-low);smooth+=0.035*(low-smooth);
  const phase=2*Math.PI*25*t, breath=0.78+0.22*Math.cos(2*Math.PI*t/seconds);
  const pulse=0.25+0.75*(0.5+0.5*Math.cos(phase))**2;
  out[i]=breath*pulse*(0.42*Math.sin(phase*2)+0.20*Math.sin(phase*3)+0.08*Math.sin(phase*4)+0.55*smooth);
 }
 const fade=Math.min(Math.round(sampleRate*0.015),Math.floor(length/2));
 for(let i=0;i<fade;i++){const weight=i/fade;out[i]*=weight;out[length-1-i]*=weight;}
 return out;
}
