function run(input) {
 const actions=[]; for(const r of input.rows){const email=String(r.email??'').trim().toLowerCase();if(!email.includes('@')){actions.push({id:r.id,action:'reject'});continue;}
 const exact=input.contacts.filter(c=>[c.email,...(c.secondary??[])].some(e=>String(e).toLowerCase()===email));
 const names=input.contacts.filter(c=>c.name.toLowerCase()===String(r.name).toLowerCase());
 if(exact.length===1)actions.push({id:r.id,action:'match',contact:exact[0].id});else if(exact.length>1||names.length>0)actions.push({id:r.id,action:'review'});else actions.push({id:r.id,action:'create_proposal',email});
 }return {actions,writes:0};
}
export {run};
