import {list,put} from '@vercel/blob';
const cached=new Map();
export const storage={list,put};
export const ready=()=>Boolean(process.env.BLOB_READ_WRITE_TOKEN&&process.env.TTE_PUBLISH_PUBLIC_KEY);
const validId=x=>typeof x==='string'&&/^[a-f0-9]{20}$/.test(x);
export function validate(item){
 if(!item||!validId(item.id)||!['saga','fukuoka'].includes(item.region))throw Error('invalid article');
 if(!['title','lead','area','body'].every(k=>typeof item[k]==='string'&&item[k].trim()&&item[k].length<=650))throw Error('invalid text');
 if(!Array.isArray(item.sourceIds)||!item.sourceIds.length||item.sourceIds.length>10||!item.sourceIds.every(id=>typeof id==='string'&&/^\d{1,24}$/.test(id)))throw Error('invalid sources');
 if(!Number.isSafeInteger(item.authorCount)||item.authorCount<1||item.authorCount>item.sourceIds.length||!Number.isSafeInteger(item.created))throw Error('invalid count');
 const {id,region,title,lead,body,area,authorCount,sourceIds,created}=item;
 return {id,region,title,lead,body,area,authorCount,sourceIds,created,edited:false,model:'ollama'}
}
export async function recent(region,strict=false){
 if(!process.env.BLOB_READ_WRITE_TOKEN)return [];
 const cache=cached.get(region);
 if(!strict&&cache?.until>Date.now())return cache.items;
 try{
 const {blobs}=await storage.list({prefix:'feeds/'+region+'/',limit:1});
 let items=[];
 if(blobs.length){
 const r=await fetch(blobs[0].url,{redirect:'error',signal:AbortSignal.timeout(5000)});
 if(!r.ok)throw Error('feed unavailable');
 items=(await r.json()).map(a=>{
 if(a.region!==region||!/^https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com\/clips\/[a-f0-9]+\.mp4$/i.test(a.video))throw Error('invalid media');
 return {...validate(a),video:a.video}
 });
 }
 cached.set(region,{items,until:Date.now()+30000});return items
 }catch(e){if(strict)throw e;console.warn('live feed temporarily unavailable');return cache?.items||[]}
}
export async function store(item,bytes){
 const current=await recent(item.region,true);
 if(current.some(a=>a.id===item.id))return;
 const options={access:'public',addRandomSuffix:false,allowOverwrite:true};
 const video=await storage.put('clips/'+item.id+'.mp4',bytes,{...options,contentType:'video/mp4'});
 const items=[{...item,video:video.url},...current].slice(0,20);
 await storage.put('feeds/'+item.region+'/'+(9999999999999-Date.now())+'-'+item.id+'.json',JSON.stringify(items),{...options,contentType:'application/json'});
 cached.delete(item.region)
}
