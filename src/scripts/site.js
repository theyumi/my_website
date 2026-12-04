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

// Links to a section on another page (works.html#more-credits, work-*.html#stills)
// open at the top of the page; scroll to the section once the page is in.
function jumpToHash(){
  var id = decodeURIComponent(location.hash.slice(1)); if(!id) return;
  var el = document.getElementById(id); if(el) el.scrollIntoView({behavior:'instant'}); // a smooth scroll gets cut off here
}

document.addEventListener('astro:page-load', function(){
  posterFallback();
  filterChips();
  posterPeek();
  scoreLightbox();
  jumpToHash();
});
