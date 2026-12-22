(() => {
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  function show(node,index,kind){
    if(reduce.matches) return;
    node.style.setProperty('--order', Math.min(index,5)*85+'ms');
    node.classList.remove('building','unseal');
    node.classList.add(kind);
  }
  const observer=new IntersectionObserver(entries=>{
    let order=0;
    for(const entry of entries){
      if(!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      show(entry.target,order++,'building');
    }
  },{rootMargin:'0px 0px -4%'});
  document.querySelectorAll('.hero .in > *, .nums > div, #projetos article, #lab .jr').forEach(node=>observer.observe(node));
  document.addEventListener('animationend',event=>{
    if(event.animationName==='trace') event.target.classList.remove('building');
    if(event.animationName==='unseal') event.target.classList.remove('unseal');
  });
  const controls=document.querySelector('#lab .categories');
  const rows=[...document.querySelectorAll('#lab .jr')];
  controls.hidden=false;
  for(const label of ['Todos','Dados','Visual','WebGL']){
    const button=document.createElement('button');
    button.type='button';
    button.textContent=label;
    button.setAttribute('aria-pressed',String(label==='Todos'));
    controls.append(button);
    button.addEventListener('click',()=>{
      for(const item of controls.children) item.setAttribute('aria-pressed',String(item===button));
      // Restart the mask even when a second choice arrives mid-transition.
      for(const row of rows) row.classList.remove('unseal');
      controls.getBoundingClientRect();
      let index=0;
      for(const row of rows){
        const matches=label==='Todos'||row.querySelector('.t').textContent.includes(label);
        row.closest('li').hidden=!matches;
        observer.unobserve(row);
        if(matches) show(row,index++,'unseal');
      }
    });
  }
})();
