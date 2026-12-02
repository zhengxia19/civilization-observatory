import {solve as solveSupply} from './supply.js';
// T06 annual illustrative world model. All quantities are normalized, not observations.
// One unit of each flow is 1% of its independently chosen base-year reference.
export const startYear=2025,maxYear=2325;
export const fields=[
 ['population','初始人口指数','Initial population index',100,0,300,1,'initial'],
 ['children','初始儿童比例 %','Initial child share %',25,0,70,1,'initial'],
 ['elderly','初始老年比例 %','Initial elder share %',15,0,70,1,'initial'],
 ['capital','初始资本指数','Initial capital index',100,0,500,1,'initial'],
 ['fossilStock','化石能源储量（基准年流量 × 100）','Fossil stock (base-flow years × 100)',6500,0,30000,100,'initial'],
 ['mineralStock','原生矿物储量（基准年流量 × 100）','Virgin mineral stock (base-flow years × 100)',7000,0,30000,100,'initial'],
 ['fossil','初始化石能源年产能','Initial fossil annual capacity',65,0,300,1,'initial'],
 ['renewable','初始可再生能源年产能','Initial renewable annual capacity',25,0,300,1,'initial'],
 ['nuclear','初始核能年产能','Initial nuclear annual capacity',10,0,300,1,'initial'],
 ['mine','初始矿物年开采能力','Initial annual mining capacity',80,0,300,1,'initial'],
 ['farm','初始粮食年产能','Initial annual food capacity',110,0,500,1,'initial'],
 ['birth','每千成人年出生数','Annual births per 1,000 adults',25,0,70,1,'people'],
 ['childDeath','儿童年死亡率 ‰','Annual child mortality ‰',2,0,100,1,'people'],
 ['adultDeath','成人年死亡率 ‰','Annual adult mortality ‰',5,0,100,1,'people'],
 ['elderDeath','老年年死亡率 ‰','Annual elder mortality ‰',45,0,200,1,'people'],
 ['participation','成人劳动参与率 %','Adult participation %',75,0,100,1,'people'],
 ['automation','自动化额外年效率增长 %','Annual automation efficiency gain %',1,0,5,.1,'technology'],
 ['research','研发投入占产出 %','R&D share of output %',3,0,15,.5,'technology'],
 ['innovation','研发转化系数','R&D conversion coefficient',.5,0,1,.05,'technology'],
 ['energyEfficiency','能源强度年降幅 %','Annual energy-intensity improvement %',1.2,0,5,.1,'technology'],
 ['materialEfficiency','材料强度年降幅 %','Annual material-intensity improvement %',.8,0,5,.1,'technology'],
 ['recycling','材料使用后可回收比例 %','Post-use material recovery %',20,0,90,1,'technology'],
 ['investment','资本及设施投资占比 %','Capital & infrastructure investment %',22,0,60,1,'investment'],
 ['cleanShare','投资中清洁能源份额 %','Clean-energy share of investment %',35,0,100,1,'investment'],
 ['nuclearShare','清洁能源投资中核能份额 %','Nuclear share of clean investment %',30,0,100,1,'investment'],
 ['farmShare','剩余投资中农业份额 %','Farm share of remaining investment %',20,0,100,1,'investment'],
 ['depreciation','设施年折旧率 %','Annual infrastructure depreciation %',3,0,15,.5,'investment'],
 ['cleanYield','清洁能源投资转化系数','Clean-energy investment yield',.9,0,3,.1,'investment'],
 ['fossilDecline','化石开采能力年退化率 %','Annual fossil capacity decline %',1.5,0,20,.5,'investment'],
 ['emissionFactor','化石能源排放系数','Fossil emissions coefficient',1,0,3,.1,'environment'],
 ['sink','环境压力年消散率 %','Annual pressure decay %',2,0,20,.5,'environment'],
 ['damage','环境压力产能损失系数','Environmental damage coefficient',.08,0,1,.01,'environment'],
 ['supplyLink','启用 T05 产业约束（0/1）','Enable T05 constraints (0/1)',1,0,1,1,'environment'],
 ['substitution','产业替代可用度 %','Industrial substitution availability %',100,0,100,1,'environment']
];
export const defaults=Object.fromEntries(fields.map(([k,,,v])=>[k,v]));
export const presets=[
 ['base','基准','Baseline',{}],
 ['decline','人口下降','Population decline',{birth:12,elderly:25}],
 ['energy','能源革命','Energy revolution',{cleanShare:65,cleanYield:2.2,energyEfficiency:3}],
 ['depletion','资源枯竭','Resource depletion',{fossilStock:1200,mineralStock:1400,recycling:10}],
 ['automation','AI 与自动化','AI & automation',{automation:3.5,research:6,innovation:.8}],
 ['stagnation','技术停滞','Technology stagnation',{automation:0,research:1,innovation:0,energyEfficiency:0,materialEfficiency:0}],
 ['crisis','文明衰退','Civilizational decline',{birth:12,fossilStock:1400,mineralStock:1800,investment:8,damage:.25,automation:0,cleanShare:10}],
 ['breakthrough','技术突破','Technology breakthrough',{research:8,innovation:1,cleanShare:65,nuclearShare:70,cleanYield:2.5,materialEfficiency:3,recycling:75}]
];
export const indicators=[
 ['output','产出指数','Output index'],['population','人口指数','Population index'],['labor','有效劳动指数','Effective labor index'],['elderShare','老年人口 %','Elder share %'],['capital','资本指数','Capital index'],['technology','技术效率指数','Technology efficiency index'],['energy','能源使用量','Energy use'],['fossilUse','化石能源使用量','Fossil use'],['renewableUse','可再生能源使用量','Renewable use'],['nuclearUse','核能使用量','Nuclear use'],['fossilStock','化石储量','Fossil stock'],['mineralStock','矿物储量','Mineral stock'],['virginUse','原生矿物开采','Virgin extraction'],['scrap','可回收材料库存','Recoverable material stock'],['foodRatio','粮食满足率 %','Food adequacy %'],['emissions','年度排放指数','Annual emissions index'],['pressure','环境压力指数','Environmental pressure'],['industry','产业约束 %','Industry capacity %'],['perCapita','人均产出指数','Output per capita index']
];
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),positive=x=>Math.max(0,x);
const ratio=(a,b)=>b>0?clamp(a/b,0,1):1;
export function configOf(input={}){
 const c={};for(const [k,,,v,min,max] of fields){const n=Number(input[k]??v);c[k]=Number.isFinite(n)?clamp(n,min,max):v;}
 c.elderly=Math.min(c.elderly,100-c.children);c.supplyLink=c.supplyLink>=.5?1:0;
 // Ensure R&D and investment never spend more than 100% of output.
 c.investment=Math.min(c.investment,100-c.research);return c;
}
export function initialState(c){
 return {year:startYear,child:c.population*c.children/100,adult:c.population*(100-c.children-c.elderly)/100,elder:c.population*c.elderly/100,capital:c.capital,tech:1,energyIntensity:1,materialIntensity:1,fossilStock:c.fossilStock,mineralStock:c.mineralStock,fossil:c.fossil,renewable:c.renewable,nuclear:c.nuclear,mine:c.mine,farm:c.farm,scrap:c.recycling,pressure:0};
}
export function annual(s,c){
 const population=s.child+s.adult+s.elder,labor=s.adult*c.participation/100/45*100;
 const potential=population>0?100*Math.pow(labor/100,.65)*Math.pow(s.capital/100,.35)*s.tech:0;
 const fossilAvailable=Math.min(s.fossil,s.fossilStock),energyAvailable=fossilAvailable+s.renewable+s.nuclear,virginAvailable=Math.min(s.mine,s.mineralStock);
 const recycle=c.recycling/100,materialNeed=s.materialIntensity;
 // T05 is a structural bottleneck multiplier, not a second accounting of energy/material usage.
 const shocks={renewables:ratio(s.renewable,25),oil:ratio(fossilAvailable,65),gas:ratio(fossilAvailable,65),coal:ratio(fossilAvailable,65),power:ratio(energyAvailable,100),ore:ratio(virginAvailable,80),minerals:ratio(virginAvailable,80)};
 const industrial=c.supplyLink?solveSupply(shocks,c.substitution/100):null;
 const industry=industrial?Math.min(industrial.values.machinery,industrial.values.transport,industrial.values.electronics):1;
 const industryFood=industrial?industrial.values.agriculture:1;
 const environmental=1/(1+c.damage*s.pressure/100);
 const caps={laborCapital:potential,energy:energyAvailable/s.energyIntensity,materials:(virginAvailable+s.scrap)/materialNeed,environment:potential*environmental,industry:potential*industry};
 const output=positive(Math.min(...Object.values(caps))),binding=Object.keys(caps).filter(k=>Math.abs(caps[k]-output)<1e-7*Math.max(1,output));
 const energy=output*s.energyIntensity,renewableUse=Math.min(s.renewable,energy),nuclearUse=Math.min(s.nuclear,positive(energy-renewableUse)),fossilUse=Math.min(fossilAvailable,positive(energy-renewableUse-nuclearUse));
 const recycled=Math.min(s.scrap,output*materialNeed),virginUse=Math.min(virginAvailable,positive(output*materialNeed-recycled));
 const food=Math.min(s.farm*Math.sqrt(s.tech)*environmental*industryFood,output*1.5);
 const foodAdequacy=population>0?ratio(food,population):1;
 const births=s.adult*c.birth/1000*foodAdequacy;
 const hunger=(1-foodAdequacy)*.12;
 const childDeaths=s.child*clamp(c.childDeath/1000+hunger,0,1),adultDeaths=s.adult*clamp(c.adultDeath/1000+hunger,0,1),elderDeaths=s.elder*clamp(c.elderDeath/1000+hunger,0,1);
 const mature=(s.child-childDeaths)/18,retire=(s.adult-adultDeaths)/47;
 const investment=output*c.investment/100,rd=output*c.research/100;
 const cleanInvestment=investment*c.cleanShare/100,remaining=investment-cleanInvestment,farmInvestment=remaining*c.farmShare/100,other=remaining-farmInvestment;
 const dep=c.depreciation/100;
 const innovation=clamp(c.innovation*rd/Math.max(1,population)+c.automation/100*ratio(output,population),0,.08);
 const emissions=fossilUse*c.emissionFactor;
 const row={year:s.year,output,population,labor,elderShare:population?100*s.elder/population:0,capital:s.capital,technology:s.tech*100,energy,fossilUse,renewableUse,nuclearUse,fossilStock:s.fossilStock,mineralStock:s.mineralStock,virginUse,recycled,scrap:s.scrap,food,foodRatio:foodAdequacy*100,emissions,pressure:s.pressure,industry:industry*100,perCapita:population?output/population*100:0,births,deaths:childDeaths+adultDeaths+elderDeaths,investment,rd,consumption:output-investment-rd,binding,converged:industrial?.converged??true,caps,fossilCapacity:s.fossil,renewableCapacity:s.renewable,nuclearCapacity:s.nuclear,miningCapacity:s.mine,farmCapacity:s.farm};
 const next={year:s.year+1,child:positive(s.child-childDeaths-mature+births),adult:positive(s.adult-adultDeaths+mature-retire),elder:positive(s.elder-elderDeaths+retire),capital:s.capital*(1-dep)+other*.6,tech:s.tech*(1+innovation),energyIntensity:Math.max(.03,s.energyIntensity*(1-c.energyEfficiency/100*ratio(output,population))),materialIntensity:Math.max(.03,s.materialIntensity*(1-c.materialEfficiency/100*ratio(output,population))),fossilStock:positive(s.fossilStock-fossilUse),mineralStock:positive(s.mineralStock-virginUse),scrap:positive(s.scrap-recycled)+(virginUse+recycled)*recycle,fossil:s.fossil*(1-c.fossilDecline/100)+other*.1,mine:s.mine*(1-dep)+other*.15,farm:s.farm*(1-dep)+farmInvestment*.8,renewable:s.renewable*(1-dep)+cleanInvestment*(1-c.nuclearShare/100)*c.cleanYield,nuclear:s.nuclear*(1-dep)+cleanInvestment*c.nuclearShare/100*c.cleanYield,pressure:s.pressure*(1-c.sink/100)+emissions};
 return {row,next};
}
export function simulate(input={},endYear=2100){
 const c=configOf(input),end=clamp(Math.round(Number(endYear)||2100),startYear,maxYear);let s=initialState(c);const rows=[];
 for(let year=startYear;year<=end;year++){const {row,next}=annual(s,c);rows.push(row);s=next;}
 return {config:c,rows,endYear:end};
}
