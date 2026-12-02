import {language} from './i18n.js';
import {knowledgeLinks} from './knowledge-ui.js';
import {nodes,byId,categories,kinds,edges,solve,pathsFrom,bottlenecks,groupCapacity} from './supply.js';
const $=id=>document.getElementById(id), L=(zh,en)=>language==='zh'?zh:en, pair=p=>L(...p), name=id=>L(byId[id].zh,byId[id].en);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pct=v=>(100*v).toFixed(1)+'%';
const state={selected:'oil',shocks:{},substitution:1,scope:'all',saved:null};
let result=solve(), active=()=>false, refresh=()=>{};
export const supplySize={width:1200,height:820};
const positions={};categories.forEach((_,i)=>nodes.filter(n=>n.category===i).forEach((n,j,a)=>positions[n.id]={x:120+i*240,y:145+j*(620/Math.max(1,a.length-1))}));
const option=(v,t,cur)=>'<option value="'+v+'"'+(v===cur?' selected':'')+'>'+esc(t)+'</option>';
const button=(id,label)=>'<button data-supply-select="'+id+'">'+esc(label||name(id))+'<span>'+pct(result.values[id])+'</span></button>';
const list=ids=>ids.length?'<div class="detail-list">'+ids.map(id=>button(id)).join('')+'</div>':'<p class="note">'+L('无','None')+'</p>';
const section=(title,body)=>'<div class="detail-section"><h3>'+esc(title)+'</h3>'+body+'</div>';
const kv=(k,v)=>'<div class="key-value"><span>'+esc(k)+'</span><b>'+esc(v)+'</b></div>';
const metric=(k,v,n)=>'<div class="metric"><div class="metric-label">'+esc(k)+'</div><div class="metric-value">'+esc(v)+'</div><small>'+esc(n)+'</small></div>';
const explain=w=>w===1?L('必要投入','Essential'):w>=.8?L('关键投入','Critical'):L('部分约束','Partial constraint');
const presets={oil:{oil:.5},power:{power:.5},chips:{semiconductor:0},multi:{oil:.5,gas:.5,coal:.5}};
function run(){result=solve(state.shocks,state.substitution);refresh();}
export function selectSupply(id){if(byId[id])state.selected=id;}
export function supplySearch(q){return nodes.filter(n=>(n.zh+' '+n.en+' '+n.id).toLowerCase().includes(q)).slice(0,12).map(n=>'<button data-supply-select="'+n.id+'">'+esc(name(n.id))+'<small>'+esc(pair(categories[n.category]))+'</small></button>').join('')||'<div style="padding:12px">'+L('无匹配产业','No matching sector')+'</div>';}
export function setupSupply(redraw,isActive){refresh=redraw;active=isActive;
  document.addEventListener('click',e=>{if(!active())return;const b=e.target.closest('[data-supply-select],[data-supply-command],[data-supply-preset],[data-supply-clear]');if(!b)return;const d=b.dataset;
    if(d.supplySelect){selectSupply(d.supplySelect);$('search').value='';$('searchResults').hidden=true;}
    if(d.supplyPreset&&presets[d.supplyPreset])state.shocks={...presets[d.supplyPreset]};
    if(d.supplyClear)delete state.shocks[d.supplyClear];
    if(d.supplyCommand==='reset'){state.shocks={};state.substitution=1;}
    if(d.supplyCommand==='save')state.saved={shocks:{...state.shocks},substitution:state.substitution,result:solve(state.shocks,state.substitution)};
    if(d.supplyCommand==='forget')state.saved=null;
    if(d.supplyCommand==='restore'&&state.saved){state.shocks={...state.saved.shocks};state.substitution=state.saved.substitution;}
    run();
  });
  document.addEventListener('change',e=>{if(!active())return;const t=e.target;
    if(t.id==='supplyScope'){state.scope=t.value;refresh();}
    else if(t.id==='supplyCapacity'){const v=Math.max(0,Math.min(100,Number(t.value)||0))/100;if(v===1)delete state.shocks[state.selected];else state.shocks[state.selected]=v;run();}
    else if(t.id==='supplySubstitution'){state.substitution=Math.max(0,Math.min(100,Number(t.value)||0))/100;run();}
    else if(t.id==='supplyNode'){selectSupply(t.value);refresh();}
  });
  document.addEventListener('input',e=>{if(!active())return;const t=e.target;if(t.id==='supplyCapacity'||t.id==='supplySubstitution'){const out=$(t.id+'Value');if(out)out.textContent=t.value+'%';}});
}
function pathList(paths){const ids=Object.keys(paths).sort((a,b)=>paths[a].length-paths[b].length||a.localeCompare(b));return ids.length?'<div class="detail-list">'+ids.map(id=>button(id,paths[id].map(name).join(' → '))).join('')+'</div>':'<p class="note">'+L('无路径','No path')+'</p>';}
export function renderSupply(){
  const id=state.selected,n=byId[id],v=result.values[id],up=pathsFrom(id,'up'),down=pathsFrom(id,'down'),limits=bottlenecks(result,id),saved=state.saved?.result;
  $('metrics').innerHTML=metric(L('产业节点','Sectors'),nodes.length,L('静态假设网络','Static illustrative network'))+metric(L('依赖连接','Dependencies'),edges.length,L('含替代投入','Includes substitutes'))+metric(L('受影响节点','Affected sectors'),result.affected,L('产能低于基准','Below baseline capacity'))+metric(L('平均剩余产能','Mean capacity'),pct(result.mean),L('节点等权，非 GDP','Equal sector weights, not GDP'));
  $('moduleControls').innerHTML='<select id="supplyScope" aria-label="'+L('显示范围','Display scope')+'">'+[['all',L('全部关系','All relations')],['up',L('上游路径','Upstream')],['down',L('下游路径','Downstream')],['impact',L('冲击范围','Affected')]].map(([k,t])=>option(k,t,state.scope)).join('')+'</select><button id="allGraph">'+L('全图','Fit graph')+'</button>';
  $('legend').innerHTML=[['#56d6bd',L('基准产能','Baseline')],['#e6b770',L('产能下降','Reduced')],['#e66e6e',L('严重下降','Severe')],['#8ba0bf',L('虚线：替代','Dashed: substitute')]].map(([c,t])=>'<span><i style="background:'+c+'"></i>'+esc(t)+'</span>').join('');
  $('bottomControls').innerHTML='<span>'+L('箭头表示供应方 → 使用方；实线为主要投入，虚线为替代投入。','Arrows: supplier → user; solid = primary, dashed = substitute.')+'</span><span class="right">'+(result.converged?L('已收敛','Converged'):L('未收敛：暂定结果','Not converged: provisional'))+' · '+result.iterations+' '+L('轮','iterations')+'</span>';
  const slider=(key,label,value)=>'<div class="field"><label for="'+key+'">'+label+'<output id="'+key+'Value">'+Math.round(value*100)+'%</output></label><input type="range" id="'+key+'" min="0" max="100" step="1" value="'+Math.round(value*100)+'"></div>';
  const shocks=Object.entries(state.shocks).map(([k,c])=>'<div class="supply-shock"><button data-supply-select="'+k+'">'+esc(name(k))+' · '+pct(c)+'</button><button data-supply-clear="'+k+'" aria-label="'+esc(L('移除冲击','Remove shock')+' '+name(k))+'">×</button></div>').join('');
  const groups=n.groups.map((group,i)=>{const gc=groupCapacity(group,result.values,state.substitution),binding=limits.groups.includes(i);return '<div class="supply-group"><strong>'+esc(pair(kinds[group.kind]))+' · '+esc(explain(group.weight))+' '+pct(group.weight)+'</strong>'+list([group.primary])+(group.alternatives.length?'<p class="note">'+L('替代上限（相对基准投入）','Substitute ceilings (relative to baseline input)')+'</p>'+group.alternatives.map(([k,cap])=>button(k,name(k)+' · '+pct(cap))).join(''):'')+kv(L('投入可用度','Input availability'),pct(gc))+kv(L('该组产能上限','Group capacity cap'),pct(result.constraints[id][i].value))+(binding?'<p class="notice">'+L('当前约束瓶颈','Binding constraint')+'</p>':'')+'</div>';}).join('');
  const affected=nodes.filter(x=>result.values[x.id]<1-1e-6).sort((a,b)=>result.values[a.id]-result.values[b.id]);
  const delta=saved?(v-saved.values[id])*100:null, meanDelta=saved?(result.mean-saved.mean)*100:null;
  const panel=$('inspector'),scroll=panel.scrollTop;
  panel.innerHTML='<div class="inspector-label">'+L('供应冲击实验','SUPPLY SHOCK LAB')+'</div><span class="chip">'+esc(pair(categories[n.category]))+'</span><h2>'+esc(name(id))+'</h2><select id="supplyNode" aria-label="'+L('选择产业','Select sector')+'">'+nodes.map(x=>option(x.id,name(x.id),id)).join('')+'</select>'+kv(L('剩余产能','Remaining capacity'),pct(v))+kv(L('外部供应上限','External capacity cap'),pct(result.caps[id]))+(limits.external?'<p class="notice">'+L('外部冲击是当前瓶颈','External shock is binding')+'</p>':'')+
    knowledgeLinks('supply',id)+section(L('情景设置','Scenario controls'),slider('supplyCapacity',L('所选产业供应上限','Selected sector supply cap'),result.caps[id])+slider('supplySubstitution',L('全局替代可用度','Global substitute availability'),state.substitution)+'<p class="note">'+L('切换产业可叠加多个冲击；100% 表示无额外供应限制。','Select another sector to add shocks; 100% means no exogenous cap.')+'</p><div class="supply-actions">'+[['oil',L('石油 -50%','Oil -50%')],['power',L('电力 -50%','Power -50%')],['chips',L('芯片中断','Chips offline')],['multi',L('多能源冲击','Multi-energy shock')]].map(([k,t])=>'<button data-supply-preset="'+k+'">'+esc(t)+'</button>').join('')+'<button data-supply-command="reset">'+L('清除当前情景','Reset active scenario')+'</button></div><p class="note">'+L('预设替换当前冲击，保留替代设置。','Presets replace shocks, preserving substitution.')+'</p>'+shocks)+
    section(L('情景比较','Scenario comparison'),'<div class="supply-actions"><button data-supply-command="save">'+L('保存当前为对照','Save as comparison')+'</button>'+(saved?'<button data-supply-command="restore">'+L('恢复对照','Restore comparison')+'</button><button data-supply-command="forget">'+L('删除对照','Clear comparison')+'</button>':'')+'</div>'+(saved?kv(L('对照所选产能','Comparison selected capacity'),pct(saved.values[id]))+kv(L('所选变化（百分点）','Selected delta (pp)'),(delta>=0?'+':'')+delta.toFixed(1))+kv(L('平均变化（百分点）','Mean delta (pp)'),(meanDelta>=0?'+':'')+meanDelta.toFixed(1))+kv(L('对照受影响节点','Comparison affected'),String(saved.affected)):'<p class="note">'+L('保存情景 A 后调整当前情景 B。基准为所有节点 100%。','Save scenario A, then change active scenario B. Baseline is 100% for every sector.')+'</p>'))+
    section(L('直接投入与替代路线','Direct inputs & substitutes'),groups||'<p class="note">'+L('此模型中的外部资源节点。','Exogenous resource in this model.')+'</p>')+
    section(L('直接下游','Direct downstream'),list([...new Set(edges.filter(e=>e.from===id).map(e=>e.to))]))+
    section(L('上游路径（每节点一条最短路径）','Upstream paths (one shortest per sector)'),'<details><summary>'+Object.keys(up).length+' '+L('个关联节点','related sectors')+'</summary>'+pathList(up)+'</details>')+
    section(L('下游路径（每节点一条最短路径）','Downstream paths (one shortest per sector)'),'<details><summary>'+Object.keys(down).length+' '+L('个关联节点','related sectors')+'</summary>'+pathList(down)+'</details><p class="note">'+L('结构路径包含潜在替代边，不等于实际冲击路径；循环中不会重复列出节点。','Structural paths include potential substitute edges, not necessarily active propagation; cycles do not repeat nodes.')+'</p>')+
    section(L('当前受影响产业','Currently affected sectors'),list(affected.map(x=>x.id)))+
    section(L('方法与限制','Method & limits'),'<p>c = min(s, minᵍ[1 − wᵍ(1 − aᵍ)])</p><p>aᵍ = max(c_primary, k_alt × u × c_alt, …)</p><p class="note">'+L('s 是外部供应上限，w 是假设的投入约束权重，k 是替代上限，u 是全局替代可用度。从外部上限同步迭代至稳定；并非按月动态运行。不同投入取最小值，不叠加扣减；替代路线取最大值，不相加。模型不分配共享资源，不考虑库存、价格、地理贸易、真实投入产出系数与时间滞后；平均值仅是节点等权指标，不是经济产出。','s: external cap; w: assumed input constraint weight; k: substitute ceiling; u: global substitute availability. Iterate synchronously from external caps to a fixed point, not over time. Take the minimum across input groups and maximum across alternatives, without summing losses or substitutes. No shared-resource allocation, inventory, prices, geographic trade, measured IO coefficients or delays. Mean is equally weighted, not economic output.')+'</p>');
  panel.scrollTop=scroll;
}
export function drawSupply(ctx,view,hover){
  const id=state.selected,up=pathsFrom(id,'up'),down=pathsFrom(id,'down');
  const visible=k=>state.scope==='all'||k===id||(state.scope==='up'&&Object.hasOwn(up,k))||(state.scope==='down'&&Object.hasOwn(down,k))||(state.scope==='impact'&&result.values[k]<1-1e-6);
  const pathEdges=new Set();for(const path of Object.values(state.scope==='up'?up:state.scope==='down'?down:{}))for(let i=1;i<path.length;i++)pathEdges.add(path[i-1]+'>'+path[i]);
  const hits=[],width=174,height=48;
  ctx.save();ctx.translate(view.x,view.y);ctx.scale(view.scale,view.scale);
  const tx=(t,x,y,color,size=14,max=width-12)=>{ctx.fillStyle=color;ctx.font=size+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(t,x,y,max);};
  categories.forEach((c,i)=>{const x=120+i*240;ctx.fillStyle='#17263355';ctx.fillRect(x-110,100,220,680);tx(pair(c),x,83,'#a9bac8',17,210);});
  for(const e of edges){if(!visible(e.from)||!visible(e.to))continue;
    const a=positions[e.from],b=positions[e.to],dx=b.x-a.x,dir=dx>=0?1:-1,sx=a.x+dir*width/2,ex=b.x-dir*width/2;
    const direct=e.from===id||e.to===id,highlight=direct||pathEdges.has(e.from+'>'+e.to),imp=result.values[e.from]<1-1e-6&&result.values[e.to]<1-1e-6;
    ctx.strokeStyle=highlight?'#80d7c5':imp?'#d69b67aa':'#57738b55';ctx.lineWidth=highlight?2.2:1.1;ctx.setLineDash(e.alternative?[6,5]:[]);
    ctx.beginPath();ctx.moveTo(sx,a.y);
    if(dx===0){const side=a.x+width/2+23;ctx.bezierCurveTo(side,a.y,side,b.y,b.x+width/2,b.y);}else{const mid=(sx+ex)/2;ctx.bezierCurveTo(mid,a.y,mid,b.y,ex,b.y);}
    ctx.stroke();ctx.setLineDash([]);ctx.fillStyle=ctx.strokeStyle;const end=dx===0?b.x+width/2:ex,sign=dx===0?-1:dir;ctx.beginPath();ctx.moveTo(end,b.y);ctx.lineTo(end-6*sign,b.y-3);ctx.lineTo(end-6*sign,b.y+3);ctx.closePath();ctx.fill();
  }
  for(const n of nodes){if(!visible(n.id))continue;const p=positions[n.id],v=result.values[n.id],c=v>=1-1e-6?'#56d6bd':v>=.5?'#e6b770':'#e66e6e',selected=n.id===id;
    ctx.beginPath();ctx.roundRect(p.x-width/2,p.y-height/2,width,height,7);ctx.fillStyle='#13232e';ctx.fill();ctx.strokeStyle=selected||hover===n.id?'#e4edf4':c;ctx.lineWidth=selected?3:1.3;ctx.stroke();
    ctx.fillStyle=c;ctx.fillRect(p.x-width/2+5,p.y+height/2-5,(width-10)*v,2);tx(name(n.id),p.x,p.y-8,'#e4edf4',14);tx(pct(v)+(result.caps[n.id]<1-1e-6?' ↓':''),p.x,p.y+10,c,13);
    hits.push({id:n.id,name:name(n.id)+' · '+pct(v),x:p.x-width/2,y:p.y-height/2,w:width,h:height});
  }
  ctx.restore();return hits;
}
