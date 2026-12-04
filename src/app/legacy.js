// Normalize only legacy entry URLs; modern hash routes are unchanged.
const routes={tech:'/systems/technology',supply:'/systems/industry',world:'/atlas/world',history:'/atlas/history',rebuild:'/lab/rebuild',scenario:'/lab/future',wiki:'/knowledge'}
export function legacyRoute(search='',hash=''){
 const p=new URLSearchParams(search),old=hash.replace(/^#/,'')
 if(old.startsWith('/'))return null
 const lang=p.get('lang'),article=p.get('article'),domain=p.get('domain'),q=p.get('q'),node=p.get('node')
 let path=Object.hasOwn(routes,old)?routes[old]:undefined,params=new URLSearchParams()
 if(article){path='/knowledge/article/'+encodeURIComponent(article);if(old==='backlinks')params.set('section','incoming');else if(old==='models')params.set('section','models');else if(old.startsWith('knowledge-section-'+article+'-')&&/^\d+$/.test(old.slice(('knowledge-section-'+article+'-').length)))params.set('section','s'+old.slice(('knowledge-section-'+article+'-').length));else if(/^section-\d+$/.test(old)){const i=Number(old.slice(8));params.set('section',i===1?'overview':i===2?'routes':'legacy-'+i)}}
 else if(q){path='/search';params.set('q',q);params.set('kind','article');if(domain)params.set('domain',domain)}
 else if(domain)path='/knowledge/domain/'+encodeURIComponent(domain)
 else if(!path&&node)path='/systems/technology'
 else if(!path&&(lang==='zh'||lang==='en'))path='/'
 if(!path)return null
 if(node&&(path==='/systems/technology'||path==='/systems/industry'))params.set('node',node)
 if(node&&path==='/lab/rebuild')params.set('target',node)
 for(const [key,route] of [['place','/atlas/world'],['event','/atlas/history'],['target','/lab/rebuild']]){const v=p.get(key);if(v&&path===route)params.set(key,v)}
 if(lang==='zh'||lang==='en')params.set('lang',lang)
 return '#'+path+(params.size?'?'+params.toString():'')
}
