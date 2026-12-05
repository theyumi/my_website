// Pages are swapped in place by Astro's client router, so everything here runs
// on astro:page-load, which fires on the first load and after every navigation.

// Poster fallback: if an image can't load, the typeset title card underneath shows instead.
function posterFallback(){
  document.querySelectorAll('.poster img').forEach(function(img){
    function gone(){ img.remove(); }
    img.addEventListener('error', gone);
    if (img.complete && img.naturalWidth === 0) gone();
  });
}

// Works + credits: filter chips. Reads #film / #animation / #documentary / #games from the URL.
function filterChips(){
  var chips = document.querySelectorAll('.chip'); if(!chips.length) return;
  var items = document.querySelectorAll('[data-kind]');
  function set(k){
    chips.forEach(function(c){ c.setAttribute('aria-pressed', String(c.dataset.f === k)); });
    items.forEach(function(r){ r.hidden = !(k === 'all' || r.dataset.kind === k); });
  }
  chips.forEach(function(c){ c.addEventListener('click', function(){ set(c.dataset.f); }); });
  var h = location.hash.replace('#','');
  set(['film','animation','documentary','games'].indexOf(h) > -1 ? h : 'all');
}

// Works: poster peeks out beside the cursor on hover (pointer devices only).
function posterPeek(){
  var p = document.getElementById('peek'); if(!p || !window.matchMedia('(hover:hover)').matches) return;
  document.querySelectorAll('.row[data-title]').forEach(function(r){
    r.addEventListener('pointerenter', function(){
      p.style.setProperty('--c', r.dataset.c); p.querySelector('.t').textContent = r.dataset.title; p.querySelector('.m').textContent = r.dataset.meta;
      var old = p.querySelector('img'); if(old) old.remove();
      if (r.dataset.img){ var im = new Image(); im.alt=''; im.onerror=function(){im.remove()}; im.src = r.dataset.img; p.appendChild(im); }
      p.classList.add('on');
    });
    r.addEventListener('pointerleave', function(){ p.classList.remove('on'); });
    r.addEventListener('pointermove', function(e){ p.style.left = Math.min(e.clientX+28, window.innerWidth-240)+'px'; p.style.top = Math.max(12, e.clientY-160)+'px'; });
  });
}

// Concert: score pages open large in a viewer on the same page. Pages with the
// same data-lightbox belong together (arrow keys / buttons step through them);
// clicking the page zooms it to full width for reading. Without JS the link
// just opens the image.
function scoreLightbox(){
  var links = document.querySelectorAll('a[data-lightbox]'); if(!links.length) return;
  var d = document.createElement('dialog'); d.id = 'lightbox';
  d.innerHTML = '<button class="lb-x" type="button" aria-label="Close">×</button>' +
    '<button class="lb-prev" type="button" aria-label="Previous page">←</button>' +
    '<img alt=""><button class="lb-next" type="button" aria-label="Next page">→</button><p class="lb-cap mono"></p>';
  document.body.appendChild(d);
  var img = d.querySelector('img'), cap = d.querySelector('.lb-cap'),
      prev = d.querySelector('.lb-prev'), next = d.querySelector('.lb-next'), group = [], i = 0;
  function show(){
    var a = group[i];
    d.classList.remove('zoom'); d.scrollTop = 0;
    img.src = a.href; img.alt = a.querySelector('img').alt;
    cap.textContent = a.dataset.cap + (group.length > 1 ? ' · page ' + (i + 1) + ' of ' + group.length : '') + ' · click the page to zoom';
    prev.hidden = i === 0; next.hidden = i === group.length - 1;
  }
  function step(n){ if (group[i + n]) { i += n; show(); } }
  links.forEach(function(a){
    a.addEventListener('click', function(e){
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      group = Array.prototype.slice.call(document.querySelectorAll('a[data-lightbox="' + a.dataset.lightbox + '"]'));
      i = group.indexOf(a); show(); d.showModal();
    });
  });
  prev.addEventListener('click', function(){ step(-1); });
  next.addEventListener('click', function(){ step(1); });
  d.querySelector('.lb-x').addEventListener('click', function(){ d.close(); });
  img.addEventListener('click', function(){ d.classList.toggle('zoom'); });
  d.addEventListener('click', function(e){ if (e.target === d) d.close(); });
  d.addEventListener('keydown', function(e){
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });
}

// Concert piece pages: score pages sit in a sideways strip; swipe, scroll or
// use the arrow buttons to move one page at a time. The counter follows along.
function scoreSwipe(){
  document.querySelectorAll('[data-swipe]').forEach(function(s){
    var t = s.querySelector('.swipe-track'), slides = t.children,
        count = s.querySelector('.sw-count'), prev = s.querySelector('.sw-prev'), next = s.querySelector('.sw-next');
    function current(){
      if (t.scrollLeft >= t.scrollWidth - t.clientWidth - 2) return slides.length - 1;
      var best = 0;
      for (var i = 0; i < slides.length; i++){
        if (Math.abs(slides[i].offsetLeft - t.scrollLeft) < Math.abs(slides[best].offsetLeft - t.scrollLeft)) best = i;
      }
      return best;
    }
    function update(){
      var i = current();
      count.textContent = (i + 1) + ' / ' + slides.length;
      prev.disabled = i === 0; next.disabled = i === slides.length - 1;
    }
    function go(n){
      var i = Math.max(0, Math.min(slides.length - 1, current() + n));
      t.scrollTo({ left: slides[i].offsetLeft, behavior: 'smooth' });
    }
    var queued = false;
    t.addEventListener('scroll', function(){
      if (queued) return; queued = true;
      requestAnimationFrame(function(){ queued = false; update(); });
    });
    prev.addEventListener('click', function(){ go(-1); });
    next.addEventListener('click', function(){ go(1); });
    update();
  });
}

