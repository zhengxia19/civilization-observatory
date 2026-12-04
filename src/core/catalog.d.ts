export type Pair = readonly [string,string]
export type Cell = string | number | readonly Cell[]
export type Block = {type:'table';headers:Cell[];rows:Cell[][]}|{type:'formula';value:Cell;caption?:Cell}|{type:'diagram'|'figure';src:string;alt:Cell;caption?:Cell;credit?:Cell}
export interface Section { title:Pair;text:Pair;refs:string[];type:string;blocks?:Block[];conditions?:Record<string,(string|string[])[]> }
export interface Article {id:string;title:Pair;tech:string[];supply:string[];keywords:string;aliases?:string[];related:string[];flow:Pair[];sections:Section[];reviewed?:string}
export interface Domain {id:string;title:Pair}
export interface ModelEntity {id:string;title:Pair;description?:Pair}
export type Kind='article'|'domain'|'technology'|'industry'|'place'|'history'
export interface SearchEntity {id:string;kind:Kind;title:Pair;description:Pair;path:string;query?:Record<string,string>;score:number}
export const articles:Article[]
export const domains:Domain[]
export const articleById:Map<string,Article>
export const domainById:Map<string,Domain>
export const technology:ModelEntity[]
export const industries:ModelEntity[]
export const technologyById:Map<string,ModelEntity>
export const industryById:Map<string,ModelEntity>
export function inDomain(id:string):Article[]
export function sourceFor(articleId:string,key:string):Pair|undefined
export function referencesIn(a:Article):string[]
export function articleRelations(a:Article):string[]
export function backlinks(id:string):Article[]
export function relatedTo(kind:'tech'|'supply',id:string):Article[]
export const searchKinds:Kind[]
export function searchEntities(query:string,kind?:Kind|'all'):SearchEntity[]
