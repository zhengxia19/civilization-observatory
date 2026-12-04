import type {Pair} from './catalog'
export type Mode='technology'|'industry'
export type Scope='all'|'up'|'down'|'direct'|'impact'
export type Relation='required'|'alternative'|'support'
export interface GraphNode {id:string;title:Pair;category:number}
export interface Technology extends GraphNode {name:string;domain:number;description:string;resources:string;detail:Pair;materials:Pair;common:string[];routes:string[][];supports:string[];refs:string[];requires:string[]}
export interface Group {kind:string;weight:number;primary:string;alternatives:[string,number][]}
export interface Industry extends GraphNode {zh:string;en:string;groups:Group[]}
export interface GraphEdge {id:string;from:string;to:string;kind:string;alternative?:boolean;weight?:number;cap?:number;index?:number}
export interface Result {values:Record<string,number>;caps:Record<string,number>;constraints:Record<string,{index:number;value:number}[]>;iterations:number;converged:boolean;affected:number;mean:number}
export type Paths=Record<string,string[]>
export const technologies:Technology[]
export const industries:Industry[]
export const techById:Map<string,Technology>
export const industryById:Map<string,Industry>
export const technologyEdges:GraphEdge[]
export const industryEdges:GraphEdge[]
export const techCategories:Pair[]
export const industryCategories:Pair[]
export const inputKinds:Record<string,Pair>
export const techReferences:Record<string,Pair>
export const presets:Record<string,Record<string,number>>
export function solve(shocks?:Record<string,number>,substitution?:number):Result
export function pathsFrom(id:string,direction?:'up'|'down',includeAlternatives?:boolean):Paths
export function technologyPaths(id:string,direction?:'up'|'down',includeSupport?:boolean):Paths
export function technologyReady(id:string,completed:Set<string>):boolean
export function bottlenecks(result:Result,id:string):{external:boolean;groups:number[]}
export function groupCapacity(group:Group,values:Record<string,number>,substitution?:number):number
export function graphLayout(nodes:GraphNode[]):{width:number;height:number;positions:Record<string,{x:number;y:number}>}
export function selectGraph(mode:Mode,selected:string,scope?:Scope,category?:number,result?:Result):{nodes:GraphNode[];edges:GraphEdge[]}
