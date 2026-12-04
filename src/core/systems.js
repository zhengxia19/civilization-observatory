import {tech,techEdges,domains,techReferences} from '../../js/data.js'
import {nodes,edges,categories,kinds,solve,pathsFrom,bottlenecks,groupCapacity} from '../../js/supply.js'
import {labels} from './model-labels.js'
export {solve,pathsFrom,bottlenecks,groupCapacity,techReferences}
const translateKeys=Object.keys(labels).sort((a,b)=>b.length-a.length)
const en=text=>labels[text]??translateKeys.reduce((value,key)=>value.includes(key)?value.split(key).join(labels[key]):value,text)
const pair=text=>[text,en(text)]
export const techCategories=domains.map(d=>pair(d.name))
export const industryCategories=categories
export const inputKinds=kinds
export const technologies=tech.map(n=>({...n,title:pair(n.name),detail:pair(n.description),materials:pair(n.resources),category:n.domain}))
export const industries=nodes.map(n=>({...n,title:[n.zh,n.en]}))
export const techById=new Map(technologies.map(n=>[n.id,n]))
export const industryById=new Map(industries.map(n=>[n.id,n]))
export const technologyEdges=techEdges.map((e,i)=>({...e,id:'t'+i}))
export const industryEdges=edges.map((e,i)=>({...e,id:'i'+i}))
export const presets={oil:{oil:.5},power:{power:.5},chips:{semiconductor:0},multi:{oil:.5,gas:.5,coal:.5}}
export function technologyPaths(id,direction='up',includeSupport=false){
 const paths={};if(!techById.has(id))return paths
 paths[id]=[id];const queue=[id]
 while(queue.length){const current=queue.shift();for(const e of technologyEdges){
  if(e.kind==='support'&&!includeSupport)continue
  const next=direction==='up'?(e.to===current?e.from:null):(e.from===current?e.to:null)
  if(next&&!Object.hasOwn(paths,next)){paths[next]=direction==='up'?[next,...paths[current]]:[...paths[current],next];queue.push(next)}
 }}
 delete paths[id];return paths
}
export function technologyReady(id,completed){
 const n=techById.get(id);return !!n&&n.common.every(k=>completed.has(k))&&(!n.routes.length||n.routes.some(r=>r.every(k=>completed.has(k))))
}
export function graphLayout(nodes){
 const cols=[...new Set(nodes.map(n=>n.category))].sort((a,b)=>a-b),max=Math.max(1,...cols.map(c=>nodes.filter(n=>n.category===c).length))
 const width=Math.max(340,cols.length*235+50),height=Math.max(320,max*68+110)
 const positions={}
 for(let i=0;i<cols.length;i++){const list=nodes.filter(n=>n.category===cols[i]);list.forEach((n,j)=>{positions[n.id]={x:145+i*235,y:list.length===1?height/2:65+j*(height-130)/(list.length-1)}})}
 return {width,height,positions}
}
export function selectGraph(mode,selected,scope='all',category=-1,result){
 const source=mode==='technology'?technologies:industries,allEdges=mode==='technology'?technologyEdges:industryEdges
 let ids=new Set(source.map(n=>n.id))
 if(scope==='up'||scope==='down'){const paths=mode==='technology'?technologyPaths(selected,scope):pathsFrom(selected,scope);ids=new Set([selected,...Object.keys(paths)])}
 else if(scope==='direct')ids=new Set([selected,...allEdges.filter(e=>e.from===selected||e.to===selected).map(e=>e.from===selected?e.to:e.from)])
 else if(scope==='impact'&&result)ids=new Set([selected,...source.filter(n=>result.values[n.id]<1-1e-6).map(n=>n.id)])
 const nodes=source.filter(n=>ids.has(n.id)&&(category===-1||category===n.category||n.id===selected))
 ids=new Set(nodes.map(n=>n.id))
 return {nodes,edges:allEdges.filter(e=>ids.has(e.from)&&ids.has(e.to)&&(scope!=='direct'||e.from===selected||e.to===selected))}
}
