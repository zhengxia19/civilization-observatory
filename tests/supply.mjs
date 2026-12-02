import {nodes,byId,edges,solve,pathsFrom,bottlenecks,groupCapacity} from '../js/supply.js';
const assert=(ok,label)=>{if(!ok)throw Error(label);};
const close=(a,b)=>Math.abs(a-b)<1e-7;
export function testSupply(){
  assert(new Set(nodes.map(n=>n.id)).size===nodes.length,'unique IDs');
  assert(nodes.every(n=>n.groups.every(g=>byId[g.primary]&&g.weight>=0&&g.weight<=1&&g.alternatives.every(([id,c])=>byId[id]&&c>=0&&c<=1&&id!==g.primary))),'valid inputs');
  assert(edges.every(e=>byId[e.from]&&byId[e.to]),'edge endpoints');
  const baseline=solve();assert(baseline.converged&&baseline.affected===0&&close(baseline.mean,1),'baseline');
  const oil=solve({oil:.5});assert(oil.converged&&close(oil.values.oil,.5)&&oil.values.refining<=.5+1e-7&&oil.values.transport<1,'oil shock');
  const zero=solve({oil:0},0),alt=solve({oil:0},1);assert(zero.converged&&alt.converged&&zero.values.refining===0&&alt.values.transport>zero.values.transport,'substitution');
  const coal=solve({coal:0},0),coalAlt=solve({coal:0},1);assert(coal.converged&&coalAlt.converged&&coal.values.power===0&&coalAlt.values.power>0,'energy substitution');
  const multi=solve({oil:.5,coal:.5,gas:.5});assert(multi.converged&&nodes.every(n=>multi.values[n.id]<=oil.values[n.id]+1e-7),'multiple shocks');
  const chips=solve({semiconductor:0});assert(chips.converged&&chips.values.electronics===0&&chips.values.communications<1,'chips');
  const power=solve({power:.5});assert(power.converged&&power.values.power<=.5&&power.values.semiconductor<=.5+1e-7,'power');
  assert(nodes.every(n=>multi.values[n.id]>=0&&multi.values[n.id]<=multi.caps[n.id]+1e-7&&multi.constraints[n.id].every(c=>multi.values[n.id]<=c.value+1e-7)),'capacity bounds');
  assert(JSON.stringify(multi)===JSON.stringify(solve({oil:.5,coal:.5,gas:.5})),'determinism');
  assert(Object.hasOwn(pathsFrom('oil','down'),'transport')&&Object.hasOwn(pathsFrom('transport','up'),'oil')&&!Object.hasOwn(pathsFrom('oil','down'),'oil'),'paths');
  assert(Object.values(pathsFrom('oil','down')).every(p=>new Set(p).size===p.length),'cycle safety');
  assert(bottlenecks(zero,'oil').external&&bottlenecks(zero,'refining').groups.length>0,'bottlenecks');
  assert(close(groupCapacity({primary:'a',alternatives:[['b',.7],['c',.5]]},{a:.2,b:1,c:1},1),.7),'no additive substitutes');
  assert(close(solve({oil:5}).caps.oil,1)&&close(solve({oil:-3}).caps.oil,0),'clamp');
  assert(nodes.every(n=>solve({},0).values[n.id]===1),'no shock without alternatives');
  return {nodes:nodes.length,edges:edges.length,oilMean:oil.mean,oilAffected:oil.affected,multiMean:multi.mean,coalNoSub:coal.values.power,coalSub:coalAlt.values.power,transportNoSub:zero.values.transport,transportSub:alt.values.transport};
}
console.log('T05 checks passed',testSupply());
