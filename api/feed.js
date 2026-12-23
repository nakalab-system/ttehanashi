import {recent} from '../live.js';
import {randomUUID} from 'node:crypto';
import items from '../articles.mjs';
export default async function handler(req,res){
 res.setHeader('Cache-Control','private, no-store');
 const region=new URL(req.url,'http://localhost').searchParams.get('region')==='fukuoka'?'fukuoka':'saga';
 const live=await recent(region);const list=[...live,...items.filter(a=>a.region===region&&!live.some(x=>x.id===a.id))];
 const url=process.env.UPSTASH_REDIS_REST_URL,token=process.env.UPSTASH_REDIS_REST_TOKEN;
 const localOnly=!url&&!token;
 if(!localOnly&&(!url||!token))return res.status(503).json({});
 const who=req.headers.cookie?.match(/(?:^|; *)tte=([a-f0-9-]{36})(?:;|$)/)?.[1]||randomUUID();
 res.setHeader('Set-Cookie','tte='+who+'; Path=/; Max-Age=31536000; HttpOnly; SameSite=Strict; Secure');
 const commands=[],key=id=>'tte:'+region+':'+id;
 if(req.method==='POST'){
 if(req.headers.origin!=='https://'+req.headers.host)return res.status(403).json({});
 const {id,vote}=req.body||{};
 if(!list.some(a=>a.id===id)||!['yes','no','clear'].includes(vote))return res.status(400).json({});
 if(!localOnly)commands.push(vote==='clear'?['HDEL',key(id),who]:['HSET',key(id),who,vote]);
 }else if(req.method!=='GET')return res.status(405).json({});
 let results=[];
 if(!localOnly){
 for(const a of list)commands.push(['HGETALL',key(a.id)]);
 const r=await fetch(url.replace(/\/$/,'')+'/pipeline',{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(commands),redirect:'error',signal:AbortSignal.timeout(5000)});
 if(!r.ok)return res.status(503).json({});
 const all=await r.json();if(all.some(x=>x.error))return res.status(503).json({});
 results=all.slice(-list.length);
 }
 return res.status(200).json({published:true,localOnly,state:{},items:list.map((a,i)=>{
 const flat=results[i]?.result||[],total=flat.length/2;
 let yes=0,mine=null;
 for(let j=0;j<flat.length;j+=2){if(flat[j]===who)mine=flat[j+1];if(flat[j+1]==='yes')yes++}
 return {...a,yes,total,mine,status:total>=5&&yes/total>=.7?'事実っぽい':'うわさ'}
 })})
}
