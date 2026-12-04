export {defaults as rebuildDefaults,jobs,allocation,initialTech,facilityDefs,newSimulation,population,plans,chosenPlan,enqueue,step,stockKeys,techWork,requiredFacility,configOf as rebuildConfigOf} from '../../js/simulation.js'
export {startYear,maxYear,defaults as futureDefaults,fields,presets,indicators,configOf as futureConfigOf,simulate} from '../../js/future.js'
export function advanceMonths(state,count,step){for(let i=0;i<count;i++)step(state);return state}
export function cancelConstruction(state,index){if(state.queue[index]&&!state.queue[index].paid){state.queue.splice(index,1);return true}return false}
export function seriesPath(rows,key,x,y){return rows.map((row,i)=>(i?'L':'M')+x(row.time).toFixed(2)+' '+y(row.values[key]??0).toFixed(2)).join(' ')}
