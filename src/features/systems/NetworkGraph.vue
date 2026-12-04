<script setup lang="ts">
import { computed,ref,watch,useId } from 'vue'
import { graphLayout } from '../../core/systems'
import type {GraphNode,GraphEdge,Mode} from '../../core/systems'
import type {Pair} from '../../core/catalog'
import {display,local} from '../knowledge/text'
const props=defineProps<{nodes:GraphNode[];edges:GraphEdge[];selected:string;mode:Mode;categories:Pair[];values?:Record<string,number>}>()
const emit=defineEmits<{select:[id:string]}>()
const svg=ref<SVGSVGElement|null>(null),layout=computed(()=>graphLayout(props.nodes)),markerId=useId()
const box=ref({x:0,y:0,w:1200,h:800})
function fit(){box.value={x:0,y:0,w:layout.value.width,h:layout.value.height}}
watch(()=>props.nodes.map(n=>n.id).join('|'),fit,{immediate:true})
const viewBox=computed(()=>[box.value.x,box.value.y,box.value.w,box.value.h].join(' '))
function point(x:number,y:number){const m=svg.value?.getScreenCTM();return m?new DOMPoint(x,y).matrixTransform(m.inverse()):new DOMPoint(0,0)}
function zoom(f:number,p?:DOMPoint){const b=box.value;const w=Math.max(160,Math.min(layout.value.width*2,b.w*f));const h=w*b.h/b.w;const x=p?.x??b.x+b.w/2,y=p?.y??b.y+b.h/2;box.value={x:x-(x-b.x)*w/b.w,y:y-(y-b.y)*h/b.h,w,h}}
function focus(id=props.selected){const p=layout.value.positions[id];if(!p)return;const w=Math.min(layout.value.width,620),h=w*layout.value.height/layout.value.width;box.value={x:p.x-w/2,y:p.y-h/2,w,h}}
defineExpose({fit,focus})
const pointers=new Map<number,{x:number;y:number}>();let moved=false,start:{x:number;y:number}|null=null,suppress=0
function down(e:PointerEvent){if(e.pointerType==='mouse'&&e.button!==0)return;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pointers.size===1){moved=false;start={x:e.clientX,y:e.clientY}}else moved=true}
function move(e:PointerEvent){const old=pointers.get(e.pointerId);if(!old)return;const other=[...pointers.entries()].find(([id])=>id!==e.pointerId)?.[1];if(other){const a=Math.hypot(old.x-other.x,old.y-other.y),b=Math.hypot(e.clientX-other.x,e.clientY-other.y);if(a>0&&b>0)zoom(a/b,point((e.clientX+other.x)/2,(e.clientY+other.y)/2))}else if(start&&Math.hypot(e.clientX-start.x,e.clientY-start.y)>4)moved=true
 if(moved){svg.value?.setPointerCapture(e.pointerId);if(!other){const a=point(old.x,old.y),b=point(e.clientX,e.clientY);box.value={...box.value,x:box.value.x+a.x-b.x,y:box.value.y+a.y-b.y}}}pointers.set(e.pointerId,{x:e.clientX,y:e.clientY})}
function up(e:PointerEvent){pointers.delete(e.pointerId);if(moved)suppress=performance.now()+250;if(!pointers.size)start=null}
function choose(id:string){if(performance.now()>=suppress)emit('select',id)}
function key(e:KeyboardEvent){const b=box.value,step=b.w*.06;if(e.key==='+'||e.key==='=')zoom(.8);else if(e.key==='-')zoom(1.25);else if(e.key==='Home')fit();else if(e.key==='ArrowLeft')box.value={...b,x:b.x-step};else if(e.key==='ArrowRight')box.value={...b,x:b.x+step};else if(e.key==='ArrowUp')box.value={...b,y:b.y-step};else if(e.key==='ArrowDown')box.value={...b,y:b.y+step};else return;e.preventDefault()}
const headings=computed(()=>[...new Set(props.nodes.map(n=>n.category))].sort((a,b)=>a-b).map((category,i)=>({category,x:145+i*235})))
const edgePaths=computed(()=>props.edges.flatMap(e=>{const a=layout.value.positions[e.from],b=layout.value.positions[e.to];if(!a||!b)return [];const dx=b.x-a.x,dy=b.y-a.y;let d:string;if(Math.abs(dx)<1){const sy=a.y+Math.sign(dy)*22,ey=b.y-Math.sign(dy)*26;d='M '+a.x+' '+sy+' C '+(a.x+145)+' '+sy+', '+(b.x+145)+' '+ey+', '+b.x+' '+ey}else{const sign=Math.sign(dx),sx=a.x+sign*89,ex=b.x-sign*93,m=(sx+ex)/2;d='M '+sx+' '+a.y+' C '+m+' '+a.y+', '+m+' '+b.y+', '+ex+' '+b.y}return [{...e,d}]}))
const edgeClass=(e:GraphEdge)=>props.mode==='technology'?e.kind:e.alternative?'alternative':'required'
const pct=(n:number)=>Math.round(n*100)+'%'
function nodeClass(id:string){const v=props.values?.[id];return [id===props.selected?'selected':'',v===undefined||v>=1-1e-6?'':v<.5?'severe':'reduced']}
</script>
<template><div class="network-graph">
 <svg ref="svg" :viewBox="viewBox" tabindex="0" role="group" :aria-label="local('关系图：方向键平移，加减键缩放；也可使用节点列表','Network: arrows pan, plus/minus zoom; node list also available')" @keydown.self="key" @pointerdown="down" @pointermove="move" @pointerup="up" @pointercancel="up" @pointerleave="e=>{if(!svg?.hasPointerCapture(e.pointerId))up(e)}" @wheel.prevent="e=>zoom(e.deltaY>0?1.15:.87,point(e.clientX,e.clientY))">
  <defs><marker :id="markerId" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="context-stroke"/></marker></defs>
  <g class="network-headings"><text v-for="h in headings" :key="h.category" :x="h.x" y="24" text-anchor="middle">{{display(categories[h.category])}}</text></g>
  <g class="network-edges"><path v-for="e in edgePaths" :key="e.id" :d="e.d" :class="[edgeClass(e),{'connected':e.from===selected||e.to===selected}]" :marker-end="'url(#'+markerId+')'"><title>{{e.from}} → {{e.to}}</title></path></g>
  <g v-for="n in nodes" :key="n.id" :transform="'translate('+layout.positions[n.id]?.x+' '+layout.positions[n.id]?.y+')'" :class="nodeClass(n.id)" class="network-node" @click="choose(n.id)" @dblclick.stop="focus(n.id)">
   <rect x="-89" y="-22" width="178" height="44" rx="8"/><text y="-2" text-anchor="middle">{{display(n.title).length>24?display(n.title).slice(0,23)+'…':display(n.title)}}</text><text y="13" text-anchor="middle" class="node-sub">{{values? pct(values[n.id]??1):n.id}}</text><title>{{display(n.title)}} · {{n.id}}</title>
  </g>
 </svg>
 <div class="network-tools"><button @click="zoom(.8)" :aria-label="local('放大','Zoom in')">+</button><button @click="zoom(1.25)" :aria-label="local('缩小','Zoom out')">−</button><button @click="focus()">{{local('定位','Focus')}}</button><button @click="fit">{{local('适应','Fit')}}</button></div>
</div></template>
