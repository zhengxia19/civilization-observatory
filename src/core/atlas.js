import { countries } from '../../data/world.js'
import { countryZh,countryEn,countryAliases } from '../../data/world-names.js'
import { allHistory,historyPopulation,historyRefs,historyMin,historyMax,yearIndex,indexYear } from '../../data/history-atlas.js'
export { allHistory,historyPopulation,historyRefs,historyMin,historyMax,yearIndex,indexYear }
export const regionInfo={
 Africa:['非洲','Africa','#97816a'],Asia:['亚洲','Asia','#638e83'],Europe:['欧洲','Europe','#748dac'],
 'North America':['北美洲','North America','#698ca1'],'South America':['南美洲','South America','#789372'],
 Oceania:['大洋洲','Oceania','#9989ad'],'Seven seas (open ocean)':['其他海域','Other seas','#8796a2']
}
export const kinds={civ:['文明与遗址','Civilizations & sites','#ad721b'],event:['历史事件','Historical events','#a24a39'],tech:['技术与传播','Technology & diffusion','#007c6e'],trade:['贸易网络','Trade networks','#3b68ad']}
export const presets=[
 [-60000,2024,'全部历史','Full history'],[-10000,2024,'农业至现代','Farming to modern'],
 [-60000,-10001,'史前','Prehistory'],[-10000,-2001,'早期文明','Early civilizations'],
 [-2000,499,'古代','Antiquity'],[500,1599,'区域交流','Regional exchange'],[1600,2024,'近现代','Modern era']
]
export const project=([lon,lat])=>[500+lon*2.55,250-lat*2.55]
export function ringArea(ring){return Math.abs(ring.reduce((sum,p,i)=>{const q=ring[(i+1)%ring.length];return sum+p[0]*q[1]-q[0]*p[1]},0))/2}
function bounds(ring){return {x:Math.min(...ring.map(p=>p[0])),y:Math.min(...ring.map(p=>p[1])),right:Math.max(...ring.map(p=>p[0])),bottom:Math.max(...ring.map(p=>p[1]))}}
function inside(p,r){let hit=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const [x,y]=r[i],[u,v]=r[j];if((y>p[1])!==(v>p[1])&&p[0]<(u-x)*(p[1]-y)/(v-y)+x)hit=!hit}return hit}
function anchor(r,b){const p=[(b.x+b.right)/2,(b.y+b.bottom)/2];if(inside(p,r))return p;for(let j=1;j<16;j++)for(let i=1;i<16;i++){const q=[b.x+(b.right-b.x)*i/16,b.y+(b.bottom-b.y)*j/16];if(inside(q,r))return q}return r[0]}
export function linePath(points,closed=false){return points.map(([x,y],i)=>(i?'L':'M')+x.toFixed(3)+','+y.toFixed(3)).join(' ')+(closed?' Z':'')}
export const places=countries.map(c=>{
 const rings=c.rings.map(r=>r.map(project)),main=rings.reduce((a,b)=>ringArea(a)>=ringArea(b)?a:b),box=bounds(main)
 return {id:c.name,title:[countryZh[c.name]??c.name,countryEn[c.name]??c.name],iso:c.iso,region:c.region,
  aliases:countryAliases[c.name]??'',ringCount:rings.length,path:rings.map(r=>linePath(r,true)).join(' '),box,anchor:anchor(main,box),area:ringArea(main)}
})
export const placeById=new Map(places.map(p=>[p.id,p]))
export const historyById=new Map(allHistory.map(r=>[r.id,r]))
export const landPath=places.map(p=>p.path).join(' ')
export function routePath(points){let chunks=[],chunk=[];for(const p of points){if(chunk.length&&Math.abs(chunk.at(-1)[0]-p[0])>180){chunks.push(chunk);chunk=[]}chunk.push(p)}if(chunk.length)chunks.push(chunk);return chunks.map(c=>linePath(c.map(project))).join(' ')}
export function validRange(from,to){return Number.isInteger(from)&&Number.isInteger(to)&&from!==0&&to!==0&&from>=historyMin&&to<=historyMax&&from<to}
export function clampYear(year,from,to){return indexYear(Math.max(yearIndex(from),Math.min(yearIndex(to),Math.round(yearIndex(year||1)))))}
export function visibleHistory(from,year,layer='all'){return allHistory.filter(r=>(layer==='all'||layer===r.kind)&&(r.start===r.end?r.start>=from&&r.start<=year:r.start<=year&&r.end>=year))}
export function populationInRange(from,year){return historyPopulation.filter(p=>p.year>=from&&p.year<=year)}
export function latestPopulation(year){return historyPopulation.filter(p=>p.year<=year).at(-1)}
export const norm=v=>String(v??'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().trim()
export function findPlaces(q){const n=norm(q);return places.filter(p=>norm([p.id,...p.title,p.aliases,p.iso==='-99'?'':p.iso,p.region,...(regionInfo[p.region]??[])].join(' ')).includes(n))}
export function findHistory(q){const n=norm(q);return allHistory.filter(r=>norm([r.id,...r.name,...r.place,...r.description].join(' ')).includes(n))}
