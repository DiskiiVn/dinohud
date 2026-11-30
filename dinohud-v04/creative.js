/* DinoHUD 0.4 Creative Studio — GPL-3.0 */
(function(){
'use strict';
const P=window.DinoPixel, gui=document.body.classList.contains('gs-body');
if(!P)return;
let frames=[P.create(32)],idx=0,undo=[],redo=[],mode='pen',last=null,playing=null,dirty=false;
let modal,canvas,ctx,openBtn,preview,previewCtx,ui;
const $=q=>modal.querySelector(q), frame=()=>frames[idx];
function snapshot(){return {frames:frames.map(P.clone),idx};}
function push(){undo.push(snapshot());if(undo.length>40)undo.shift();redo=[];dirty=true;}
function restore(s){frames=s.frames;idx=s.idx;draw();}
function renderTo(c,context,f){if(c.width!==f.w)c.width=f.w;if(c.height!==f.h)c.height=f.h;context.putImageData(new ImageData(P.rgba(f),f.w,f.h),0,0);}
function draw(){renderTo(canvas,ctx,frame());if(!playing)renderTo(preview,previewCtx,frame());const list=$('[data-frames]');list.replaceChildren();frames.forEach((f,i)=>{const b=document.createElement('button');b.type='button';b.className='ghost-btn'+(i===idx?' dino-frame-active':'');b.textContent=String(i+1);b.setAttribute('aria-label','Khung '+(i+1));b.onclick=()=>{stop();idx=i;draw();};list.appendChild(b);});$('[data-info]').textContent=frame().w+' × '+frame().h+' px · '+frames.length+' khung';}
function stop(){if(playing){clearInterval(playing);playing=null;}if(modal){$('[data-play]').textContent='Phát thử';renderTo(preview,previewCtx,frame());}}
function point(e){const r=canvas.getBoundingClientRect();return [Math.max(0,Math.min(frame().w-1,Math.floor((e.clientX-r.left)*frame().w/r.width))),Math.max(0,Math.min(frame().h-1,Math.floor((e.clientY-r.top)*frame().h/r.height)))];}
function paint(e,start){const p=point(e),c=mode==='erase'?null:$('[data-color]').value;if(start){if(mode==='pick'){const v=frame().pixels[p[1]*frame().w+p[0]];if(v)$('[data-color]').value=v;return;}push();if(mode==='fill'){P.fill(frame(),...p,c);draw();return;}last=p;P.set(frame(),...p,c);}else if(last){P.line(frame(),...last,...p,c);last=p;}draw();}
function data(f){const c=document.createElement('canvas');c.width=f.w;c.height=f.h;c.getContext('2d').putImageData(new ImageData(P.rgba(f),f.w,f.h),0,0);return c.toDataURL('image/png');}
function fps(){return Math.max(1,Math.min(20,Math.round(Number($('[data-fps]').value)||8)));}
function insert(){stop();const f=frame(),name='dino_pixel_'+Date.now(),all=frames.map(data);if(gui){const E=GS.Editor,M=GS.Model;const ids=all.map((src,i)=>M.addImage(E.project,{name:name+'_'+i+'.png',data:src,w:f.w,h:f.h,res:1}));E.addElement('image',ids[0]);const el=E.element();if(el&&ids.length>1){el.frames=ids.slice(1);el.fps=fps();E.changed();}}else{const props={name,imageName:name,texturePath:'textures/'+App.getNamespace()+'/'+name,imageData:all[0],size:[f.w,f.h]};if(all.length>1)Object.assign(props,{animFrames:all,animFrameSize:[f.w,f.h],animFps:fps()});App.addElement('image',props);}dirty=false;close();if(gui)GS.toast('Đã thêm pixel art vào GUI','ok');else App.showToast('Đã thêm pixel art vào HUD','success');}
function close(){stop();last=null;modal.hidden=true;openBtn.focus();}
function init(){if(document.getElementById('dino-pixel-btn'))return;
modal=document.createElement('div');modal.className='kz-modal dino-creative';modal.hidden=true;
modal.innerHTML='<section class="dino-creative-box" role="dialog" aria-modal="true" aria-labelledby="dino-creative-title"><header><div><h2 id="dino-creative-title">Pixel & Animation Studio</h2><p>Vẽ texture theo pixel · nền trong suốt · hoạt ảnh từng khung</p></div><button type="button" class="ghost-btn" data-close>Đóng</button></header><div class="dino-creative-body"><div class="dino-pixel-tools"><label>Kích thước <select data-size><option>16</option><option selected>32</option><option>64</option></select></label><label>Màu vẽ <input type="color" data-color value="#64ddc4"></label><div class="dino-swatches"></div><button class="ghost-btn" data-mode="pen">Bút vẽ</button><button class="ghost-btn" data-mode="erase">Tẩy</button><button class="ghost-btn" data-mode="fill">Đổ màu</button><button class="ghost-btn" data-mode="pick">Lấy màu</button><button class="ghost-btn" data-undo>Hoàn tác</button><button class="ghost-btn" data-redo>Làm lại</button><button class="ghost-btn" data-clear>Xóa khung</button></div><div class="dino-pixel-work"><canvas data-canvas aria-label="Vùng vẽ pixel"></canvas><span data-info></span></div><aside class="dino-pixel-preview"><span>Xem trước</span><canvas data-preview></canvas><label>FPS <input type="number" data-fps min="1" max="20" value="8"></label><button class="ghost-btn" data-play>Phát thử</button><button class="ghost-btn" data-png>Xuất PNG khung hiện tại</button></aside></div><div class="dino-pixel-timeline"><div data-frames></div><button class="ghost-btn" data-add>+ Khung trắng</button><button class="ghost-btn" data-dup>Nhân bản</button><button class="ghost-btn" data-del>Xóa khung</button></div><footer><small>Tối đa 16 khung · hỗ trợ ảnh động theo khả năng exporter gốc.</small><button class="primary-btn" data-insert>Thêm vào '+(gui?'GUI':'HUD')+'</button></footer></section>';
document.body.appendChild(modal);canvas=$('[data-canvas]');ctx=canvas.getContext('2d');preview=$('[data-preview]');previewCtx=preview.getContext('2d');
openBtn=document.createElement('button');openBtn.id='dino-pixel-btn';openBtn.type='button';openBtn.className='tool';openBtn.title='Vẽ pixel và hoạt ảnh';openBtn.innerHTML='<svg viewBox="0 0 24 24"><path d="M4 20h4L20 8l-4-4L4 16zM13 7l4 4"/></svg><span class="dino-tool-label">Pixel Studio</span>';const sep=document.querySelector('#toolstrip .tool-flex');sep.parentNode.insertBefore(openBtn,sep);openBtn.onclick=()=>{modal.hidden=false;draw();$('[data-close]').focus();};
const palette=['#ffffff','#172321','#64ddc4','#078878','#fbbf24','#e24c4c','#397bdf','#9b62dc','#d8ae76','#666666'];palette.forEach(c=>{const b=document.createElement('button');b.type='button';b.style.background=c;b.title=c;b.setAttribute('aria-label','Màu '+c);b.onclick=()=>{$('[data-color]').value=c;};$('.dino-swatches').appendChild(b);});
function setMode(v){mode=v;modal.querySelectorAll('[data-mode]').forEach(b=>b.classList.toggle('dino-frame-active',b.dataset.mode===v));}
setMode('pen');
modal.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>setMode(b.dataset.mode));
canvas.addEventListener('pointerdown',e=>{if(e.button!==0)return;e.preventDefault();stop();canvas.setPointerCapture(e.pointerId);paint(e,true);});
canvas.addEventListener('pointermove',e=>{if(last)paint(e,false);});
for(const k of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(k,()=>{last=null;});
$('[data-size]').onchange=e=>{const n=Number(e.target.value);if(!confirm('Đổi kích thước sẽ tạo lại toàn bộ khung. Tiếp tục?')){e.target.value=String(frame().w);return;}stop();push();frames=[P.create(n)];idx=0;draw();};
$('[data-undo]').onclick=()=>{stop();if(undo.length){redo.push(snapshot());restore(undo.pop());$('[data-size]').value=String(frame().w);}};
$('[data-redo]').onclick=()=>{stop();if(redo.length){undo.push(snapshot());restore(redo.pop());$('[data-size]').value=String(frame().w);}};
$('[data-clear]').onclick=()=>{stop();push();frames[idx]=P.create(frame().w);draw();};
function add(copy){stop();if(frames.length>=16)return;push();frames.splice(idx+1,0,copy?P.clone(frame()):P.create(frame().w));idx++;draw();}
$('[data-add]').onclick=()=>add(false);$('[data-dup]').onclick=()=>add(true);
$('[data-del]').onclick=()=>{stop();if(frames.length===1)return;push();frames.splice(idx,1);idx=Math.min(idx,frames.length-1);draw();};
$('[data-play]').onclick=()=>{if(playing){stop();return;}let n=0;renderTo(preview,previewCtx,frames[0]);$('[data-play]').textContent='Dừng';playing=setInterval(()=>{n=(n+1)%frames.length;renderTo(preview,previewCtx,frames[n]);},1000/fps());};
$('[data-png]').onclick=()=>{const a=document.createElement('a');a.download='dino-pixel-'+(idx+1)+'.png';a.href=data(frame());a.click();};
$('[data-insert]').onclick=()=>{try{insert();}catch(e){alert('Không thể thêm ảnh: '+e.message);}};
$('[data-close]').onclick=close;
document.addEventListener('keydown',e=>{if(modal.hidden)return;if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();close();}else if((e.ctrlKey||e.metaKey)&&['z','y'].includes(e.key.toLowerCase())){e.preventDefault();e.stopImmediatePropagation();$((e.key.toLowerCase()==='y'||e.shiftKey)?'[data-redo]':'[data-undo]').click();}},true);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
