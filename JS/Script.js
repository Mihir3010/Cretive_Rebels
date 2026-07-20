(function(){
  const $=(s,c=document)=>c.querySelector(s);
  const $$=(s,c=document)=>[...c.querySelectorAll(s)];
  // Loader
  window.addEventListener('load',()=>{
    const l=$('.loader'); if(l){setTimeout(()=>l.classList.add('hide'),300)}
  });
  // Theme toggle
  const root=document.documentElement;
  const saved=localStorage.getItem('cr-theme');
  if(saved){root.setAttribute('data-theme',saved)}
  const tt=$('.theme-toggle');
  if(tt){
    const setIcon=()=>{tt.innerHTML=root.getAttribute('data-theme')==='dark'?'<i class="fa-solid fa-sun"></i>':'<i class="fa-solid fa-moon"></i>'};
    setIcon();
    tt.addEventListener('click',()=>{
      const next=root.getAttribute('data-theme')==='dark'?'light':'dark';
      root.setAttribute('data-theme',next);
      localStorage.setItem('cr-theme',next);
      setIcon();
    });
  }
  // Nav scrolled + mobile
  const nav=$('.nav');
  const onScroll=()=>{
    if(nav){nav.classList.toggle('scrolled',window.scrollY>20)}
    const p=$('.scroll-progress');
    if(p){
      const h=document.documentElement;
      const pct=(h.scrollTop)/(h.scrollHeight-h.clientHeight)*100;
      p.style.width=pct+'%';
    }
    const top=$('.float-btn.top');
    if(top){top.classList.toggle('show',window.scrollY>500)}
  };
  document.addEventListener('scroll',onScroll,{passive:true});onScroll();
  const burger=$('.burger'), links=$('.nav-links');
  if(burger&&links){
    burger.addEventListener('click',()=>{burger.classList.toggle('open');links.classList.toggle('open')});
    links.addEventListener('click',e=>{if(e.target.tagName==='A'){burger.classList.remove('open');links.classList.remove('open')}});
  }
  // Back to top
  const top=$('.float-btn.top');
  if(top){top.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}))}
  // Reveal on scroll
  const io=new IntersectionObserver((ents)=>{
    ents.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}});
  },{threshold:.14});
  $$('[data-reveal]').forEach(el=>io.observe(el));
  // Ripple on buttons
  $$('.btn').forEach(btn=>{
    btn.addEventListener('click',(e)=>{
      const r=document.createElement('span');r.className='ripple';
      const rect=btn.getBoundingClientRect();
      const size=Math.max(rect.width,rect.height);
      r.style.width=r.style.height=size+'px';
      r.style.left=(e.clientX-rect.left-size/2)+'px';
      r.style.top=(e.clientY-rect.top-size/2)+'px';
      btn.appendChild(r);setTimeout(()=>r.remove(),650);
    });
  });
  // Counters
  const counters=$$('[data-count]');
  const cio=new IntersectionObserver((ents)=>{
    ents.forEach(e=>{
      if(!e.isIntersecting) return;
      const el=e.target;
      const end=parseFloat(el.dataset.count);
      const suffix=el.dataset.suffix||'';
      const dur=1400; const t0=performance.now();
      const step=(t)=>{
        const p=Math.min(1,(t-t0)/dur);
        const val=end*(1-Math.pow(1-p,3));
        el.textContent=(end%1?val.toFixed(1):Math.floor(val).toLocaleString())+suffix;
        if(p<1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      cio.unobserve(el);
    });
  },{threshold:.4});
  counters.forEach(c=>cio.observe(c));
  // Portfolio filter
  const chips=$$('.filter-bar .chip');
  const items=$$('.p-item');
  chips.forEach(c=>c.addEventListener('click',()=>{
    chips.forEach(x=>x.classList.remove('active'));c.classList.add('active');
    const f=c.dataset.filter;
    items.forEach(it=>{
      const match=(f==='all'||it.dataset.cat===f);
      it.classList.toggle('hidden',!match);
    });
  }));
  // Testimonials slider
  const slider=$('.slider');
  if(slider){
    const slides=$('.slides',slider);
    const dots=$$('.dot',slider.parentElement);
    let idx=0;const total=$$('.slide',slider).length;
    const go=(i)=>{idx=(i+total)%total;slides.style.transform=`translateX(-${idx*100}%)`;dots.forEach((d,k)=>d.classList.toggle('active',k===idx))};
    dots.forEach((d,k)=>d.addEventListener('click',()=>go(k)));
    setInterval(()=>go(idx+1),6000);
  }
  // FAQ accordion
  $$('.faq-item').forEach(it=>{
    $('.faq-q',it).addEventListener('click',()=>{
      const open=it.classList.contains('open');
      $$('.faq-item').forEach(x=>{x.classList.remove('open');const a=$('.faq-a',x);a.style.maxHeight=null});
      if(!open){it.classList.add('open');const a=$('.faq-a',it);a.style.maxHeight=a.scrollHeight+40+'px'}
    });
  });
  // Cookie banner
  const cookie=$('.cookie');
  if(cookie && !localStorage.getItem('cr-cookie')){
    setTimeout(()=>cookie.classList.add('show'),1600);
    $('.cookie .accept',cookie).addEventListener('click',()=>{localStorage.setItem('cr-cookie','ok');cookie.classList.remove('show')});
    $('.cookie .decline',cookie).addEventListener('click',()=>{localStorage.setItem('cr-cookie','no');cookie.classList.remove('show')});
  }
  // Cursor dot
  if(matchMedia('(pointer:fine)').matches){
    const dot=document.createElement('div');dot.className='cursor-dot';
    const ring=document.createElement('div');ring.className='cursor-ring';
    document.body.append(dot,ring);
    let rx=0,ry=0,dx=0,dy=0;
    window.addEventListener('mousemove',e=>{dx=e.clientX;dy=e.clientY;dot.style.transform=`translate(${dx}px,${dy}px)`});
    const loop=()=>{rx+=(dx-rx)*.15;ry+=(dy-ry)*.15;ring.style.transform=`translate(${rx}px,${ry}px)`;requestAnimationFrame(loop)};loop();
    $$('a,button,.card,.p-item,.chip').forEach(el=>{
      el.addEventListener('mouseenter',()=>{ring.style.width='60px';ring.style.height='60px';ring.style.opacity='.8'});
      el.addEventListener('mouseleave',()=>{ring.style.width='36px';ring.style.height='36px';ring.style.opacity='.5'});
    });
  }
  // Contact form validation
  const form=$('#contact-form');
  if(form){
    const setErr=(name,msg)=>{const f=form.querySelector(`.field[data-name="${name}"]`);if(!f)return;f.classList.toggle('error',!!msg);const e=$('.err',f);if(e)e.textContent=msg||''};
    form.addEventListener('submit',(e)=>{
      e.preventDefault();
      let ok=true;
      const name=form.name.value.trim(),email=form.email.value.trim(),msg=form.message.value.trim();
      if(name.length<2){setErr('name','Please enter your name');ok=false}else setErr('name','');
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){setErr('email','Enter a valid email');ok=false}else setErr('email','');
      if(msg.length<10){setErr('message','Tell us a bit more (10+ chars)');ok=false}else setErr('message','');
      if(!ok) return;
      form.querySelector('button[type=submit]').textContent='Sending...';
      setTimeout(()=>{window.location.href='/thank-you.html'},700);
    });
  }
  // Newsletter (footer)
  const nl=$('#newsletter');
  if(nl){nl.addEventListener('submit',e=>{e.preventDefault();const b=nl.querySelector('button');b.textContent='✓ Subscribed';b.disabled=true})}
})();