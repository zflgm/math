(function(){
  var auto=[];
  window.addEventListener('beforeprint',function(){
    auto=[];
    document.querySelectorAll('details.ans').forEach(function(d){ if(!d.open){ d.open=true; auto.push(d); } });
  });
  window.addEventListener('afterprint',function(){ auto.forEach(function(d){ d.open=false; }); auto=[]; });
  var bank=document.getElementById('qbank'); if(!bank) return;
  var cards=[].slice.call(bank.querySelectorAll('.qcard'));
  var groups=[].slice.call(bank.querySelectorAll('.group'));
  var btns=[].slice.call(document.querySelectorAll('.seg button'));
  var chips=[].slice.call(document.querySelectorAll('.kp-chip'));
  var kw=document.getElementById('kw');
  var countEl=document.getElementById('count');
  var toggleBtn=document.getElementById('toggleAll');
  var empty=document.getElementById('empty');
  var state={part:'all',kp:'all',kw:''};
  function apply(){
    var shown=0;
    cards.forEach(function(c){
      var okPart=(state.part==='all'||c.getAttribute('data-part')===state.part);
      var okKp=(state.kp==='all'||c.getAttribute('data-kp')===state.kp);
      var okKw=(!state.kw||c.getAttribute('data-search').indexOf(state.kw)>=0);
      var show=okPart&&okKp&&okKw;
      if(show){ c.removeAttribute('hidden'); shown++; } else { c.setAttribute('hidden',''); }
    });
    groups.forEach(function(g){
      var any=g.querySelectorAll('.qcard:not([hidden])').length>0;
      var okPart=(state.part==='all'||g.getAttribute('data-part')===state.part);
      if(any&&okPart){ g.removeAttribute('hidden'); } else { g.setAttribute('hidden',''); }
    });
    if(countEl) countEl.textContent='显示 '+shown+' / '+cards.length+' 题';
    if(empty) empty.hidden=shown>0;
  }
  btns.forEach(function(b){
    b.addEventListener('click',function(){
      btns.forEach(function(x){ x.classList.remove('on'); x.setAttribute('aria-selected','false'); });
      b.classList.add('on'); b.setAttribute('aria-selected','true');
      state.part=b.getAttribute('data-part'); apply();
    });
  });
  chips.forEach(function(ch){
    ch.addEventListener('click',function(){
      chips.forEach(function(x){ x.classList.remove('on'); x.setAttribute('aria-pressed','false'); });
      ch.classList.add('on'); ch.setAttribute('aria-pressed','true');
      state.kp=ch.getAttribute('data-kp'); apply();
    });
  });
  if(kw){ kw.addEventListener('input',function(){ state.kw=kw.value.trim().toLowerCase(); apply(); }); }
  if(toggleBtn){
    toggleBtn.addEventListener('click',function(){
      var ds=[].slice.call(document.querySelectorAll('.qcard details.ans'));
      var anyClosed=ds.some(function(d){ return !d.open; });
      ds.forEach(function(d){ d.open=anyClosed; });
      toggleBtn.textContent=anyClosed?'收起全部答案':'展开全部答案';
    });
  }
  apply();
})();