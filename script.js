document.addEventListener('DOMContentLoaded',()=>{const y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();const f=document.getElementById('quoteForm');if(f){const categoryInput=document.getElementById('projectCategory'),projectFields=document.getElementById('projectFields'),submitWrap=document.getElementById('quoteSubmit'),status=document.getElementById('quoteStatus'),categoryTitle=document.getElementById('selectedCategoryTitle'),categoryButtons=[...f.querySelectorAll('.category-choice')],serviceChecks=[...f.querySelectorAll('input[name="services"]')],serviceSummary=document.getElementById('serviceSummary'),servicePicker=document.getElementById('servicePicker'),submitButton=document.getElementById('submitQuote');categoryButtons.forEach(button=>button.addEventListener('click',()=>{const category=button.dataset.category;categoryInput.value=category;categoryButtons.forEach(b=>b.setAttribute('aria-pressed',b===button?'true':'false'));categoryTitle.textContent=category+' project details';projectFields.hidden=false;submitWrap.hidden=false;status.hidden=true;}));serviceChecks.forEach(check=>check.addEventListener('change',()=>{const selected=serviceChecks.filter(c=>c.checked).map(c=>c.value);serviceSummary.innerHTML=selected.length?selected.join(', ')+' <span aria-hidden="true">⌄</span>':'Select services <span aria-hidden="true">⌄</span>';}));f.addEventListener('submit',async e=>{e.preventDefault();const personalRequired=[...f.querySelectorAll('.quote-fields [required]')];for(const field of personalRequired){if(!field.reportValidity())return;}if(!categoryInput.value){categoryButtons[0].focus();return;}const projectRequired=[...projectFields.querySelectorAll('[required]')];for(const field of projectRequired){if(!field.reportValidity())return;}if(!serviceChecks.some(c=>c.checked)){servicePicker.open=true;serviceSummary.focus?.();servicePicker.scrollIntoView({behavior:'smooth',block:'center'});return;}if(f.elements._honey.value)return;submitButton.disabled=true;submitButton.textContent='Sending…';status.hidden=true;try{const response=await fetch(f.action,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({...Object.fromEntries(new FormData(f).entries()),services:serviceChecks.filter(c=>c.checked).map(c=>c.value)})});const responseText=await response.text();let result={};try{result=JSON.parse(responseText)}catch(_){throw new Error('The form service returned an unreadable response. Please try again or email Zocabusiness@gmail.com.')}if(!response.ok||result.success===false)throw new Error(result.message||'Submission failed');f.querySelectorAll('.quote-step-heading,.quote-prompt,.category-buttons,.project-fields,.quote-submit').forEach(el=>el.hidden=true);status.classList.remove('error');status.innerHTML='<h2>Thank you!</h2><p>Your enquiry has been submitted. We’ll review your project details and get back to you within a few days.</p>';status.hidden=false;f.reset();}catch(error){status.classList.add('error');status.innerHTML='<h2>Something went wrong</h2><p>Your enquiry could not be sent just now. Please try again, or email us directly at <a href="mailto:Zocabusiness@gmail.com">Zocabusiness@gmail.com</a>.</p>';status.hidden=false;}finally{submitButton.disabled=false;submitButton.innerHTML='Submit enquiry <span aria-hidden="true">↗</span>';}});}const t=document.getElementById('timeline'),p=document.getElementById('timelineProgress');if(t&&p){const u=()=>{const r=t.getBoundingClientRect(),s=innerHeight*.78,e=innerHeight*.25,v=(s-r.top)/(r.height+s-e);p.style.height=(Math.max(0,Math.min(1,v))*100)+'%'};addEventListener('scroll',u,{passive:true});addEventListener('resize',u);u();}const tabs=[...document.querySelectorAll('.portfolio-tab')];if(tabs.length){const activatePortfolioTab=tab=>{tabs.forEach(item=>{const active=item===tab;item.classList.toggle('active',active);item.setAttribute('aria-selected',active?'true':'false');});document.querySelectorAll('.portfolio-panel').forEach(panel=>{const active=panel.id===tab.getAttribute('aria-controls');panel.hidden=!active;panel.classList.toggle('active',active);});};tabs.forEach(tab=>tab.addEventListener('click',()=>{activatePortfolioTab(tab);const category=tab.dataset.portfolio;history.replaceState(null,'',`${window.location.pathname}?category=${category}#${category}`);}));const queryCategory=new URLSearchParams(window.location.search).get('category');const hashCategory=window.location.hash.replace(/^#/,'');const requested=(queryCategory||hashCategory||'hospitality').trim().toLowerCase();const requestedTab=tabs.find(tab=>(tab.dataset.portfolio||'').trim().toLowerCase()===requested);activatePortfolioTab(requestedTab||tabs[0]);}});

// AIDA hover/focus state: show only the matching explanation.
document.addEventListener('DOMContentLoaded', () => {
  const root = document.querySelector('#aida-interaction');
  if (!root) return;
  const items = [...root.querySelectorAll('.aida-item')];
  const copies = [...root.querySelectorAll('[data-copy]')];
  const activate = (step) => {
    items.forEach(item => item.classList.toggle('is-active', item.dataset.step === step));
    copies.forEach(copy => copy.classList.toggle('is-visible', copy.dataset.copy === step));
  };
  const clear = () => {
    items.forEach(item => item.classList.remove('is-active'));
    copies.forEach(copy => copy.classList.remove('is-visible'));
  };
  items.forEach(item => {
    item.addEventListener('pointerenter', () => activate(item.dataset.step));
    item.addEventListener('focus', () => activate(item.dataset.step));
    item.addEventListener('blur', () => { if (!root.contains(document.activeElement)) clear(); });
  });
  root.addEventListener('pointerleave', () => {
    if (!root.contains(document.activeElement)) clear();
  });
});



// Lightweight partner galleries.
// Keep one DOM copy of each photograph: duplicating every image many times
// caused excessive downloads, memory pressure and visible image re-decoding.
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.partner-project').forEach(project => {
    const track = project.querySelector('.partner-gallery-track');
    if (!track) return;

    const getStep = () => {
      const item = track.querySelector('.partner-gallery-item');
      const gap = parseFloat(getComputedStyle(track).gap) || 0;
      return item ? item.getBoundingClientRect().width + gap : track.clientWidth * 0.8;
    };

    project.querySelectorAll('.partner-gallery-arrow').forEach(button => {
      button.addEventListener('click', () => {
        const direction = Number(button.dataset.galleryDir || 1);
        const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
        const step = getStep();
        const atEnd = direction > 0 && track.scrollLeft >= maxScroll - 4;
        const atStart = direction < 0 && track.scrollLeft <= 4;

        // Wrap with a single instant reposition; no cloned image elements.
        if (atEnd) {
          track.scrollTo({ left: 0, behavior: 'smooth' });
        } else if (atStart) {
          track.scrollTo({ left: maxScroll, behavior: 'smooth' });
        } else {
          track.scrollBy({ left: direction * step, behavior: 'smooth' });
        }
      });
    });
  });

  // Decode images asynchronously so image decoding does not block scrolling.
  document.querySelectorAll('.portfolio-showcase img').forEach(img => {
    img.decoding = 'async';
    if (!img.hasAttribute('fetchpriority')) img.fetchPriority = 'low';
  });
});

