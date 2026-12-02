import {simulate,fields,presets,indicators,annual,initialState,configOf,startYear,maxYear} from '../js/future.js';
const assert=(ok,label)=>{if(!ok)throw Error(label);};
const near=(a,b)=>Math.abs(a-b)<=1e-7*Math.max(1,Math.abs(a),Math.abs(b));
export function testFuture(){
 const base=simulate({},2100),first=base.rows[0];assert(base.rows.length===76&&first.year===2025&&base.rows.at(-1).year===2100,'annual timeline');assert(near(first.output,100)&&near(first.population,100),'reference baseline');
 assert(JSON.stringify(base)===JSON.stringify(simulate({},2100)),'determinism');
 for(const [id,,,p] of presets){
   const r=simulate(p,maxYear),c=r.config;assert(r.rows.length===301,'horizon '+id);
   for(let i=0;i<r.rows.length;i++){const a=r.rows[i],b=r.rows[i+1];assert(indicators.every(([k])=>Number.isFinite(a[k])&&a[k]>=0),'finite nonnegative '+id);assert(a.converged,'industry convergence '+id);
     assert(a.fossilUse<=a.fossilStock+1e-7&&a.virginUse<=a.mineralStock+1e-7&&a.recycled<=a.scrap+1e-7,'stock limits '+id);
     assert(near(a.energy,a.fossilUse+a.renewableUse+a.nuclearUse),'energy balance '+id);
     assert(near(a.output,a.investment+a.rd+a.consumption),'output budget '+id);
     assert(a.foodRatio<=100&&a.industry<=100&&a.elderShare<=100,'percent bounds '+id);
     assert(Object.values(a.caps).every(v=>a.output<=v+1e-7*Math.max(1,v)),'output constraints '+id);
     if(b){assert(near(b.population,a.population+a.births-a.deaths),'population balance '+id);assert(near(b.fossilStock,a.fossilStock-a.fossilUse)&&near(b.mineralStock,a.mineralStock-a.virginUse),'reserve balance '+id);assert(near(b.scrap,a.scrap-a.recycled+(a.recycled+a.virginUse)*c.recycling/100),'recycling balance '+id);assert(near(b.pressure,a.pressure*(1-c.sink/100)+a.emissions),'pressure balance '+id);}
   }
 }
 const zero=simulate({population:0},2030);assert(zero.rows.every(r=>r.population===0&&r.output===0),'zero population');
 assert(simulate({fossilStock:0,fossil:65,renewable:0,nuclear:0},2030).rows.every(r=>r.energy===0&&r.fossilUse===0),'energy exhaustion');
 const depleted=simulate({mineralStock:0,recycling:0},2030);assert(depleted.rows.every(r=>r.output===0&&r.virginUse===0),'mineral exhaustion');
 const recycle=simulate({mineralStock:0,recycling:80,supplyLink:0},2026);assert(recycle.rows[0].output>0&&recycle.rows[0].virginUse===0&&recycle.rows[1].scrap<recycle.rows[0].scrap,'recycling from stock');
 assert(simulate({farm:0},2026).rows[1].population<first.population,'food stress');
 assert(simulate({birth:0},2100).rows.at(-1).population<base.rows.at(-1).population,'birth response');
 assert(simulate({supplyLink:1,fossilStock:0},2025).rows[0].industry<100&&simulate({supplyLink:0,fossilStock:0},2025).rows[0].industry===100,'T05 coupling');
 assert(configOf({children:70,elderly:70}).elderly===30,'age share clamp');assert(simulate({},9999).endYear===maxYear&&simulate({},1900).endYear===startYear,'year clamp');
 return {presets:presets.length,years:301,baseline2100:base.rows.at(-1).output,basePopulation2100:base.rows.at(-1).population};
}
console.log('T06 checks passed',testFuture());
