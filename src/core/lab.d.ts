import type {Pair} from './catalog'
export type Config=Record<string,number>
export interface Facility {tech:string;wood?:number;rock?:number;metal?:number;work:number}
export interface Plan {choices:Config;order:string[];work:number;materials:number;facilities:string[]}
export interface Plans {candidates:Plan[];blocked:string[];truncated:boolean}
export type TradeGood='food'|'wood'|'metal'
export interface RebuildState {c:Config;month:number;people:{child:number;adult:number;elder:number};stock:Config;resources:Config;partner:Config;known:Set<string>;facilities:Config;queue:{id:string;work:number;paid:boolean}[];progress:Config;allocation:Config;target:string;route:number;routeChoices:Config|null;history:{month:number;pop:number;food:number;wood:number;metal:number;known:number}[];events:{month:number;key:string;extra:string}[];last:{labor?:Config;work?:number;foodMade?:number;foodNeed?:number;foodEaten?:number;transport?:number;energy?:number;research?:number;trade?:number;production?:Config;bottlenecks?:string[];requiredFacility?:string;ration?:number;births?:number;deaths?:number;maintenanceRatio?:number};trade:{enabled:boolean;give:TradeGood;get:TradeGood;amount:number;ratio:number};disaster:boolean}
export const rebuildDefaults:Config
export const jobs:string[]
export const allocation:Config
export const initialTech:string[]
export const facilityDefs:Record<string,Facility>
export const stockKeys:string[]
export function newSimulation(config?:Config,known?:string[],initialFacilities?:Config):RebuildState
export function population(s:RebuildState):number
export function plans(s:RebuildState,target?:string):Plans
export function chosenPlan(s:RebuildState,result?:Plans):Plan|undefined
export function enqueue(s:RebuildState,id:string):boolean
export function step(s:RebuildState):RebuildState
export function techWork(id:string):number
export function requiredFacility(id:string,choice?:number):string|null
export function rebuildConfigOf(config?:Config):Config
export const startYear:number
export const maxYear:number
export const futureDefaults:Config
export const fields:[string,string,string,number,number,number,number,string][]
export const presets:[string,string,string,Config][]
export const indicators:[string,string,string][]
export interface FutureRow {year:number;output:number;population:number;foodRatio:number;births:number;deaths:number;investment:number;rd:number;consumption:number;caps:Config;binding:string[];converged:boolean;[key:string]:number|boolean|string[]|Config}
export interface FutureResult {config:Config;rows:FutureRow[];endYear:number}
export function futureConfigOf(input?:Config):Config
export function simulate(input?:Config,endYear?:number):FutureResult
export function advanceMonths(state:RebuildState,count:number,step:(s:RebuildState)=>RebuildState):RebuildState
export function cancelConstruction(state:RebuildState,index:number):boolean
export function seriesPath(rows:{time:number;values:Config}[],key:string,x:(n:number)=>number,y:(n:number)=>number):string
