<script setup lang="ts">
import { computed,ref,watch,onBeforeUnmount,nextTick } from 'vue'
import { useRoute,useRouter } from 'vue-router'
import AppLink from '../components/AppLink.vue'
import AtlasMap from '../features/atlas/AtlasMap.vue'
import PopulationChart from '../features/atlas/PopulationChart.vue'
import { places,placeById,historyById,historyRefs,historyMin,historyMax,yearIndex,indexYear,visibleHistory,latestPopulation,populationInRange,validRange,clampYear,findPlaces,findHistory,regionInfo,kinds,presets } from '../core/atlas'
import type { Layer,Point } from '../core/atlas'
import { techById as technologyById } from '../core/systems'
import { display,local,validSource } from '../features/knowledge/text'
import { locale } from '../app/preferences'
import '../styles/atlas.css'
const route=useRoute(),router=useRouter()
const mode=computed(()=>route.name==='history'?'history':'world')
const map=ref<InstanceType<typeof AtlasMap>|null>(null)
const selectedPlace=ref(''),selectedEvent=ref('')
const place=computed(()=>placeById.get(selectedPlace.value)),record=computed(()=>historyById.get(selectedEvent.value))
const grid=ref(true),labels=ref(true),borders=ref(true),query=ref('')
const from=ref(-10000),to=ref(2024),year=ref(-2500),layer=ref<Layer>('all'),speed=ref(1),playing=ref(false)
const fromDraft=ref(from.value),toDraft=ref(to.value),yearDraft=ref(year.value),rangeError=ref(false)
const shown=computed(()=>visibleHistory(from.value,year.value,layer.value))
const latest=computed(()=>latestPopulation(year.value))
const populations=computed(()=>populationInRange(from.value,year.value).slice().reverse())
const visiblePlaces=computed(()=>findPlaces(query.value))
const visibleEvents=computed(()=>query.value?findHistory(query.value):shown.value)
const layers=['all','civ','event','tech','trade','population'] as const
const layerLabel=(l:Layer)=>l==='all'?local('全部记录','All records'):l==='population'?local('全球人口','Global population'):local(kinds[l][0],kinds[l][1])
const date=(n:number)=>n<0?local('公元前 '+(-n)+' 年',(-n)+' BCE'):local('公元 '+n+' 年',n+' CE')
const period=(a:number,b:number)=>a===b?date(a):date(a)+' – '+date(b)
const preset=computed(()=>String(presets.findIndex(p=>p[0]===from.value&&p[1]===to.value)))
let timer:ReturnType<typeof setInterval>|undefined
function stop(){if(timer!==undefined)clearInterval(timer);timer=undefined;playing.value=false}
function setYear(value:number){year.value=clampYear(value,from.value,to.value);yearDraft.value=year.value;if(!shown.value.some(r=>r.id===selectedEvent.value))selectedEvent.value=''}
function setRange(a:number,b:number){if(!validRange(a,b)){rangeError.value=true;return}stop();rangeError.value=false;from.value=a;to.value=b;fromDraft.value=a;toDraft.value=b;setYear(year.value)}
function step(dir:number){setYear(indexYear(yearIndex(year.value)+dir*Math.max(1,Math.ceil((yearIndex(to.value)-yearIndex(from.value))/200))))}
function togglePlay(){if(playing.value){stop();return}if(year.value===to.value)setYear(from.value);playing.value=true;timer=setInterval(()=>{step(speed.value);if(year.value===to.value)stop()},350)}
function setLayer(l:Layer){stop();layer.value=l;if(!shown.value.some(r=>r.id===selectedEvent.value))selectedEvent.value=''}
function setPreset(e:Event){const i=Number((e.target as HTMLSelectElement).value),p=presets[i];if(p)setRange(p[0],p[1])}
async function focusEvent(id:string,focus:boolean){const r=historyById.get(id);if(!r)return;stop();if(!shown.value.some(x=>x.id===id)){if(r.start<from.value||r.start>to.value)setRange(historyMin,historyMax);layer.value='all';setYear(r.start)}selectedEvent.value=id;await nextTick();if(focus)map.value?.focusPoint(r.point as Point)}
async function select(id:string,focus=false,write=true){
 if(mode.value==='world'){if(!placeById.has(id))return;selectedPlace.value=id;await nextTick();if(focus)map.value?.focusPlace(id)}
 else await focusEvent(id,focus)
 if(write){const key=mode.value==='world'?'place':'event';if(route.query[key]!==id)await router.push({path:route.path,query:{...route.query,[key]:id,lang:locale.value}})}
}
watch([()=>route.name,()=>route.query.place,()=>route.query.event],async([name,p,e],previous)=>{
 if(name!==previous?.[0]){stop();query.value='';await nextTick();map.value?.reset()}
 const id=name==='history'?e:p
 if(typeof id==='string'&&id!==(name==='history'?selectedEvent.value:selectedPlace.value))await select(id,true,false)
 else if(typeof id!=='string'){if(name==='history')selectedEvent.value='';else selectedPlace.value=''}
},{immediate:true})
onBeforeUnmount(stop)
function reset(){stop();if(mode.value==='world')selectedPlace.value='';else selectedEvent.value='';map.value?.reset();const q={...route.query};delete q.place;delete q.event;router.push({path:route.path,query:q})}
function focusSelected(){if(mode.value==='world'&&place.value)map.value?.focusPlace(place.value.id);else if(record.value)map.value?.focusPoint(record.value.point)}
function slider(e:Event){stop();setYear(indexYear(Number((e.target as HTMLInputElement).value)))}
function searchFirst(){const first=mode.value==='world'?visiblePlaces.value[0]?.id:visibleEvents.value[0]?.id;if(first)select(first,true)}
const coordinate=computed(()=>place.value?[(place.value.anchor[0]-500)/2.55,(250-place.value.anchor[1])/2.55].map(n=>n.toFixed(2)).join(', '):'')
</script>
<template>
 <section class="atlas-page">
  <div class="atlas-heading"><p class="eyebrow">{{ local('地理与历史','Atlas') }}</p><h1>{{mode==='world'?local('世界观测','World atlas'):local('文明演化','Civilization history')}}</h1><p>{{mode==='world'?local('观察国家与地区的地理分布。','Explore the geographic distribution of countries and regions.'):local('沿历史时间轴观察文明、技术传播及区域交流。','Explore civilizations, technology diffusion and exchange along the historical timeline.')}}</p></div>
  <nav class="atlas-tabs" :aria-label="local('地图观察模式','Atlas mode')"><AppLink path="/atlas/world">{{local('地理地图','Geographic map')}}</AppLink><AppLink path="/atlas/history">{{local('历史地图','Historical map')}}</AppLink></nav>
  <div class="atlas-metrics" v-if="mode==='world'"><div><small>{{local('地图要素','Map features')}}</small><strong>{{places.length}}</strong></div><div><small>{{local('底图区划','Map regions')}}</small><strong>{{new Set(places.map(p=>p.region)).size}}</strong></div><div><small>{{local('当前选择','Selected')}}</small><strong>{{place?display(place.title):local('全球','World')}}</strong></div></div>
  <div class="atlas-metrics" v-else><div><small>{{local('观察年份','Observation year')}}</small><strong>{{date(year)}}</strong></div><div><small>{{local('当前文明记录 / 全部记录','Visible sites / records')}}</small><strong>{{shown.filter(r=>r.kind==='civ').length}} / {{shown.length}}</strong></div><div><small>{{local('最近全球人口估计（百万人）','Latest global estimate (millions)')}}</small><strong>{{latest?latest.millions.toLocaleString():'—'}}</strong><small v-if="latest">{{date(latest.year)}}</small></div></div>
  <div class="atlas-workspace">
   <div class="atlas-main">
    <div class="atlas-controls">
     <template v-if="mode==='history'"><label>{{local('图层','Layer')}} <select :value="layer" @change="e=>setLayer((e.target as HTMLSelectElement).value as Layer)"><option v-for="l in layers" :key="l" :value="l">{{layerLabel(l)}}</option></select></label><label>{{local('时间范围','Time range')}} <select :value="preset" @change="setPreset"><option value="-1" disabled>{{local('自定义','Custom')}}</option><option v-for="(p,i) in presets" :key="i" :value="String(i)">{{local(p[2],p[3])}}</option></select></label></template>
     <button type="button" @click="reset">{{local('全球视图','World view')}}</button><button type="button" :disabled="mode==='world'?!place:!record||layer==='population'" @click="focusSelected">{{local('定位所选','Focus selection')}}</button>
     <label v-if="mode==='world'"><input v-model="borders" type="checkbox"/>{{local('国界','Borders')}}</label><label><input v-model="labels" type="checkbox"/>{{local('名称','Labels')}}</label><label><input v-model="grid" type="checkbox"/>{{local('经纬网','Grid')}}</label>
    </div>
    <PopulationChart v-if="mode==='history'&&layer==='population'" :from="from" :to="to" :year="year"/>
    <AtlasMap v-else ref="map" :mode="mode" :records="shown" :selected="mode==='world'?selectedPlace:selectedEvent" :borders="borders" :grid="grid" :labels="labels" @select="id=>select(id)"/>
    <div class="atlas-legend"><template v-if="mode==='world'"><span v-for="(v,k) in regionInfo" :key="k"><i :style="{background:v[2]}"/>{{local(v[0],v[1])}}</span></template><template v-else-if="layer!=='population'"><span v-for="(v,k) in kinds" :key="k"><i :style="{background:v[2]}"/>{{local(v[0],v[1])}}</span></template></div>
    <div v-if="mode==='history'" class="timeline">
      <div class="atlas-controls"><button type="button" @click="togglePlay">{{playing?local('暂停','Pause'):local('播放','Play')}}</button><button type="button" @click="stop();step(-1)" :aria-label="local('后退','Step back')">−</button><button type="button" @click="stop();step(1)" :aria-label="local('前进','Step forward')">+</button><select v-model.number="speed" :aria-label="local('播放速度','Playback speed')"><option v-for="n in [1,3,10]" :key="n" :value="n">{{n}}×</option></select><strong>{{date(year)}}</strong><form @submit.prevent="stop();setYear(yearDraft)"><input v-model.number="yearDraft" type="number" :min="from" :max="to" :aria-label="local('年份（负数为公元前）','Year (negative for BCE)')"/><button type="submit">{{local('跳转','Go')}}</button></form></div>
      <input type="range" :min="yearIndex(from)" :max="yearIndex(to)" :value="yearIndex(year)" @input="slider" :aria-label="local('历史年份','Historical year')"/>
      <div class="timeline-labels"><span>{{date(from)}}</span><span>{{date(to)}}</span></div>
      <details><summary>{{local('自定义时间范围（负数为公元前）','Custom range (negative for BCE)')}}</summary><form class="atlas-controls" @submit.prevent="setRange(fromDraft,toDraft)"><label>{{local('起始','From')}} <input v-model.number="fromDraft" type="number" :min="historyMin" :max="historyMax"/></label><label>{{local('结束','To')}} <input v-model.number="toDraft" type="number" :min="historyMin" :max="historyMax"/></label><button type="submit">{{local('应用','Apply')}}</button></form><p v-if="rangeError" role="alert">{{local('请输入有效、递增且非零的整数年份。','Enter valid, increasing, nonzero integer years.')}}</p></details>
    </div>
    <p class="atlas-note">{{mode==='world'?local('等距圆柱投影。底图为 Natural Earth 低分辨率历史副本，版本未核实；缺少南极洲及内洞。边界仅作示意，不用于法律或导航。','Equirectangular projection. Historical low-resolution Natural Earth copy, release unverified; Antarctica and holes omitted. Boundaries are illustrative, not for legal use or navigation.'):local('现代海陆轮廓仅为参照，不显示现代国界。标记不代表疆域，虚线不代表真实路线；未重建历史疆界或史前海岸线。','Modern land outlines are references, without modern borders. Markers are not territories; dashed links are schematic, not actual routes. Historical borders and prehistoric coastlines are not reconstructed.')}}</p><a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener noreferrer">Natural Earth ↗</a>
   </div>
   <aside class="atlas-inspector">
    <form class="atlas-search" role="search" @submit.prevent="searchFirst"><input v-model="query" type="search" :placeholder="mode==='world'?local('搜索国家、地区或 ISO','Find country, region or ISO'):local('搜索文明、遗址、事件','Find civilization, site or event')" :aria-label="local('地图内搜索','Search within atlas')"/><button type="submit">{{local('定位','Locate')}}</button></form>
    <template v-if="mode==='world'"><h2>{{place?display(place.title):local('地理详情','Geographic details')}}</h2><dl v-if="place"><dt>{{local('底图区域','Map region')}}</dt><dd>{{regionInfo[place.region]?local(regionInfo[place.region]![0],regionInfo[place.region]![1]):place.region}}</dd><dt>ISO</dt><dd>{{place.iso==='-99'?local('无有效代码','No valid code'):place.iso}}</dd><dt>{{local('参考经纬度','Reference longitude, latitude')}}</dt><dd>{{coordinate}}</dd><dt>{{local('几何外环','Geometry rings')}}</dt><dd>{{place.ringCount}}</dd></dl><p v-if="place" class="atlas-note">{{local('参考点由最大外环估算，不是首都、国土重心或官方坐标。','Reference point estimated from the largest ring, not capital, centroid or official coordinates.')}}</p><h3>{{local('国家与地区','Countries & regions')}} · {{visiblePlaces.length}}</h3><ul class="atlas-results"><li v-for="p in visiblePlaces" :key="p.id"><button type="button" :class="{active:selectedPlace===p.id}" @click="select(p.id,true)">{{display(p.title)}} <small>{{p.iso==='-99'?'':p.iso}}</small></button></li></ul></template>
    <template v-else-if="layer==='population'"><h2>{{local('全球人口里程碑','World population milestones')}}</h2><p class="atlas-note">{{local('仅离散全球估计，不插值，不代表文明或地区人口。','Discrete global estimates only; no interpolation or regional population totals.')}}</p><dl><template v-for="p in populations" :key="p.year"><dt>{{date(p.year)}}</dt><dd>{{p.millions.toLocaleString()}} {{local('百万人','million')}}</dd></template></dl><a v-if="historyRefs.pop" :href="historyRefs.pop[1]" target="_blank" rel="noopener noreferrer">{{historyRefs.pop[0]}}</a><ul v-if="query" class="atlas-results"><li v-for="r in visibleEvents" :key="r.id"><button type="button" @click="select(r.id,true)">{{display(r.name)}}</button></li></ul></template>
    <template v-else><h2>{{record?display(record.name):local('历史档案','Historical records')}}</h2><template v-if="record"><p class="eyebrow">{{layerLabel(record.kind)}}</p><p>{{display(record.description)}}</p><p>{{period(record.start,record.end)}} · {{display(record.place)}}</p><h3>{{local('相关技术','Related technology')}}</h3><ul><li v-for="id in record.tech" :key="id"><AppLink path="/systems/technology" :query="{node:id}">{{display(technologyById.get(id)?.title)||id}}</AppLink></li></ul><h3>{{local('参考资料','References')}}</h3><ul><li v-for="id in record.refs" :key="id"><a v-if="historyRefs[id]&&validSource(historyRefs[id]![1])" :href="historyRefs[id]![1]" target="_blank" rel="noopener noreferrer">{{historyRefs[id]![0]}} ↗</a><span v-else>{{id}}</span></li></ul></template><h3>{{query?local('检索结果','Search results'):local('同期记录','Records at this time')}} · {{visibleEvents.length}}</h3><ul class="atlas-results"><li v-for="r in visibleEvents" :key="r.id"><button type="button" :class="{active:selectedEvent===r.id}" @click="select(r.id,true)">{{display(r.name)}}<small>{{date(r.start)}}</small></button></li></ul><p v-if="!visibleEvents.length">{{local('暂无已收录记录，不代表历史活动不存在。','No curated records; this does not imply historical inactivity.')}}</p><h3>{{local('文明特征对照','Compare documented civilizations')}}</h3><details v-for="r in shown.filter(r=>r.kind==='civ')" :key="r.id"><summary>{{display(r.name)}}</summary><p>{{display(r.place)}} · {{period(r.start,r.end)}}</p><p>{{display(r.description)}}</p><p>{{local('相关技术','Related technology')}}: {{r.tech.map(id=>display(technologyById.get(id)?.title)||id).join(' / ')||'—'}}</p><ul><li v-for="id in r.refs" :key="id"><a v-if="historyRefs[id]" :href="historyRefs[id]![1]" target="_blank" rel="noopener noreferrer">{{historyRefs[id]![0]}}</a></li></ul></details><p class="atlas-note">{{local('单年事件在所选时间窗内累积显示；区间记录仅在观察期内展示。位置和年代多为近似参考。','Dated events accumulate within the selected window; interval records appear during their observation periods. Locations and dates are mostly approximate references.')}}</p></template>
   </aside>
  </div>
 </section>
</template>
