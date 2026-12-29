(()=>{
 const header=document.querySelector('.site-header');if(!header)return;
 const current=location.pathname.split('/').pop()||'index.html',section=document.body.dataset.section;
 header.querySelectorAll('.nav-item > a, .submenu a, .header-contact, .mobile-nav-utilities a').forEach(a=>{const url=new URL(a.href,location.href);if(url.pathname===location.pathname&&!url.hash){a.classList.add('is-current-page');a.setAttribute('aria-current','page')}});
 if(section){const group=header.querySelector('#nav-'+section)?.closest('.nav-group');const link=group?.querySelector('.nav-item>a');if(link&&!link.classList.contains('is-current-page')){link.classList.add('is-current-section');link.setAttribute('aria-current','location')}}
 const search=header.querySelector('.header-search');if(search&&current==='search.html'){search.classList.add('is-current-page');search.setAttribute('aria-current','page')}
 const insideAction=document.querySelector('.page-hero .hero-primary[href="#asset-story"]');insideAction?.addEventListener('click',()=>document.querySelector('#asset-tab-inside')?.click());
 const trigger=document.querySelector('#portal-open'),dialog=document.querySelector('#portal-dialog');if(!trigger||!dialog)return;
 const cancel=dialog.querySelector('#portal-cancel'),proceed=dialog.querySelector('#portal-continue');const portalUrl=dialog.dataset.portalUrl||''; // Replace demo URLs when approved.
 if(portalUrl&&proceed){try{const url=new URL(portalUrl);if(url.protocol==='https:'){proceed.href=url.href;proceed.target='_blank';proceed.rel='noopener noreferrer';proceed.removeAttribute('aria-disabled');dialog.querySelector('.portal-unavailable').hidden=!dialog.dataset.portalUrl.includes('example.com')}}catch{}}
 trigger.addEventListener('click',()=>dialog.showModal());cancel.addEventListener('click',()=>dialog.close());proceed?.addEventListener('click',e=>{if(proceed.getAttribute('aria-disabled')==='true')e.preventDefault();else dialog.close()});dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
})();
