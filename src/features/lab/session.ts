import {reactive,ref,computed} from 'vue'
import {newSimulation,rebuildDefaults,initialTech,rebuildConfigOf,step,advanceMonths,futureDefaults,futureConfigOf,simulate,startYear,maxYear,presets} from '../../core/lab'
import type {Config} from '../../core/lab'
export const rebuild=reactive({state:newSimulation(),config:{...rebuildDefaults},known:[...initialTech],facilities:{farm:1,workshop:1} as Config,speed:1,selectedFacility:'farm'})
export const running=ref(false)
let timer:ReturnType<typeof setInterval>|undefined
export function pause(){if(timer!==undefined)clearInterval(timer);timer=undefined;running.value=false}
export function toggleRun(){if(running.value){pause();return}running.value=true;timer=setInterval(()=>advanceMonths(rebuild.state,rebuild.speed,step),1000)}
export function singleStep(){pause();step(rebuild.state)}
export function resetRebuild(){pause();const old=rebuild.state;rebuild.config=rebuildConfigOf(rebuild.config);const state=newSimulation(rebuild.config,rebuild.known,rebuild.facilities);state.target=old.target;state.allocation={...old.allocation};state.trade={...old.trade};rebuild.state=state}
export function restoreRebuild(){pause();rebuild.config={...rebuildDefaults};rebuild.known=[...initialTech];rebuild.facilities={farm:1,workshop:1};rebuild.state=newSimulation();rebuild.selectedFacility='farm'}
export function target(id:string){rebuild.state.target=id;rebuild.state.route=0;rebuild.state.routeChoices=null}
export const future=reactive({config:{...futureDefaults},preset:'base',end:2100,year:2100,key:'output',saved:[] as {id:number;config:Config}[],next:1})
export const baseline=computed(()=>simulate(futureDefaults,future.end))
export const active=computed(()=>simulate(future.config,future.end))
export const savedResults=computed(()=>future.saved.map(s=>({...s,result:simulate(s.config,future.end)})))
export function setFutureField(key:string,value:number){if(!Number.isFinite(value))return;future.config=futureConfigOf({...future.config,[key]:value});future.preset='custom'}
export function setFuturePreset(id:string){const p=presets.find(p=>p[0]===id);if(p){future.config=futureConfigOf({...futureDefaults,...p[3]});future.preset=id}}
export function setEnd(n:number){if(!Number.isFinite(n))return;const atEnd=future.year===future.end;future.end=Math.max(startYear+1,Math.min(maxYear,Math.round(n)));future.year=atEnd?future.end:Math.min(future.year,future.end)}
export function saveFuture(){if(future.saved.length<3)future.saved.push({id:future.next++,config:{...future.config}})}
export function restoreFuture(id:number){const s=future.saved.find(s=>s.id===id);if(s){future.config={...s.config};future.preset='custom'}}
export function deleteFuture(id:number){future.saved=future.saved.filter(s=>s.id!==id)}
