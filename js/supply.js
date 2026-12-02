// Illustrative normalized capacities, not measured input-output coefficients.
const g=(kind,weight,primary,alternatives=[])=>({kind,weight,primary,alternatives});
export const categories=[['基础资源','Primary resources'],['能源与材料','Energy & materials'],['工业制造','Manufacturing'],['民生与基础设施','Infrastructure'],['终端系统','End-use systems']];
export const kinds={material:['原材料','Material'],energy:['能源','Energy'],equipment:['设备','Equipment'],transport:['运输','Transport'],technology:['技术服务','Technical services'],utility:['基础服务','Utility']};
const rows=[
['oil','石油','Crude oil',0,[g('equipment',.35,'machinery'),g('energy',.25,'power')]],
['gas','天然气','Natural gas',0,[g('equipment',.35,'machinery'),g('energy',.25,'power')]],
['coal','煤炭','Coal',0,[g('equipment',.4,'machinery'),g('transport',.35,'transport')]],
['ore','铁矿石','Iron ore',0,[g('equipment',.45,'machinery'),g('transport',.4,'transport')]],
['minerals','其他矿物','Other minerals',0,[g('equipment',.45,'machinery'),g('transport',.4,'transport')]],
['water','淡水','Fresh water',0,[]],
['biomass','生物质','Biomass',0,[g('utility',.3,'water'),g('equipment',.25,'machinery')]],
['renewables','可再生能源潜力','Renewable potential',0,[]],
['refining','炼油','Oil refining',1,[g('material',1,'oil'),g('energy',.45,'power')]],
['power','电力','Electricity',1,[g('energy',1,'coal',[['gas',.8],['renewables',.7],['biomass',.25]]),g('equipment',.35,'machinery')]],
['steel','钢铁','Steel',1,[g('material',1,'ore'),g('energy',.85,'coal',[['power',.6],['gas',.5]]),g('transport',.3,'transport')]],
['chemicals','化工','Chemicals',1,[g('material',.9,'refining',[['gas',.7],['biomass',.25]]),g('energy',.65,'power'),g('material',.35,'minerals')]],
['cement','水泥','Cement',1,[g('material',1,'minerals'),g('energy',.8,'coal',[['gas',.6],['power',.4]])]],
['fertilizer','化肥','Fertilizer',2,[g('material',.85,'gas',[['chemicals',.45],['biomass',.2]]),g('energy',.5,'power'),g('material',.4,'minerals')]],
['machinery','机械设备','Machinery',2,[g('material',.95,'steel'),g('energy',.7,'power'),g('technology',.35,'electronics')]],
['semiconductor','半导体','Semiconductors',2,[g('material',.8,'minerals'),g('energy',1,'power'),g('equipment',.8,'machinery'),g('utility',.8,'water'),g('material',.5,'chemicals')]],
['electronics','电子设备','Electronics',2,[g('material',1,'semiconductor'),g('material',.45,'chemicals'),g('energy',.65,'power')]],
['transport','交通物流','Transport & logistics',3,[g('energy',1,'refining',[['power',.45],['gas',.25]]),g('equipment',.45,'machinery')]],
['agriculture','农业','Agriculture',3,[g('utility',.9,'water'),g('equipment',.45,'machinery'),g('material',.5,'fertilizer',[['biomass',.5]]),g('energy',.45,'refining',[['power',.5]])]],
['food','食品加工','Food processing',3,[g('material',1,'agriculture'),g('energy',.65,'power'),g('transport',.55,'transport')]],
['construction','建筑工程','Construction',3,[g('material',.8,'cement'),g('material',.7,'steel'),g('equipment',.45,'machinery'),g('transport',.6,'transport')]],
['communications','通信网络','Communications',4,[g('energy',1,'power'),g('equipment',.65,'electronics')]],
['health','医疗服务','Healthcare',4,[g('energy',.9,'power'),g('material',.6,'chemicals'),g('equipment',.55,'electronics'),g('transport',.6,'transport')]],
['services','社会服务','Social services',4,[g('utility',.8,'food'),g('utility',.65,'communications'),g('transport',.6,'transport'),g('utility',.4,'construction')]]
];
export const nodes=rows.map(([id,zh,en,category,groups])=>({id,zh,en,category,groups}));
export const byId=Object.fromEntries(nodes.map(n=>[n.id,n]));
export const edges=nodes.flatMap(n=>n.groups.flatMap((group,index)=>[{from:group.primary,to:n.id,index,kind:group.kind,weight:group.weight,alternative:false,cap:1},...group.alternatives.map(([from,cap])=>({from,to:n.id,index,kind:group.kind,weight:group.weight,alternative:true,cap}))]));
const unit=(v,fallback=1)=>Number.isFinite(Number(v))?Math.max(0,Math.min(1,Number(v))):fallback;
export function groupCapacity(group,values,substitution=1){return Math.max(values[group.primary],...group.alternatives.map(([id,cap])=>values[id]*cap*substitution));}
export function solve(shocks={},substitution=1){
  substitution=unit(substitution);const caps=Object.fromEntries(nodes.map(n=>[n.id,unit(shocks[n.id]??1)]));
  let values={...caps},iterations=0,converged=false;
  // Synchronous monotone iteration from caps finds greatest fixed point, including cycles.
  for(;iterations<1000;){const next={};let delta=0;
    for(const n of nodes){next[n.id]=Math.min(caps[n.id],...n.groups.map(g=>1-g.weight*(1-groupCapacity(g,values,substitution))));delta=Math.max(delta,Math.abs(next[n.id]-values[n.id]));}
    values=next;iterations++;if(delta<1e-9){converged=true;break;}
  }
  const constraints=Object.fromEntries(nodes.map(n=>[n.id,n.groups.map((g,index)=>({index,value:1-g.weight*(1-groupCapacity(g,values,substitution))}))]));
  return {values,caps,constraints,iterations,converged,affected:nodes.filter(n=>values[n.id]<1-1e-6).length,mean:nodes.reduce((sum,n)=>sum+values[n.id],0)/nodes.length};
}
export function pathsFrom(id,direction='down',includeAlternatives=true){
  const paths={};if(!byId[id])return paths;paths[id]=[id];const queue=[id];
  while(queue.length){const k=queue.shift();for(const e of edges){if(e.alternative&&!includeAlternatives)continue;const other=direction==='up'?(e.to===k?e.from:null):(e.from===k?e.to:null);if(other&&!Object.hasOwn(paths,other)){paths[other]=direction==='up'?[other,...paths[k]]:[...paths[k],other];queue.push(other);}}}
  delete paths[id];return paths;
}
export function bottlenecks(result,id){const v=result.values[id];return {external:result.caps[id]<1-1e-6&&Math.abs(result.caps[id]-v)<1e-6,groups:result.constraints[id].filter(c=>c.value<1-1e-6&&Math.abs(c.value-v)<1e-6).map(c=>c.index)};}
