export async function encodeArguments(args){return Promise.all(args.map(async a=>{
 if(a instanceof FormData){const entries=[];for(const [k,v]of a.entries()){
  if(v instanceof File){if(v.size>10*1024*1024)throw new Error('Arquivo muito grande.');
   if(/\.pdf$/i.test(v.name)){
    const pdfjs=await import('pdfjs-dist');const worker=(await import('pdfjs-dist/build/pdf.worker.min.mjs?url')).default;pdfjs.GlobalWorkerOptions.workerSrc=worker;
    const doc=await pdfjs.getDocument({data:new Uint8Array(await v.arrayBuffer()),isEvalSupported:false}).promise;let text='';
    try{for(let i=1;i<=doc.numPages;i++){const content=await(await doc.getPage(i)).getTextContent();text+=content.items.map(x=>x.str+(x.hasEOL?'\n':' ')).join('')+'\n';}}finally{await doc.destroy()}
    const bytes=new TextEncoder().encode(text);entries.push([k,{$file:true,name:v.name,type:'text/plain',bytes:Array.from(bytes)}]);
   }else entries.push([k,{$file:true,name:v.name,type:v.type,bytes:Array.from(new Uint8Array(await v.arrayBuffer()))}]);
  }else entries.push([k,v]);
 }return {$form:true,entries};}return a;
}));}
export function decodeArguments(args){return args.map(a=>{if(a?.$form){const fd=new FormData();for(const [k,v]of a.entries){if(v?.$file)fd.append(k,new File([new Uint8Array(v.bytes)],v.name,{type:v.type}));else fd.append(k,v)}return fd}return a;});}