// Partner-page fullscreen gallery viewer.
document.addEventListener('DOMContentLoaded', () => {
  const lightbox = document.getElementById('zocaLightbox');
  if (!lightbox) return;
  const items = [...document.querySelectorAll('.partner-mosaic-item')];
  const stage = lightbox.querySelector('.zoca-lightbox-stage img');
  const count = lightbox.querySelector('.zoca-lightbox-count');
  const closeButton = lightbox.querySelector('.zoca-lightbox-close');
  let activeIndex = 0;
  let previousFocus = null;

  const show = (index) => {
    activeIndex = (index + items.length) % items.length;
    const image = items[activeIndex].querySelector('img');
    stage.src = image.currentSrc || image.src;
    stage.alt = image.alt;
    count.textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
  };
  const open = (index) => {
    previousFocus = document.activeElement;
    show(index);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
    closeButton.focus();
  };
  const close = () => {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');
    stage.removeAttribute('src');
    if (previousFocus && previousFocus.focus) previousFocus.focus();
  };
  items.forEach((item, index) => item.addEventListener('click', () => open(index)));
  lightbox.querySelector('.zoca-lightbox-prev').addEventListener('click', () => show(activeIndex - 1));
  lightbox.querySelector('.zoca-lightbox-next').addEventListener('click', () => show(activeIndex + 1));
  closeButton.addEventListener('click', close);
  lightbox.addEventListener('click', event => { if (event.target === lightbox) close(); });
  document.addEventListener('keydown', event => {
    if (!lightbox.classList.contains('is-open')) return;
    if (event.key === 'Escape') close();
    if (event.key === 'ArrowLeft') show(activeIndex - 1);
    if (event.key === 'ArrowRight') show(activeIndex + 1);
  });
});
