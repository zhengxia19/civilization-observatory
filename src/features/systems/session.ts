import { reactive,computed } from 'vue'
import { solve } from '../../core/systems'
import type {Result} from '../../core/systems'
type Comparison={shocks:Record<string,number>;substitution:number;result:Result}
export const supplySession=reactive<{shocks:Record<string,number>;substitution:number;saved:Comparison|null}>({shocks:{},substitution:1,saved:null})
export const supplyResult=computed(()=>solve(supplySession.shocks,supplySession.substitution))
export function cap(id:string,value:number){if(!Number.isFinite(value))return;value=Math.max(0,Math.min(1,value));if(value===1)delete supplySession.shocks[id];else supplySession.shocks[id]=value}
export function resetSupply(){supplySession.shocks={};supplySession.substitution=1}
export function saveSupply(){supplySession.saved={shocks:{...supplySession.shocks},substitution:supplySession.substitution,result:solve(supplySession.shocks,supplySession.substitution)}}
export function restoreSupply(){const s=supplySession.saved;if(s){supplySession.shocks={...s.shocks};supplySession.substitution=s.substitution}}
