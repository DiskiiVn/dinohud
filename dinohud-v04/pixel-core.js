/* DinoHUD pixel engine, GPL-3.0. Pure functions; no project or network access. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.DinoPixel=api;})(globalThis,function(){
  'use strict';
  function size(n){if(!Number.isInteger(n)||n<8||n>64)throw new Error('Canvas: 8–64 px');return n;}
  function color(v){if(v===null)return null;if(typeof v!=='string'||!/^#[0-9a-f]{6}$/i.test(v))throw new Error('Invalid color');return v.toLowerCase();}
  function create(w,h=w){return {w:size(w),h:size(h),pixels:Array(w*h).fill(null)};}
  function clone(f){return {w:f.w,h:f.h,pixels:f.pixels.slice()};}
  function set(f,x,y,c){if(Number.isInteger(x)&&Number.isInteger(y)&&x>=0&&y>=0&&x<f.w&&y<f.h)f.pixels[y*f.w+x]=color(c);}
  function line(f,x,y,x2,y2,c){let dx=Math.abs(x2-x),sx=x<x2?1:-1,dy=-Math.abs(y2-y),sy=y<y2?1:-1,err=dx+dy;for(;;){set(f,x,y,c);if(x===x2&&y===y2)break;let e=2*err;if(e>=dy){err+=dy;x+=sx;}if(e<=dx){err+=dx;y+=sy;}}}
  function fill(f,x,y,c){c=color(c);if(x<0||y<0||x>=f.w||y>=f.h)return;const idx=y*f.w+x,old=f.pixels[idx];if(old===c)return;const q=[idx];f.pixels[idx]=c;for(let i=0;i<q.length;i++){const p=q[i],a=p%f.w,b=Math.floor(p/f.w);for(const [nx,ny] of [[a-1,b],[a+1,b],[a,b-1],[a,b+1]]){if(nx<0||ny<0||nx>=f.w||ny>=f.h)continue;const j=ny*f.w+nx;if(f.pixels[j]===old){f.pixels[j]=c;q.push(j);}}}}
  function rgba(f){const out=new Uint8ClampedArray(f.w*f.h*4);f.pixels.forEach((c,i)=>{if(c!==null){const n=parseInt(c.slice(1),16);out.set([n>>16,(n>>8)&255,n&255,255],i*4);}});return out;}
  return {create,clone,set,line,fill,rgba};
});
