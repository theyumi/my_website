// Poster fallback: if an image can't load, the typeset title card underneath shows instead.
document.querySelectorAll('.poster img').forEach(function(img){
  function gone(){ img.remove(); }
  img.addEventListener('error', gone);
  if (img.complete && img.naturalWidth === 0) gone();
});

// Hero: slow "wind" of staff lines in the palette.
(function(){
  var c = document.getElementById('wind'); if(!c) return;
  var x = c.getContext('2d'), w, h, t = 0, mx = .5, my = .5;
  var cols = ['#CDD5C6','#E7EAF4','#E8D4C6','#EDE9BD'];
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function size(){ var r = c.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio||1); w = r.width; h = r.height; c.width = w*d; c.height = h*d; x.setTransform(d,0,0,d,0,0); }
  function draw(){
    x.clearRect(0,0,w,h);
    for (var b=0;b<4;b++){ // soft colour fields
      var bx = w*(.18+.24*b) + Math.sin(t*.4+b)*60, by = h*(.3+.12*Math.cos(t*.3+b*2));
      var g = x.createRadialGradient(bx,by,0,bx,by,Math.max(w,h)*.34);
      g.addColorStop(0,cols[b]); g.addColorStop(1,'rgba(251,242,237,0)');
      x.fillStyle = g; x.fillRect(0,0,w,h);
    }
    for (var s=0;s<5;s++){ // five-line staves, bent by a slow wave and the pointer
      for (var l=0;l<5;l++){
        x.beginPath();
        var base = h*(.12+.19*s) + l*9;
        for (var px=0; px<=w; px+=12){
          var k = px/w;
          var y = base + Math.sin(k*5 + t + s*.9)*(18+s*5) + Math.sin(k*13 - t*1.4 + l)*4 + (my-.5)*70*Math.exp(-Math.pow((k-mx)*3.2,2));
          px ? x.lineTo(px,y) : x.moveTo(px,y);
        }
        x.strokeStyle = 'rgba(30,36,34,' + (.10+.035*s) + ')'; x.lineWidth = 1; x.stroke();
      }
    }
    if(!still){ t += .006; requestAnimationFrame(draw); }
  }
  size(); draw();
  window.addEventListener('resize', function(){ size(); if(still) draw(); });
  c.parentElement.addEventListener('pointermove', function(e){ var r = c.getBoundingClientRect(); mx = (e.clientX-r.left)/r.width; my = (e.clientY-r.top)/r.height; });
})();

// Hero: rotating discipline word under the name.
(function(){
  var el = document.querySelector('.swap'); if(!el) return;
  var words = (el.getAttribute('data-words')||'').split('|'), i = 0;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  setInterval(function(){ i = (i+1)%words.length; el.textContent = words[i]; }, 1200);
})();

// Works + credits: filter chips. Reads #film / #animation / #documentary / #games from the URL.
(function(){
  var chips = document.querySelectorAll('.chip'); if(!chips.length) return;
  var items = document.querySelectorAll('[data-kind]');
  function set(k){
    chips.forEach(function(c){ c.setAttribute('aria-pressed', String(c.dataset.f === k)); });
    items.forEach(function(r){ r.hidden = !(k === 'all' || r.dataset.kind === k); });
  }
  chips.forEach(function(c){ c.addEventListener('click', function(){ set(c.dataset.f); }); });
  var h = location.hash.replace('#','');
  set(['film','animation','documentary','games'].indexOf(h) > -1 ? h : 'all');
})();

// Works: poster peeks out beside the cursor on hover (pointer devices only).
(function(){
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
})();
