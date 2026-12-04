import type { Pair } from './catalog'
export type Point=[number,number]
export type Bounds={x:number;y:number;right:number;bottom:number}
export interface Place {id:string;title:Pair;iso:string;region:string;aliases:string;ringCount:number;path:string;box:Bounds;anchor:Point;area:number}
export type HistoryKind='civ'|'event'|'tech'|'trade'
export type Layer='all'|HistoryKind|'population'
export interface HistoryRecord {id:string;kind:HistoryKind;start:number;end:number;point:Point;path?:Point[];name:Pair;place:Pair;description:Pair;tech:string[];refs:string[]}
export interface Population {year:number;millions:number;ref:string}
export const places:Place[]
export const placeById:Map<string,Place>
export const allHistory:HistoryRecord[]
export const historyById:Map<string,HistoryRecord>
export const historyRefs:Record<string,Pair>
export const historyPopulation:Population[]
export const historyMin:number
export const historyMax:number
export const landPath:string
export const regionInfo:Record<string,[string,string,string]>
export const kinds:Record<HistoryKind,[string,string,string]>
export const presets:[number,number,string,string][]
export function project(p:Point):Point
export function ringArea(ring:Point[]):number
export function linePath(points:Point[],closed?:boolean):string
export function routePath(points:Point[]):string
export function yearIndex(y:number):number
export function indexYear(y:number):number
export function validRange(from:number,to:number):boolean
export function clampYear(year:number,from:number,to:number):number
export function visibleHistory(from:number,year:number,layer?:Layer):HistoryRecord[]
export function populationInRange(from:number,year:number):Population[]
export function latestPopulation(year:number):Population|undefined
export function findPlaces(q:string):Place[]
export function findHistory(q:string):HistoryRecord[]
