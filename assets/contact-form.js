(()=>{
 const form=document.querySelector('#enquiry');if(!form)return;
 form.querySelector('button[type=submit]').disabled=false;
 const category=form.elements.topic,status=document.querySelector('#form-status'),groups=[...form.querySelectorAll('.contact-category-fields')],dependents=[...form.querySelectorAll('.contact-dependent')];
 function update(){
  const active=category.value;
  groups.forEach(group=>{const visible=group.dataset.categories.split(' ').includes(active);group.hidden=!visible;group.querySelectorAll('input,select,textarea').forEach(field=>field.disabled=!visible)});
  dependents.forEach(group=>{const parent=group.closest('.contact-category-fields'),visible=!parent.hidden&&form.elements[group.dataset.depends].value===group.dataset.value;group.hidden=!visible;group.querySelectorAll('input,select,textarea').forEach(field=>field.disabled=!visible)});
  status.textContent='';form.elements.email.setCustomValidity('');form.elements.business_email.setCustomValidity('');
 }
 const aliases={careers:'hr',media:'pr',press:'pr',sponsorship:'events',investments:'investment',vendors:'vendor'};
 let topic=new URLSearchParams(location.search).get('topic');if(topic==='airlines'){topic='general';form.elements.subject.value='Airline opportunities enquiry'}if(topic){topic=aliases[topic]||topic;if([...category.options].some(o=>o.value===topic))category.value=topic}
 category.addEventListener('change',update);['vendor_registered','vendor_experience','vendor_certificate'].forEach(name=>form.elements[name].addEventListener('change',update));
 form.addEventListener('input',e=>{if(e.target.setCustomValidity)e.target.setCustomValidity('');status.textContent=''});form.addEventListener('change',e=>{if(e.target.setCustomValidity)e.target.setCustomValidity('')});
 form.addEventListener('submit',event=>{
  event.preventDefault();
  [...form.elements].forEach(field=>{if(field.setCustomValidity)field.setCustomValidity('')});
  for(const field of form.querySelectorAll('input[required],textarea[required]')){if(!field.disabled&&field.type!=='file'&&field.type!=='checkbox'&&!field.value.trim())field.setCustomValidity('Please complete this field.')}
  if(category.value==='vendor'){
   const email=form.elements.business_email,address=email.value.trim().toLowerCase(),domain=address.split('@')[1]||'';
   const publicProviders=['gmail.com','yahoo.com','outlook.com','hotmail.com','icloud.com','live.com','aol.com','proton.me','protonmail.com'];
   if(domain&&publicProviders.includes(domain))email.setCustomValidity('Please use your company-domain email address.');
   const file=form.elements.capability_statement.files[0];if(file&&!file.name.toLowerCase().endsWith('.pdf'))form.elements.capability_statement.setCustomValidity('Please choose a PDF file.');
  }
  if(!form.reportValidity()){status.textContent='Please review the highlighted fields.';return}
  status.textContent='Preview complete. No enquiry has been sent or saved.';
 });
 update();
})();
