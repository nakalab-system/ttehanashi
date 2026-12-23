import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash,generateKeyPairSync,sign} from 'node:crypto';
import {storage} from '../live.js';
import post from '../api/publish.js';
import feed from '../api/feed.js';
import items from '../articles.mjs';

function response(){
 return {setHeader(){},status(code){this.code=code;return this},json(body){this.data=body;return this}}
}
test('publish actual MP4, reject unsigned changes, deduplicate, isolate region',async t=>{
 const {privateKey,publicKey}=generateKeyPairSync('ed25519');
 process.env.TTE_PUBLISH_PUBLIC_KEY=publicKey.export({type:'spki',format:'der'}).toString('base64');
 process.env.BLOB_READ_WRITE_TOKEN='test-only';
 const files=new Map();
 const addr=k=>'https://test.public.blob.vercel-storage.com/'+k;
 t.mock.method(storage,'list',async({prefix})=>({blobs:[...files.keys()].filter(k=>k.startsWith(prefix)).sort().map(k=>({url:addr(k)}))}));
 t.mock.method(storage,'put',async(k,v)=>{files.set(k,v);return {url:addr(k)}});
 t.mock.method(globalThis,'fetch',async url=>new Response(files.get(new URL(url).pathname.slice(1))));
 const a=items[2],body=readFileSync(new URL('../public'+a.video,import.meta.url)),time=String(Date.now());
 const meta=Buffer.from(JSON.stringify(a)).toString('base64url');
 const sig=sign(null,Buffer.from([time,meta,createHash('sha256').update(body).digest('hex')].join('.')),privateKey).toString('base64url');
 const request={method:'POST',headers:{'content-type':'application/octet-stream','x-time':time,'x-article':meta,'x-signature':sig},body};
 assert.equal((await post({...request,body:body.subarray(0,50)},response())).code,401);
 for(let i=0;i<2;i++)assert.equal((await post(request,response())).code,200);
 assert.equal(files.size,2);
 for(const region of ['saga','fukuoka']){
 const r=await feed({method:'GET',url:'/feed?region='+region,headers:{}},response());
 assert.equal(r.data.items.length,2);
 assert.equal(r.data.items.filter(x=>x.id===a.id).length,region==='saga'?0:1);
 if(region==='fukuoka')assert.equal(r.data.items[0].video,addr('clips/'+a.id+'.mp4'))
 }
});