// Cues on a work page (the "Listen" section): one plays at a time; the slider
// shows and sets the position.
function trackPlayers(){
  var tracks = document.querySelectorAll('.track'); if(!tracks.length) return;
  var fmt = function(t){ t = Math.max(0, Math.round(t || 0)); return Math.floor(t/60) + ':' + ('0' + t%60).slice(-2); };
  tracks.forEach(function(track){
    var audio = track.querySelector('audio'), btn = track.querySelector('.tp');
    var seek = track.querySelector('.seek'), clock = track.querySelector('.tc');
    var name = track.querySelector('strong').textContent, dragging = false;
    btn.addEventListener('click', function(){
      if(audio.paused){
        document.querySelectorAll('.track audio').forEach(function(a){ if(a !== audio) a.pause(); });
        audio.play();
      } else audio.pause();
    });
    audio.addEventListener('play', function(){ tracks.forEach(function(t){ t.classList.remove('on'); }); track.classList.add('playing', 'on'); btn.setAttribute('aria-label', 'Pause ' + name); });
    audio.addEventListener('pause', function(){ track.classList.remove('playing'); btn.setAttribute('aria-label', 'Play ' + name); });
    audio.addEventListener('timeupdate', function(){
      if(!audio.duration) return;
      if(!dragging) seek.value = Math.round(audio.currentTime / audio.duration * 1000);
      clock.textContent = fmt(audio.currentTime) + ' / ' + fmt(audio.duration);
    });
    audio.addEventListener('ended', function(){ seek.value = 0; clock.textContent = audio.dataset.length; track.classList.remove('on'); });
    seek.addEventListener('input', function(){
      dragging = true;
      var go = function(){ audio.currentTime = seek.value / 1000 * audio.duration; dragging = false; };
      if(audio.duration) go();
      else { audio.preload = 'metadata'; audio.addEventListener('loadedmetadata', go, { once: true }); audio.load(); }
    });
  });
  // Stop the music when leaving the page.
  document.addEventListener('astro:before-swap', function(){ tracks.forEach(function(t){ t.querySelector('audio').pause(); }); }, { once: true });
}

// Links to a section on another page (works.html#more-credits, work-*.html#stills)
// open at the top of the page; scroll to the section once the page is in.
function jumpToHash(){
  var id = decodeURIComponent(location.hash.slice(1)); if(!id) return;
  var el = document.getElementById(id); if(el) el.scrollIntoView({behavior:'instant'}); // a smooth scroll gets cut off here
}

// Selected scores on the front page: the arrow buttons slide the poster row one
// card at a time, and once per visit the row nudges when it first comes into
// view, to show that it moves.
function railNav(){
  var rail = document.querySelector('.rail'); if(!rail) return;
  var btns = document.querySelectorAll('.rail-btn');
  var cards = rail.querySelectorAll('.card'); if(!cards.length) return;
  function update(){
    var box = rail.getBoundingClientRect();
    btns.forEach(function(b){
      b.disabled = b.dataset.dir < 0
        ? cards[0].getBoundingClientRect().left >= box.left - 2
        : cards[cards.length - 1].getBoundingClientRect().right <= box.right + 2;
    });
  }
  btns.forEach(function(b){
    b.addEventListener('click', function(){
      var step = cards[0].getBoundingClientRect().width + 28;
      rail.scrollBy({left: step * Number(b.dataset.dir), behavior: 'smooth'});
    });
  });
  rail.addEventListener('scroll', update, {passive: true});
  addEventListener('resize', update);
  update();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || sessionStorage.getItem('railNudged')) return;
  var io = new IntersectionObserver(function(entries){
    if (!entries[0].isIntersecting) return;
    io.disconnect();
    if (rail.scrollLeft > 4) return;
    sessionStorage.setItem('railNudged', '1');
    setTimeout(function(){
      rail.animate([{transform: 'none'}, {transform: 'translateX(-120px)', offset: .45}, {transform: 'translateX(12px)', offset: .75}, {transform: 'none'}],
        {duration: 1400, easing: 'ease-in-out'});
    }, 400);
  }, {threshold: .5});
  io.observe(rail);
}

document.addEventListener('astro:page-load', function(){
  posterFallback();
  filterChips();
  posterPeek();
  scoreLightbox();
  scoreSwipe();
  trackPlayers();
  railNav();
  jumpToHash();
});
