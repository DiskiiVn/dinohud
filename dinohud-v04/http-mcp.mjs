/* DinoHUD local Streamable HTTP MCP adapter. GPL-3.0. Node 18+. */
import http from 'node:http';
import {randomBytes,timingSafeEqual} from 'node:crypto';
import {callLive,getLiveStatus} from '../mcp-server/live_client.mjs';
import {pathToFileURL} from 'node:url';
const OPS=['align_left','align_center','align_right','align_top','align_middle','align_bottom','distribute_h','distribute_v','stack_horizontal','stack_vertical','mirror_h','mirror_v','snap_grid'];
const empty={type:'object',properties:{},additionalProperties:false};
const tools=[
{name:'studio_status',description:'Read active DinoHUD workspace and selection. Studio must be open.',inputSchema:empty},
{name:'studio_capture_preview',description:'Capture rendered HUD or GUI preview as PNG.',inputSchema:{type:'object',properties:{scale:{type:'integer',minimum:1,maximum:3}},additionalProperties:false}},
{name:'studio_layout_selection',description:'Arrange explicitly selected element IDs. Requires local --write opt-in.',inputSchema:{type:'object',properties:{op:{type:'string',enum:OPS},element_ids:{type:'array',minItems:1,maxItems:100,items:{type:['string','integer']}},gap:{type:'integer',minimum:0,maximum:100},grid:{type:'integer',minimum:1,maximum:64}},required:['op','element_ids'],additionalProperties:false}}
];
const rpcError=(id,code,message)=>({jsonrpc:'2.0',id,error:{code,message}});
const result=(id,data)=>({jsonrpc:'2.0',id,result:data});
const toolResult=(id,v,isError=false)=>result(id,{content:[{type:'text',text:typeof v==='string'?v:JSON.stringify(v)}],isError});
function same(a,b){const x=Buffer.from(a),y=Buffer.from(b);return x.length===y.length&&timingSafeEqual(x,y);}
function validArgs(a,keys){return a&&typeof a==='object'&&!Array.isArray(a)&&Object.keys(a).every(k=>keys.includes(k));}
export function makeHandler({token,write=false,live=callLive,status=getLiveStatus}){
 if(typeof token!=='string'||token.length<32)throw new Error('Use a token of at least 32 characters');
 let busy=false;
 async function dispatch(msg){
 const id=msg?.id??null;
 if(!msg||msg.jsonrpc!=='2.0'||typeof msg.method!=='string')return rpcError(id,-32600,'Invalid request');
 if(msg.method.startsWith('notifications/')&&msg.id===undefined)return null;
 if(msg.id===undefined)return null;
 if(msg.method==='initialize'){const p=msg.params?.protocolVersion;return result(id,{protocolVersion:['2025-03-26','2025-06-18','2025-11-25'].includes(p)?p:'2025-03-26',capabilities:{tools:{}},serverInfo:{name:'dinohud-local',version:'0.4.0'},instructions:'Local-only access. No file, publishing, or server command tools. Writes require local opt-in.'});}
 if(msg.method==='ping')return result(id,{});
 if(msg.method==='tools/list')return result(id,{tools:write?tools:tools.slice(0,2)});
 if(msg.method!=='tools/call')return rpcError(id,-32601,'Unknown method');
 const name=msg.params?.name,a=msg.params?.arguments??{};
 if(!tools.some(t=>t.name===name)||(!write&&name==='studio_layout_selection'))return toolResult(id,'Tool not enabled',true);
 if(busy)return toolResult(id,'Studio is busy',true);
 busy=true;
 try{
 if(name==='studio_status'){if(!validArgs(a,[]))throw new Error('Invalid arguments');const st=await status();if(!st.live)throw new Error('Open DinoHUD Studio first');return toolResult(id,await live('studio.status',{}));}
 if(name==='studio_capture_preview'){if(!validArgs(a,['scale'])||(a.scale!==undefined&&(!Number.isInteger(a.scale)||a.scale<1||a.scale>3)))throw new Error('Scale must be 1–3');if(!(await status()).live)throw new Error('Open DinoHUD Studio first');const p=await live('studio.capture_preview',{scale:a.scale??1});const m=/^data:image\/png;base64,([A-Za-z0-9+/=]+)$/.exec(p?.dataUrl??'');if(!m||m[1].length>12000000)throw new Error('Invalid or oversized preview');return result(id,{content:[{type:'image',mimeType:'image/png',data:m[1]}],isError:false});}
 if(!validArgs(a,['op','element_ids','gap','grid'])||!OPS.includes(a.op)||!Array.isArray(a.element_ids)||!a.element_ids.length||a.element_ids.length>100||!a.element_ids.every(v=>typeof v==='string'&&/^[a-zA-Z0-9_-]{1,64}$/.test(v)||Number.isSafeInteger(v))||a.gap!==undefined&&(!Number.isInteger(a.gap)||a.gap<0||a.gap>100)||a.grid!==undefined&&(!Number.isInteger(a.grid)||a.grid<1||a.grid>64))throw new Error('Invalid layout arguments');
 if(!(await status()).live)throw new Error('Open DinoHUD Studio first');
 const st=await live('studio.status',{});const ids=new Set((st.selectedIds||[]).map(String));if(!a.element_ids.every(i=>ids.has(String(i))))throw new Error('Only the current selection may be arranged');
 return toolResult(id,await live('studio.layout',{op:a.op,element_ids:a.element_ids,gap:a.gap??8,grid:a.grid??4}));
 }catch(e){return toolResult(id,e.message||'Tool failed',true);}finally{busy=false;}
 }
 return async(req,res)=>{
 const send=(code,body)=>{res.writeHead(code,{'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(body===null?'':JSON.stringify(body));};
 try{
 if(req.headers.origin||!/^127\.0\.0\.1(?::\d+)?$/.test(req.headers.host||''))return send(403,{error:'Loopback only; browser origins denied'});
 if(req.url!=='/mcp')return send(404,{error:'Not found'});
 if(!same(req.headers.authorization||'','Bearer '+token))return send(401,{error:'Unauthorized'});
 if(req.method!=='POST')return send(405,{error:'POST only'});
 if(!/^application\/json(?:\s*;|$)/i.test(req.headers['content-type']||''))return send(415,{error:'JSON required'});
 let n=0,parts=[];for await(const b of req){n+=b.length;if(n>65536){send(413,{error:'Body too large'});return;}parts.push(b);}
 let msg;try{msg=JSON.parse(Buffer.concat(parts).toString('utf8'));}catch{return send(400,rpcError(null,-32700,'Parse error'));}
 const out=await dispatch(msg);send(out===null?202:200,out);
 }catch{if(!res.headersSent)send(500,{error:'Request failed'});else res.end();}
 };
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const token=process.env.DINOHUD_MCP_TOKEN||randomBytes(32).toString('hex');const port=Number(process.env.DINOHUD_MCP_PORT||18765);if(!Number.isInteger(port)||port<1024||port>65535)throw new Error('Invalid port');
 const write=process.argv.includes('--write');const server=http.createServer(makeHandler({token,write}));server.requestTimeout=30000;server.headersTimeout=10000;server.listen(port,'127.0.0.1',()=>{console.log('DinoHUD MCP: http://127.0.0.1:'+port+'/mcp');console.log('Bearer token (keep private): '+token);console.log(write?'Selection layout enabled':'Read-only mode');});
}
