(()=>{
 if(document.querySelector('.nemo-service-brand'))return;
 const interior=location.pathname.startsWith('/interior/');
 if(!interior&&/^\/(?:tools\/)?(?:admin|_check)/.test(location.pathname))return;
 const brand=document.querySelector('.site-header>.brand,.header>.nemo-brand,.page-header>.nemo-brand');if(!brand)return;
 const label=brand.querySelector(':scope>span');if(!label)return;
 const wrapper=document.createElement('div');wrapper.className='nemo-service-brand';brand.before(wrapper);wrapper.append(brand);label.remove();
 const picker=document.createElement('div');picker.className='nemo-service-picker';
 const toggle=document.createElement('button');toggle.type='button';toggle.className='nemo-service-toggle';toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls','nemo-service-menu');toggle.setAttribute('aria-label','서비스 전환, 현재 '+(interior?'인테리어':'Tools'));
 toggle.innerHTML=(interior?'INTERIOR':'TOOLS')+'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>';
 const menu=document.createElement('div');menu.className='nemo-service-menu';menu.id='nemo-service-menu';menu.hidden=true;menu.setAttribute('aria-label','서비스 선택');
 for(const [key,name,copy,href]of [['interior','인테리어','공간 디자인 · 브랜딩 · 스타일링','/interior/'],['tools','Tools','SketchUp 확장 프로그램','/tools/']]){
  const link=document.createElement('a');link.href=href;link.innerHTML='<span>'+name+'<small>'+copy+'</small></span><svg class="nemo-service-check" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="m3 8 3 3 7-7"/></svg>';
  if((key==='interior')===interior)link.setAttribute('aria-current','true');menu.append(link);
 }
 picker.append(toggle,menu);wrapper.append(picker);
 function close(focus=false){menu.hidden=true;toggle.setAttribute('aria-expanded','false');if(focus)toggle.focus();}
 function open(){menu.hidden=false;toggle.setAttribute('aria-expanded','true');}
 toggle.addEventListener('click',()=>menu.hidden?open():close());
 toggle.addEventListener('keydown',event=>{if(event.key==='ArrowDown'){event.preventDefault();open();menu.querySelector('a').focus();}});
 const links=[...menu.querySelectorAll('a')];links.forEach((link,i)=>link.addEventListener('keydown',event=>{if(['ArrowDown','ArrowUp'].includes(event.key)){event.preventDefault();links[(i+(event.key==='ArrowDown'?1:links.length-1))%links.length].focus();}}));
 document.addEventListener('click',event=>{if(!wrapper.contains(event.target))close();});wrapper.addEventListener('focusout',event=>{if(!wrapper.contains(event.relatedTarget))close();});
 document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!menu.hidden){event.preventDefault();close(true);}});
 addEventListener('scroll',()=>close(),{passive:true});
 // Both services honor a preference selected in either header.
 const key=interior?'nemo-color-theme':'nemo-tools-theme';
 const other=interior?'nemo-tools-theme':'nemo-color-theme';
 const sync=()=>{try{const value=localStorage.getItem(key)||document.documentElement.dataset.theme;if(['light','dark'].includes(value))localStorage.setItem(other,value);}catch{}};
 document.querySelector('.theme-toggle,#theme-toggle')?.addEventListener('click',()=>queueMicrotask(sync));
 links.forEach(link=>link.addEventListener('click',sync));
})();
