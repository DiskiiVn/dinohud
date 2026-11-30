/* DinoHUD Studio 0.3 — editor controls; never mutate canvas/project data. GPL-3.0 */
(function () {
  'use strict';
  const $ = (q) => document.querySelector(q);
  const gui = document.body.classList.contains('gs-body');
  const labels = {
    'btn-add-image':'Hình ảnh','btn-add-text':'Văn bản','btn-add-player-head':'Đầu nhân vật',
    'btn-add-bar':'Thanh chỉ số','btn-add-xp':'Cấp XP','btn-add-nameplate':'Tên nhân vật',
    'btn-add-minimap':'Bản đồ nhỏ','btn-tool-forge':'Kho mẫu HUD','btn-tool-widgets':'Thanh vật phẩm','btn-tool-help':'Hướng dẫn',
    'add-image':'Hình ảnh','add-button':'Nút bấm','add-text':'Văn bản','add-head':'Đầu nhân vật','add-model':'Nhân vật 3D',
    'add-item':'Vật phẩm','add-custom-model':'Model 3D','add-input':'Ô nhập liệu','add-roulette':'Vòng quay',
    'add-map':'Bản đồ','add-scroll-area':'Vùng cuộn','add-block':'Khối mẫu','add-shape':'Hình khối',
    'add-icon':'Biểu tượng','templates':'Kho mẫu GUI','cursor-settings':'Con trỏ','help':'Hướng dẫn'
  };
  let light=false, themeBtn, home, opener;
  function setTheme(value) {
    light=!!value;
    document.body.classList.toggle('dino-light',light);
    if(themeBtn){themeBtn.textContent=light?'Giao diện tối':'Giao diện sáng';themeBtn.setAttribute('aria-pressed',String(light));}
    try{localStorage.setItem('dinohud-theme',light?'light':'dark');}catch{}
  }
  function runMenu(cmd) {
    const b=document.querySelector('.menu-pop [data-cmd="'+cmd+'"]');
    if(b){b.click();return;}
    if(gui && window.GS && typeof window.GS.run==='function') window.GS.run(cmd);
  }
  function closeHome() {
    if(!home || home.hidden)return;
    home.hidden=true;
    if(opener)opener.focus();
  }
  function openHome() {
    opener=document.activeElement;
    home.hidden=false;
    home.querySelector('button').focus();
  }
  function init() {
    const titlebar=$('#titlebar'), controls=$('#window-controls');
    if(!titlebar || !controls || $('#dino-home-button'))return;
    document.documentElement.lang='vi';
    document.querySelectorAll('#toolstrip .tool').forEach(b=>{
      const name=labels[b.id]||labels[b.dataset.cmd];
      if(!name)return;
      const s=document.createElement('span');s.className='dino-tool-label';s.textContent=name;
      b.appendChild(s);b.setAttribute('aria-label',name);
    });
    const homeBtn=document.createElement('button');
    homeBtn.id='dino-home-button';homeBtn.className='dino-title-action';homeBtn.type='button';homeBtn.textContent='Trang chủ';
    themeBtn=document.createElement('button');themeBtn.className='dino-title-action';themeBtn.type='button';themeBtn.id='dino-theme-button';
    for(const b of [homeBtn,themeBtn]){
      b.addEventListener('mousedown',e=>e.stopPropagation());
      controls.parentNode.insertBefore(b,controls);
    }
    try{setTheme(localStorage.getItem('dinohud-theme')==='light');}catch{setTheme(false);}
    themeBtn.addEventListener('click',()=>setTheme(!light));
    home=document.createElement('div');home.className='kz-modal dino-home';home.hidden=true;
    home.innerHTML='<section class="dino-home-box" role="dialog" aria-modal="true" aria-labelledby="dino-home-title"><div class="dino-home-top"><img src="img/favicon.png" alt=""><div><h1 id="dino-home-title">DinoHUD Studio 0.3</h1><p>Không gian thiết kế Minecraft · '+(gui?'GUI':'HUD')+'</p></div></div><div class="dino-home-actions"><button type="button" class="dino-home-action" data-dino-cmd="new"><strong>Tạo dự án</strong><span>Bắt đầu một thiết kế mới từ đầu.</span></button><button type="button" class="dino-home-action" data-dino-cmd="open"><strong>Mở dự án</strong><span>Tiếp tục chỉnh sửa thiết kế đã lưu.</span></button><button type="button" class="dino-home-action" data-dino-cmd="'+(gui?'templates':'hud-forge')+'"><strong>Kho mẫu</strong><span>Chọn mẫu có sẵn rồi tùy chỉnh theo ý bạn.</span></button><button type="button" class="dino-home-action" data-dino-cmd="mcp-connect"><strong>Kết nối AI</strong><span>Xem cấu hình MCP cục bộ của Studio.</span></button></div><div class="dino-home-foot"><span class="dino-home-note">Dựa trên KaizerHUD Studio · GPL-3.0</span><button type="button" class="primary-btn" data-dino-close>Tiếp tục thiết kế</button></div></section>';
    document.body.appendChild(home);
    homeBtn.addEventListener('click',openHome);
    home.addEventListener('click',e=>{
      const b=e.target.closest('[data-dino-cmd]');
      if(b){closeHome();runMenu(b.dataset.dinoCmd);}
      else if(e.target===home||e.target.closest('[data-dino-close]'))closeHome();
    });
    document.addEventListener('keydown',e=>{
      if(home.hidden)return;
      if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();closeHome();}
      if(e.key==='Tab'){
        const buttons=Array.from(home.querySelectorAll('button'));
        const first=buttons[0], last=buttons[buttons.length-1];
        if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
        else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
      }
    },true);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
}());
