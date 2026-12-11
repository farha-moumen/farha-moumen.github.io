(function(){
  var now=new Date();
  document.querySelectorAll('[data-date]').forEach(function(el){
    var d=el.getAttribute('data-date');
    var t=new Date(d);
    if(el.getAttribute('data-nov')||(d&&!isNaN(t)&&t>now)){
      el.querySelectorAll('.soon').forEach(function(s){s.hidden=false});
      el.classList.add('upcoming');
    }
  });
  if(document.querySelector('.langs'))return;
  var m=(location.pathname.split('/').pop()||'index.html').match(/^(?:(?:en|pl)-)?(index|story-\d+)\.html$/);
  if(!m)return;
  var page=m[1];
  function u(l){
    if(page==='index')return l==='ar'?'index.html':l+'.html';
    return (l==='ar'?'':l+'-')+page+'.html';
  }
  var cur=(document.documentElement.lang||'ar').toLowerCase().slice(0,2);
  if(['ar','en','pl'].indexOf(cur)<0)cur='ar';
  var names={ar:'\u0627\u0644\u0639\u0631\u0628\u064a\u0629',en:'English',pl:'Polski'};
  var span=document.createElement('span');
  span.className='langs';
  ['ar','en','pl'].forEach(function(l){
    var a=document.createElement('a');
    a.href=u(l);a.textContent=names[l];a.setAttribute('hreflang',l);a.setAttribute('lang',l);
    if(l===cur)a.setAttribute('aria-current','true');
    span.appendChild(a);
  });
  var nav=document.querySelector('.top nav');
  if(!nav)return;
  var yt=nav.querySelector('.btn');
  if(yt){nav.insertBefore(span,yt);}else{nav.appendChild(span);}
})();
