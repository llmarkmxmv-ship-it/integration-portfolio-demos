function run(input) {
 const chunks=[];const seen=new Set();const size=80;
 for(const doc of input.documents){const key=JSON.stringify([doc.id,doc.revision]);if(seen.has(key))continue;seen.add(key);const text=String(doc.text??'').trim();for(let i=0;i<text.length;i+=size)chunks.push({id:JSON.stringify([doc.id,doc.revision,i]),text:text.slice(i,i+size),dimensions:512});}
 return {chunks,writes:0};
}
export {run};
