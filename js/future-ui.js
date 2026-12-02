import {language} from './i18n.js';
import {startYear,maxYear,defaults,fields,presets,indicators,configOf,simulate} from './future.js';
const $=id=>document.getElementById(id), L=(zh,en)=>language==='zh'?zh:en;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=n=>Math.abs(n)>=100000?Number(n).toExponential(2):Number(n).toLocaleString(language==='zh'?'zh-CN':'en-US',{maximumFractionDigits:2});
const label=k=>{const a=indicators.find(x=>x[0]===k);return L(a[1],a[2]);};
const groups=[['initial','初始状态','Initial conditions'],['people','人口与劳动','Population & labor'],['technology','技术与回收','Technology & recycling'],['investment','投资与能源','Investment & energy'],['environment','环境与产业','Environment & industry']];
const capNames={laborCapital:['劳动、资本与技术','Labor, capital & technology'],energy:['能源','Energy'],materials:['材料','Materials'],environment:['环境压力','Environmental pressure'],industry:['产业链','Industrial dependencies']};
const colors=['#7692b0','#56d6bd','#e6b770','#b69bea','#ef9291'];
const state={config:{...defaults},preset:'base',end:2100,year:2100,key:'output',saved:[],next:1,open:new Set(['initial'])};
let baseline=simulate(defaults,state.end),current=simulate(state.config,state.end),refresh=()=>{},active=()=>false;
function recalc(){state.config=configOf(state.config);baseline=simulate(defaults,state.end);current=simulate(state.config,state.end);for(const item of state.saved)item.result=simulate(item.config,state.end);}
const series=()=>[{name:L('基准','Baseline'),result:baseline,color:colors[0]},{name:L('当前','Active'),result:current,color:colors[1]},...state.saved.map((s,i)=>({name:L('情景 ','Scenario ')+s.id,result:s.result,color:colors[i+2]}))];
const option=(v,t,cur)=>'<option value="'+v+'"'+(v===cur?' selected':'')+'>'+esc(t)+'</option>';
const section=(title,body)=>'<div class="detail-section"><h3>'+esc(title)+'</h3>'+body+'</div>';
const kv=(k,v)=>'<div class="key-value"><span>'+esc(k)+'</span><b>'+esc(v)+'</b></div>';
const metric=(k,v,n)=>'<div class="metric"><div class="metric-label">'+esc(k)+'</div><div class="metric-value">'+esc(v)+'</div><small>'+esc(n)+'</small></div>';
function rerun(){recalc();refresh();}
export function setupFuture(redraw,isActive){refresh=redraw;active=isActive;
 document.addEventListener('toggle',e=>{if(!active()||!e.target.isConnected||!e.target.dataset?.futureGroup)return;const k=e.target.dataset.futureGroup;if(e.target.open)state.open.add(k);else state.open.delete(k);},true);
 document.addEventListener('change',e=>{if(!active())return;const t=e.target;
  if(t.id==='futurePreset'){const p=presets.find(x=>x[0]===t.value);if(p){state.preset=p[0];state.config={...defaults,...p[3]};rerun();}}
  else if(t.id==='futureEnd'){const wasEnd=state.year===state.end;state.end=Math.max(startYear+1,Math.min(maxYear,Math.round(Number(t.value)||2100)));state.year=wasEnd?state.end:Math.min(state.year,state.end);rerun();}
  else if(t.id==='futureYear'){state.year=Math.max(startYear,Math.min(state.end,Math.round(Number(t.value)||startYear)));refresh();}
  else if(t.id==='futureIndicator'&&indicators.some(x=>x[0]===t.value)){state.key=t.value;refresh();}
  else if(t.dataset.futureField&&fields.some(x=>x[0]===t.dataset.futureField)){const n=t.value.trim()===''?state.config[t.dataset.futureField]:Number(t.value);state.config[t.dataset.futureField]=n;state.preset='custom';rerun();}
 });
 document.addEventListener('input',e=>{if(!active())return;const t=e.target;if(t.id==='futureYear'){const out=$('futureYearValue');if(out)out.textContent=t.value;}});
 document.addEventListener('click',e=>{if(!active())return;const b=e.target.closest('[data-future-action]');if(!b)return;
  const a=b.dataset.futureAction,id=Number(b.dataset.id);
  if(a==='save'&&state.saved.length<3){state.saved.push({id:state.next++,config:{...state.config},result:current});refresh();}
  else if(a==='restore'){const s=state.saved.find(x=>x.id===id);if(s){state.config={...s.config};state.preset='custom';rerun();}}
  else if(a==='delete'){state.saved=state.saved.filter(x=>x.id!==id);refresh();}
  else if(a==='reset'){state.config={...defaults};state.preset='base';rerun();}
  else if(a==='end'){state.year=state.end;refresh();}
 });
}
export function renderFuture(){
 const r=current.rows[state.year-startYear],b=baseline.rows[state.year-startYear],list=series(),end=current.rows.at(-1);
 $('metrics').innerHTML=metric(L('观察年份','Observation year'),r.year,L('年度时间步','Annual steps'))+metric(L('产出指数','Output index'),num(r.output),L('基准年参考值 100','Reference index 100'))+metric(L('人口指数','Population index'),num(r.population),L('当前情景','Active scenario'))+metric(L('粮食满足率','Food adequacy'),num(r.foodRatio)+'%',L('年度需求满足程度','Annual needs met'));
 $('moduleControls').innerHTML='<select id="futureIndicator" aria-label="'+L('观察指标','Indicator')+'">'+indicators.map(([k,zh,en])=>option(k,L(zh,en),state.key)).join('')+'</select><button data-future-action="end">'+L('终点','End year')+'</button>';
 $('legend').innerHTML=list.map(s=>'<span><i style="background:'+s.color+'"></i>'+esc(s.name)+'</span>').join('');
 $('bottomControls').innerHTML='<label for="futureYear">'+L('观察年份','Observation year')+'</label><input id="futureYear" type="range" min="'+startYear+'" max="'+state.end+'" step="1" value="'+state.year+'" aria-label="'+L('观察年份','Observation year')+'"><output id="futureYearValue">'+state.year+'</output>';
 const saved=state.saved.map(s=>'<div class="supply-shock"><button data-future-action="restore" data-id="'+s.id+'">'+L('恢复情景 ','Restore scenario ')+s.id+'</button><button data-future-action="delete" data-id="'+s.id+'" aria-label="'+L('删除情景 ','Delete scenario ')+s.id+'">×</button></div>').join('');
 const controls=groups.map(([id,zh,en])=>'<details class="future-group" data-future-group="'+id+'"'+(state.open.has(id)?' open':'')+'><summary>'+L(zh,en)+'</summary>'+fields.filter(f=>f[7]===id).map(([k,zh,en,v,min,max,step])=>'<label class="future-field"><span>'+L(zh,en)+'</span><input type="number" data-future-field="'+k+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+state.config[k]+'"></label>').join('')+'</details>').join('');
 const table='<div class="future-table-wrap"><table class="future-table"><thead><tr><th>'+L('情景','Scenario')+'</th><th>'+state.year+'</th><th>'+state.end+'</th></tr></thead><tbody>'+list.map(s=>'<tr><td>'+esc(s.name)+'</td><td>'+num(s.result.rows[state.year-startYear][state.key])+'</td><td>'+num(s.result.rows.at(-1)[state.key])+'</td></tr>').join('')+'</tbody></table></div>';
 const panel=$('inspector'),scroll=panel.scrollTop;
 panel.innerHTML='<div class="inspector-label">'+L('长期年度模型','LONG-TERM ANNUAL MODEL')+'</div><h2>'+L('文明发展情景','Civilization scenarios')+'</h2><p class="note">'+L('所有初始量与系数均为假设，非全球实测预测。修改参数后按年重新计算。','All initial quantities and coefficients are assumptions, not measured global forecasts. Changes rerun the annual model.')+'</p>'+
 '<label class="future-field"><span>'+L('预设情景','Preset')+'</span><select id="futurePreset">'+option('custom',L('自定义','Custom'),state.preset)+presets.map(([id,zh,en])=>option(id,L(zh,en),state.preset)).join('')+'</select></label>'+
 '<label class="future-field"><span>'+L('模拟终点','End year')+'</span><input type="number" id="futureEnd" min="'+(startYear+1)+'" max="'+maxYear+'" value="'+state.end+'"></label>'+
 '<div class="supply-actions"><button data-future-action="reset">'+L('恢复基准参数','Reset parameters')+'</button><button data-future-action="save"'+(state.saved.length>=3?' disabled':'')+'>'+L('保存当前情景','Save scenario')+'</button></div>'+saved+
 section(L('参数设置（更改后自动计算）','Parameters (recalculate on change)'),controls)+
 section(L('所选指标对比：','Selected indicator: ')+label(state.key),table+'<p class="note">'+L('基准、当前及最多三个保存情景；所有情景使用相同年份。','Baseline, active and up to three saved scenarios; all share the same years.')+'</p>')+
 section(L('观察年状态','Observation-year state'),indicators.map(([k,zh,en])=>kv(L(zh,en),num(r[k]))).join('')+kv(L('相对基准产出差','Output vs baseline'),b.output>0?num((r.output/b.output-1)*100)+'%':L('基准为零','Zero baseline'))+kv(L('当年人口出生 / 死亡','Annual births / deaths'),num(r.births)+' / '+num(r.deaths))+kv(L('投资 / 研发 / 消费','Investment / R&D / consumption'),[r.investment,r.rd,r.consumption].map(num).join(' / ')))+
 section(L('生产瓶颈','Production constraints'),Object.entries(r.caps).map(([k,v])=>kv(L(...capNames[k]),num(v))).join('')+'<p class="notice">'+L('约束项：','Binding: ')+esc(r.binding.map(k=>L(...capNames[k])).join(' / '))+'</p>'+(!r.converged?'<p class="notice">'+L('产业求解未收敛：暂定结果','Industry solver not converged: provisional')+'</p>':''))+
 section(L('计算规则与边界','Rules & limits'),'<p>Y = min(Y₀, E/Iₑ, (M+R)/Iₘ, Y₀/(1+dP/100), Y₀×B)</p><p>Y₀ = 100 × (L/100)^0.65 × (K/100)^0.35 × T</p><p class="note">'+L('L 为有效劳动指数，K 为资本指数，T 为技术倍数。E 为可用能源，M 为原生矿物年供给，R 为年初可回收存量，I 为单位产出强度，P 为环境压力，B 为 T05 关键产业产能下限。清洁能源优先供给；开采和使用扣减库存，材料使用后按回收率进入下一年可回收存量。出生与死亡受粮食满足率影响，人口年龄组按固定平均停留期转换。投资和研发来自本年产出，设施次年生效。环境压力按年消散并加当年化石能源排放。','L = effective labor index; K = capital index; T = technology multiplier; E = available energy; M = annual virgin mineral supply; R = opening recoverable stock; I = intensity; P = pressure; B = minimum key T05 sector capacity. Clean energy is dispatched first. Extraction/use debits stocks; recovered materials enter next-year stock. Food adequacy affects births/deaths; age groups transition by fixed average durations. Investment and R&D use current output; infrastructure changes take effect next year. Pressure decays and receives annual fossil emissions.')+'</p><p class="note">'+L('指数参考量相互独立，2025 是假设起点，不是历史实测。库存为观察年年初值，流量为当年值；初始储量 6500 相当于基准总能源年流量的 65 倍。回收库存初始值由回收率假定。核燃料、土地、水、价格、具体工程建设周期与真实气候均未独立建模；T05 将化石能源和矿物聚合映射至产业供给，不代表实际部门结构。','Independent reference units; 2025 is an assumed start, not measured history. Stocks are opening-year values; flows occur during that year. Stock 6500 equals 65 base total-energy annual flows. Initial recoverable stock is assumed from the recovery rate. Nuclear fuel, land, water, prices, engineering lead times and physical climate are not separately modeled. T05 maps aggregated fossil and mineral availability to sectors, not actual sector structure.')+'</p>');
 panel.scrollTop=scroll;
}
export function drawFuture(ctx,W,H){
 const data=series(),key=state.key;
 const l=W<420?48:65,r=Math.max(l+20,W-22),t=75,b=Math.max(t+30,H-57),span=state.end-startYear;
 const top=Math.max(1,...data.flatMap(s=>s.result.rows.map(r=>r[key])))*1.05;
 const x=y=>l+(y-startYear)/span*(r-l),y=v=>b-v/top*(b-t);
 const tx=(v,x,y,color='#9eb3c3',align='left',size=11,max=1000)=>{ctx.fillStyle=color;ctx.font=size+'px system-ui';ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillText(String(v),x,y,max);};
 const line=(x1,y1,x2,y2,color)=>{ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.strokeStyle=color;ctx.lineWidth=1;ctx.stroke();};
 for(let j=0;j<=5;j++){const v=top*j/5;line(l,y(v),r,y(v),'#34495b');tx(num(v),l-5,y(v),'#8198ab','right',10,l-8);}
 for(let j=0;j<=4;j++){const year=Math.round(startYear+span*j/4);line(x(year),t,x(year),b,'#263e4f');tx(year,x(year),b+16,'#8198ab','center',10);}
 tx(label(key),l,t-20,'#a9bac8','left',13,r-l);
 for(const s of data){ctx.beginPath();s.result.rows.forEach((row,i)=>i?ctx.lineTo(x(row.year),y(row[key])):ctx.moveTo(x(row.year),y(row[key])));ctx.strokeStyle=s.color;ctx.lineWidth=2;ctx.stroke();}
 line(x(state.year),t,x(state.year),b,'#98aabb');
 for(const s of data){const v=s.result.rows[state.year-startYear][key];ctx.beginPath();ctx.arc(x(state.year),y(v),3.5,0,Math.PI*2);ctx.fillStyle=s.color;ctx.fill();}
 tx(state.year+' · '+num(current.rows[state.year-startYear][key]),r,b+34,'#56d6bd','right',12,r-l);
}
