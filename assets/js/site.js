/* Replaces the parts of Adobe Portfolio's script this site uses:
   1) mobile menu  2) responsive justified image grids  3) logo hover, touch
   behavior, image protection and the Photography page's scroll-down arrow.
   (Adobe's image lightbox is switched off on the original site, so it is not included.) */
(function(){
  // ---------- 1. Mobile menu ----------
  var nav=document.querySelector('.responsive-nav');
  if(nav){var rnNav=nav.querySelector('nav');if(!rnNav){var m=document.querySelector('.site-header nav, .site-container nav');if(m){rnNav=m.cloneNode(true);nav.appendChild(rnNav);}}if(rnNav)rnNav.style.setProperty('display','block','important');}
  function setNav(open){if(!nav)return;nav.style.display=open?'flex':'';nav.style.opacity=open?'1':'';nav.style.visibility=open?'visible':'';document.body.style.overflow=open?'hidden':'';}
  document.querySelectorAll('.js-hamburger').forEach(function(b){b.addEventListener('click',function(){setNav(true)})});
  document.querySelectorAll('.js-close-responsive-nav').forEach(function(b){b.addEventListener('click',function(){setNav(false)})});

  // ---------- 3. Page behaviors from the original ----------
  var body=document.body;
  body.classList.add('link-transition');   // smooth color fades on links
  body.classList.add('disable-download');  // image protection (Adobe setting was on): no right-click/drag saving
  var hasTouch=('ontouchstart' in window)||navigator.maxTouchPoints>0;
  if(hasTouch){
    body.classList.add('has-touch');
    // touchscreens: show a project's title overlay while it is being tapped
    document.querySelectorAll('.js-project-cover-touch').forEach(function(c){
      c.addEventListener('touchstart',function(){c.classList.add('touch-hover');c.addEventListener('touchend',function(){c.classList.remove('touch-hover')},{once:true})},{passive:true});
    });
  }else{
    // mouse: enable logo rollover and grid hover effects
    document.querySelectorAll('.grid__item-container, .logo.has-rollover, .logo-secondary.has-rollover').forEach(function(e){e.classList.add('hoverable')});
  }
  // Photography header image: down arrow scrolls to the content
  document.querySelectorAll('.js-masthead-arrow').forEach(function(a){a.addEventListener('click',function(){
    var target=document.querySelector('.js-site-wrap');if(!target)return;
    window.scrollTo({top:target.getBoundingClientRect().top+window.pageYOffset,behavior:'smooth'});
  })});

  // ---------- 2. Justified image grids (same rules as the original) ----------
  var MAX_RATIO=1.5;
  var BREAKPOINTS=[{width:1325,modifier:220/260},{width:1024,modifier:170/260},{width:768,modifier:.5},{width:540,modifier:90/260}];
  function bpModifier(w){return BREAKPOINTS.reduce(function(best,b){return (b.width>=w&&b.width<best.width)?b:best},{width:Infinity,modifier:1}).modifier}
  function f(el,prop){return parseFloat(getComputedStyle(el)[prop])||0}
  function gridData(grid){
    return [].map.call(grid.querySelectorAll('.js-grid-item-container'),function(el){
      if(!el.dataset.baseFlex){el.dataset.baseFlex=el.getAttribute('data-flex-grow')||parseFloat(el.style.flexGrow)||260;}
      var h=+el.dataset.height||el.offsetHeight, w=+el.dataset.width||el.offsetWidth, fw=+el.dataset.baseFlex;
      var nonContent=(el.offsetWidth+f(el,'marginLeft')+f(el,'marginRight'))-el.clientWidth;
      return {el:el,flexWidth:fw,flexHeight:Math.round(fw*h/w),nonContent:Math.max(0,nonContent)};
    });
  }
  function rowHeights(items,width,mod){
    var rows=[],row=[],left=width;
    function flush(){if(!row.length)return;var sum=row.reduce(function(s,r){return s+r.w},0),k=width/sum;rows.push(row[0].h*k);row=[];}
    items.forEach(function(it){var w=mod*it.flexWidth+it.nonContent,h=mod*it.flexHeight;if(left>=w){left-=w}else{flush();left=width-w}row.push({w:w,h:h})});
    flush();return rows;
  }
  function layout(grid){
    var items=gridData(grid);if(!items.length)return;
    var cs=getComputedStyle(grid),width=parseFloat(cs.width);
    if(cs.boxSizing==='border-box')width-=f(grid,'paddingLeft')+f(grid,'paddingRight');
    var a=bpModifier(width),mod=1,step=0,last=Infinity,avg=1,sign=-1;
    while(last/avg>MAX_RATIO&&mod<2){
      mod=(1+step*(sign*=-1))*a;
      var hs=rowHeights(items,width,mod).reverse();last=hs[0];var rest=hs.slice(1);
      avg=rest.reduce(function(s,x){return s+x},0)/rest.length;step+=.005;
    }
    var useMod=mod<2?mod:1;
    items.forEach(function(it){var w=useMod*it.flexWidth;it.el.style.width=w+'px';it.el.style.flexGrow=String(w)});
    var spacer=grid.querySelector('.js-grid-spacer');
    function toggle(on){if(spacer){spacer.classList.toggle('grid__item-spacer',on);spacer.style.display=on?'block':'none'}}
    toggle(false);
    var lastH=items[items.length-1].el.offsetHeight;
    toggle(!(mod<2)||lastH/avg>2.5);
    grid.classList.add('grid--ready');
  }
  var grids=[].slice.call(document.querySelectorAll('.js-grid-main'));
  function all(){grids.forEach(layout)}
  if(grids.length){all();var t;window.addEventListener('resize',function(){clearTimeout(t);t=setTimeout(all,50)});window.addEventListener('load',all);}
})();
