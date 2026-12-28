const atlas=document.querySelector('#collaboration-map');
const pickPlace=key=>{
 atlas.querySelector('.atlas-results').scrollTop=0;
 atlas.querySelectorAll('[data-place]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.place===key));
 atlas.querySelectorAll('[data-route]').forEach(g=>g.classList.toggle('lit',g.dataset.route===key));
 atlas.querySelectorAll('.work-list').forEach(p=>{p.hidden=p.id!=='work-'+key;if(p.hidden)p.querySelectorAll('details').forEach(d=>d.open=false)});
};
atlas.querySelectorAll('[data-place]').forEach(b=>b.onclick=()=>pickPlace(b.dataset.place));
pickPlace(atlas.querySelector('[data-place][aria-pressed=true]').dataset.place);
