<script setup lang="ts">
import { computed,ref } from 'vue'
import { places,landPath,project,routePath,regionInfo,kinds,placeById } from '../../core/atlas'
import type { HistoryRecord,Point } from '../../core/atlas'
import { local,display } from '../knowledge/text'
const props=defineProps<{mode:'world'|'history';records:HistoryRecord[];selected:string;grid:boolean;borders:boolean;labels:boolean}>()
const emit=defineEmits<{select:[id:string]}>()
const svg=ref<SVGSVGElement|null>(null)
const box=ref({x:0,y:0,w:1000,h:500})
const viewBox=computed(()=>[box.value.x,box.value.y,box.value.w,box.value.h].join(' '))
const scale=computed(()=>box.value.w/1000)
const meridians=Array.from({length:13},(_,i)=>project([-180+30*i,0])[0])
const parallels=Array.from({length:7},(_,i)=>project([0,-90+30*i])[1])
const regionColor=(region:string)=>regionInfo[region]?.[2]??'#8796a2'
const recordsWithPoint=computed(()=>props.records.map(r=>({...r,position:project(r.point)})))
function reset(){box.value={x:0,y:0,w:1000,h:500}}
function clamp(x:number,y:number,w:number){const h=w/2;return {x:Math.max(-w*.8,Math.min(1000-w*.2,x)),y:Math.max(-h*.8,Math.min(500-h*.2,y)),w,h}}
function at(clientX:number,clientY:number):Point {
 const matrix=svg.value?.getScreenCTM()
 if(!matrix)return [500,250]
 const p=new DOMPoint(clientX,clientY).matrixTransform(matrix.inverse());return [p.x,p.y]
}
function zoom(factor:number,point?:Point){
 const b=box.value,w=Math.max(42,Math.min(1400,b.w*factor)),p=point??[b.x+b.w/2,b.y+b.h/2]
 box.value=clamp(p[0]-(p[0]-b.x)*w/b.w,p[1]-(p[1]-b.y)*w/b.w,w)
}
function focusPlace(id:string){const p=placeById.get(id);if(!p)return;const b=p.box,w=Math.max(45,Math.min(1000,Math.max(b.right-b.x,(b.bottom-b.y)*2)*1.65));box.value=clamp((b.x+b.right-w)/2,(b.y+b.bottom-w/2)/2,w)}
function focusPoint(point:Point){const [x,y]=project(point),w=Math.min(box.value.w,550);box.value=clamp(x-w/2,y-w/4,w)}
defineExpose({reset,focusPlace,focusPoint})
const pointers=new Map<number,{x:number;y:number}>()
let moved=false
let start:{x:number;y:number}|null=null
let suppressUntil=0
function down(e:PointerEvent){if(e.button!==0&&e.pointerType==='mouse')return;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pointers.size===1){moved=false;start={x:e.clientX,y:e.clientY}}else{moved=true;svg.value?.setPointerCapture(e.pointerId)}}
function move(e:PointerEvent){
 const old=pointers.get(e.pointerId);if(!old)return
 const other=[...pointers.entries()].find(([id])=>id!==e.pointerId)?.[1]
 if(other){const a=Math.hypot(old.x-other.x,old.y-other.y),b=Math.hypot(e.clientX-other.x,e.clientY-other.y);if(a>0&&b>0)zoom(a/b,at((e.clientX+other.x)/2,(e.clientY+other.y)/2))}
 else if(start&&Math.hypot(e.clientX-start.x,e.clientY-start.y)>4)moved=true
 if(moved){svg.value?.setPointerCapture(e.pointerId);if(!other){const p=at(old.x,old.y),q=at(e.clientX,e.clientY),b=box.value;box.value=clamp(b.x+p[0]-q[0],b.y+p[1]-q[1],b.w)}}
 pointers.set(e.pointerId,{x:e.clientX,y:e.clientY})
}
function up(e:PointerEvent){pointers.delete(e.pointerId);if(moved)suppressUntil=performance.now()+250;if(!pointers.size)start=null}
function choose(id:string){if(performance.now()>=suppressUntil)emit('select',id)}
function key(e:KeyboardEvent){const b=box.value,step=b.w*.06;if(e.key==='+'||e.key==='=')zoom(.8);else if(e.key==='-')zoom(1.25);else if(e.key==='Home')reset();else if(e.key==='ArrowLeft')box.value=clamp(b.x-step,b.y,b.w);else if(e.key==='ArrowRight')box.value=clamp(b.x+step,b.y,b.w);else if(e.key==='ArrowUp')box.value=clamp(b.x,b.y-step,b.w);else if(e.key==='ArrowDown')box.value=clamp(b.x,b.y+step,b.w);else return;e.preventDefault()}
const countryLabels=computed(()=>{
 const occupied:{x:number;y:number;w:number}[]=[],result:typeof places=[]
 const b=box.value,s=scale.value
 for(const p of [...places].sort((a,b)=>Number(b.id===props.selected)-Number(a.id===props.selected)||b.area-a.area)){
  const [x,y]=p.anchor,w=display(p.title).length*7*s
  if(p.id!==props.selected&&p.area/(s*s)<450)continue
  if(x-w/2<b.x||x+w/2>b.x+b.w||y<b.y||y>b.y+b.h)continue
  if(occupied.some(a=>Math.abs(a.x-x)<(a.w+w)/2&&Math.abs(a.y-y)<17*s))continue
  occupied.push({x,y,w});result.push(p)
 }
 return result
})
const recordLabels=computed(()=>{
 const used:Point[]=[],out=new Set<string>()
 for(const r of [...recordsWithPoint.value].sort((a,b)=>Number(b.id===props.selected)-Number(a.id===props.selected))){
  const [x,y]=r.position;if(used.some(p=>Math.abs(p[0]-x)<100*scale.value&&Math.abs(p[1]-y)<18*scale.value))continue;used.push([x,y]);out.add(r.id)
 }return out
})
</script>
<template>
 <div class="atlas-map">
  <svg ref="svg" :viewBox="viewBox" tabindex="0" role="group" :aria-label="local('交互地图：方向键平移，加减键缩放','Interactive map: arrows pan, plus and minus zoom')" @keydown.self="key" @pointerdown="down" @pointermove="move" @pointerup="up" @pointercancel="up" @pointerleave="e=>{if(!svg?.hasPointerCapture(e.pointerId))up(e)}" @wheel.prevent="e=>zoom(e.deltaY>0?1.16:.86,at(e.clientX,e.clientY))">
   <rect x="-1500" y="-1000" width="4000" height="2500" class="map-ocean"/>
   <g v-if="grid" class="map-grid" pointer-events="none"><path v-for="x in meridians" :key="'x'+x" :d="'M'+x+' 20.5 V479.5'"/><path v-for="y in parallels" :key="'y'+y" :d="'M41 '+y+' H959'"/></g>
   <g v-if="mode==='world'">
    <path v-for="p in places" :key="p.id" :d="p.path" :fill="regionColor(p.region)" :class="{'place-selected':p.id===selected,'with-border':borders}" class="map-place" @click="choose(p.id)" @dblclick.stop="focusPlace(p.id)"><title>{{ display(p.title) }}</title></path>
    <g v-if="labels" pointer-events="none"><text v-for="p in countryLabels" :key="p.id" :x="p.anchor[0]" :y="p.anchor[1]" :font-size="11*scale" :stroke-width="2.3*scale" class="map-label" text-anchor="middle">{{ display(p.title) }}</text></g>
   </g>
   <g v-else>
    <path :d="landPath" class="history-land" pointer-events="none"/>
    <path v-for="r in recordsWithPoint.filter(r=>r.path)" :key="r.id" :d="routePath(r.path!)" :stroke="kinds[r.kind][2]" class="history-route" :stroke-width="r.id===selected?3:2" @click="choose(r.id)"><title>{{ display(r.name) }}</title></path>
    <g v-for="r in recordsWithPoint" :key="r.id" :transform="'translate('+r.position.join(' ')+')'" class="history-marker" @click="choose(r.id)">
      <circle :r="(r.id===selected?12:r.kind==='civ'?8:5)*scale" :fill="kinds[r.kind][2]" :stroke-width="1.8*scale" class="marker-dot"/><circle :r="14*scale" fill="transparent"/>
      <text v-if="labels&&recordLabels.has(r.id)" :x="13*scale" :y="-8*scale" :font-size="12*scale" :stroke-width="3*scale" class="map-label history-label">{{ display(r.name) }}</text><title>{{ display(r.name) }}</title>
    </g>
   </g>
  </svg>
  <div class="map-tools"><button type="button" :aria-label="local('放大','Zoom in')" @click="zoom(.8)">+</button><button type="button" :aria-label="local('缩小','Zoom out')" @click="zoom(1.25)">−</button><button type="button" @click="reset">{{ local('全球','World') }}</button></div>
 </div>
</template>
