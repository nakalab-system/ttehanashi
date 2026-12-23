import {createHash,createPublicKey,verify} from 'node:crypto';
import {ready,validate,store} from '../live.js';
export default async function publish(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method==='GET')return res.status(200).json({ready:ready()});
 if(req.method!=='POST'||req.headers['content-type']!=='application/octet-stream')return res.status(405).json({});
 if(!ready())return res.status(503).json({});
 const time=req.headers['x-time'],meta=req.headers['x-article'],sig=req.headers['x-signature'];
 if(!/^\d{13}$/.test(time)||Math.abs(Date.now()-Number(time))>300000||!meta||!sig)return res.status(401).json({});
 const bytes=req.body;
 if(!Buffer.isBuffer(bytes)||bytes.length>4100000||bytes.toString('ascii',4,8)!=='ftyp')return res.status(400).json({});
 let item;
 try{
 const key=createPublicKey({key:Buffer.from(process.env.TTE_PUBLISH_PUBLIC_KEY.trim(),'base64'),format:'der',type:'spki'});
 const data=Buffer.from([time,meta,createHash('sha256').update(bytes).digest('hex')].join('.'));
 if(!verify(null,data,key,Buffer.from(sig,'base64url')))return res.status(401).json({});
 item=validate(JSON.parse(Buffer.from(meta,'base64url').toString()));
 }catch{return res.status(400).json({})}
 await store(item,bytes);
 return res.status(200).json({id:item.id});
}
