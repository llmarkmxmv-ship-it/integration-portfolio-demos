function run(input) {
 const allowed={Candidate:['id','firstName','status'],JobOrder:['id','title','status']};
 const q=input.request; const fields=q.fields??allowed[q.entity];
 if(!['search','get'].includes(q.operation)||!Object.hasOwn(allowed,q.entity)||!Array.isArray(fields)||fields.some(f=>!allowed[q.entity].includes(f))) return {status:403,error:'operation, entity or field not allowed'};
 const count=Math.max(1,Math.min(20,Number.isInteger(q.count)?q.count:5));
 const rows=(input.records??[]).filter(r=>r.entity===q.entity&&!r.isDeleted).filter(r=>q.operation==='get'?String(r.id)===String(q.id):String(r.firstName??r.title??'').toLowerCase().includes(String(q.term??'').toLowerCase()));
 return {status:200,data:rows.slice(0,count).map(r=>Object.fromEntries(fields.map(f=>[f,r[f]??null])))};
}
export {run};
