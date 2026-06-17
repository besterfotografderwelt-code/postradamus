(()=>{var a={};a.id=435,a.ids=[435],a.modules={261:a=>{"use strict";a.exports=require("next/dist/shared/lib/router/utils/app-paths")},846:a=>{"use strict";a.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},3033:a=>{"use strict";a.exports=require("next/dist/server/app-render/work-unit-async-storage.external.js")},3295:a=>{"use strict";a.exports=require("next/dist/server/app-render/after-task-async-storage.external.js")},4870:a=>{"use strict";a.exports=require("next/dist/compiled/next-server/app-route.runtime.prod.js")},5329:(a,b,c)=>{"use strict";c.r(b),c.d(b,{handler:()=>D,patchFetch:()=>C,routeModule:()=>y,serverHooks:()=>B,workAsyncStorage:()=>z,workUnitAsyncStorage:()=>A});var d={};c.r(d),c.d(d,{POST:()=>x});var e=c(5736),f=c(9117),g=c(4044),h=c(9326),i=c(2324),j=c(261),k=c(4290),l=c(5328),m=c(8928),n=c(6595),o=c(3421),p=c(7679),q=c(1681),r=c(3446),s=c(6439),t=c(1356),u=c(641);let v=["blog","instagram_caption","hashtags","reel_ideas","gallery_description","thank_you_email","album_story"],w={blog:"Blogartikel",instagram_caption:"Instagram-Caption",hashtags:"Hashtag-Set",reel_ideas:"Reel-Ideen",gallery_description:"Galeriebeschreibung",thank_you_email:"Dankesmail",album_story:"Album-Story"};async function x(a){var b,c,d;let e;try{e=await a.json()}catch{return u.NextResponse.json({error:"Ung\xfcltige Anfrage."},{status:400})}if(!((b=e).type&&v.includes(b.type)&&b.context?.project?.id&&"number"==typeof b.context.favoriteCount&&Array.isArray(b.context.tags)&&"string"==typeof b.context.extraInstructions))return u.NextResponse.json({error:"Projektkontext oder Inhaltstyp fehlt."},{status:400});let f=process.env.OPENAI_API_KEY;if(!f)return u.NextResponse.json({content:function(a,b){let{project:c,favoriteCount:d,tags:e}=b,f=e.length>0?e.slice(0,3).join(", "):"die vielen kleinen Augenblicke",g=c.coupleName.trim(),h=c.location.trim(),i=g||"dieses Brautpaar",j=g?`${g}${h?`: Hochzeit in ${h}`:""}`:h?`Eine Hochzeit in ${h}`:"Eine Hochzeit in Bildern",k=h?` in ${h}`:"",l=h?` #${h.replace(/[^a-zA-Z]/g,"").toLowerCase()}`:"",m=g?`Liebe ${g}`:"Liebes Brautpaar";return({blog:`# ${j}

Manche Hochzeitstage f\xfchlen sich vom ersten Moment an leicht an. Bei ${i} war genau diese ruhige, pers\xf6nliche Energie sp\xfcrbar und sie hat den ganzen Tag getragen.

## Ein Tag mit eigener Handschrift

Der Stil „${c.style||"pers\xf6nlich und zeitlos"}“ zog sich durch die Feier, ohne inszeniert zu wirken. Besonders ${f} erz\xe4hlen die Geschichte dieses Tages auf eine ehrliche Art.

## Die Momente dazwischen

Neben den gro\xdfen Programmpunkten sind es oft Blicke, Ber\xfchrungen und spontane Reaktionen, die sp\xe4ter wieder mitten in den Tag zur\xfcckf\xfchren. ${d||"Die ausgew\xe4hlten"} Favoriten bilden daf\xfcr den roten Faden.

## Erinnerungen, die bleiben

So entsteht keine blo\xdfe Dokumentation, sondern eine zusammenh\xe4ngende Erinnerung an Menschen, Stimmung und N\xe4he. Genau daf\xfcr lohnt es sich, eine Hochzeit in Bildern vollst\xe4ndig zu erz\xe4hlen.`,instagram_caption:`Ein Hochzeitstag muss nicht laut sein, um lange nachzuklingen.

Bei ${i}${k} waren es vor allem ${f}, die den Tag so pers\xf6nlich gemacht haben. Genau diese ungestellten Augenblicke werden sp\xe4ter zu den Bildern, bei denen man sofort wieder wei\xdf, wie es sich angef\xfchlt hat.

Welcher Moment geh\xf6rt f\xfcr euch unbedingt in jede Hochzeitsreportage?

#hochzeitsfotografie #hochzeitsinspiration #weddingstory${l} #echtemomente`,hashtags:`#hochzeitsfotografie #hochzeitsreportage #hochzeitsinspiration #weddingphotography #weddingstory #brautpaar #hochzeitsbilder #echtemomente #emotionalefotografie #hochzeitsliebe #weddinginspiration #hochzeitsfotograf #storytelling #authentischefotografie #hochzeit2026 #braut2026 #verlobt #heiraten${l} #${"DE"===c.language?"hochzeit":"wedding"}`,reel_ideas:`## 1. Der Tag in 12 Sekunden
Hook: „Ein ganzer Hochzeitstag in 12 Sekunden“
Bildabfolge: Location, Details, Trauung, Paarshooting, Party
Texteinblendung: „So f\xfchlte sich ${h} an“
L\xe4nge: 12–15 Sekunden

## 2. Die leisen Momente
Hook: „Die Bilder, die man am Hochzeitstag selbst kaum bemerkt“
Bildabfolge: H\xe4nde, Blicke, G\xe4ste, Umarmungen
Texteinblendung: „Dazwischen passiert die echte Geschichte“
L\xe4nge: 15–20 Sekunden

## 3. Vom Getting Ready zur Party
Hook: „Von ruhig bis v\xf6llig losgel\xf6st“
Bildabfolge: chronologischer Spannungsbogen
Texteinblendung: Uhrzeiten oder Tagesphasen
L\xe4nge: 18–25 Sekunden

## 4. Favoriten des Fotografen
Hook: „${d||5} Bilder, die ich sofort wieder w\xe4hlen w\xfcrde“
Bildabfolge: ausgew\xe4hlte Favoriten mit kurzen Pausen
Texteinblendung: je Bild ein Grund
L\xe4nge: 15–25 Sekunden

## 5. Eine Hochzeit, drei Gef\xfchle
Hook: „Vorfreude. N\xe4he. Eskalation.“
Bildabfolge: drei klar getrennte Kapitel
Texteinblendung: jeweils ein Wort
L\xe4nge: 10–15 Sekunden`,gallery_description:`${g||"Das Brautpaar"} feierte den Hochzeitstag${k} mit einer Atmosph\xe4re, die ${c.style||"pers\xf6nlich und zeitlos"} wirkte. Die Reportage verbindet die gro\xdfen Stationen des Tages mit den stillen Momenten dazwischen.

Im Mittelpunkt stehen echte Begegnungen, N\xe4he und die Details, die diesen Tag unverwechselbar machen. So bleibt eine Bildgeschichte, die nicht nur zeigt, was passiert ist, sondern wieder sp\xfcrbar macht, wie es war.`,thank_you_email:`Betreff: Danke f\xfcr euer Vertrauen

${m},

vielen Dank, dass ich euren Hochzeitstag${k} begleiten durfte. Es war sch\xf6n zu erleben, wie pers\xf6nlich und stimmig ihr diesen Tag gestaltet habt.

Beim Sichten der Bilder sind bereits viele starke Momente dabei, besonders aus den Bereichen ${f}. Ich freue mich darauf, daraus eure zusammenh\xe4ngende Hochzeitsgeschichte fertigzustellen.

Herzliche Gr\xfc\xdfe
Tobias`,album_story:`## 1. Ankommen
Location, Umgebung und erste Details als ruhiger Einstieg.

## 2. Vorfreude
Getting Ready, Kleidung, H\xe4nde und erwartungsvolle Blicke.

## 3. Begegnung
First Look oder die ersten Reaktionen bei der Trauung.

## 4. Das Versprechen
Zentrale Momente der Trauung, Ringe und Gratulationen.

## 5. N\xe4he
Paarbilder mit einem Wechsel aus ruhigen und lebendigen Motiven.

## 6. Gemeinschaft
Familie, Freunde, Gruppen und spontane Begegnungen.

## 7. Feiern
Dinner, Reden, Lachen und die Energie des Abends.

## 8. Finale
Party, ein starkes Schlussbild und ein ruhiger visueller Ausklang.`})[a]}(e.type,e.context),generator:"demo"});try{let a=await fetch("https://api.openai.com/v1/responses",{method:"POST",headers:{Authorization:`Bearer ${f}`,"Content-Type":"application/json"},body:JSON.stringify({model:process.env.OPENAI_MODEL??"gpt-5.4-mini",input:(c=e.type,d=e.context,["Du bist ein erfahrener Content-Redakteur f\xfcr hochwertige Hochzeitsfotografie.",`Aufgabe: ${w[c]}.`,{blog:"Schreibe einen emotionalen SEO-tauglichen Blogartikel mit Titel, kurzem Einstieg, drei Zwischen\xfcberschriften und einem nat\xfcrlichen Abschluss. Erfinde keine Fakten.",instagram_caption:"Schreibe eine starke Instagram-Caption mit Hook, pers\xf6nlicher Geschichte, kurzem Call-to-Action und 5 passenden Hashtags. Keine Floskeln.",hashtags:"Erstelle 20 relevante Hashtags als eine kopierbare Zeile. Mische lokale, thematische und zielgruppenbezogene Begriffe. Keine extrem generischen Spam-Tags.",reel_ideas:"Entwickle 5 konkrete Reel-Ideen. Pro Idee: Hook, Bildabfolge, Texteinblendung und empfohlene L\xe4nge.",gallery_description:"Schreibe eine hochwertige Galeriebeschreibung in zwei kurzen Abs\xe4tzen, emotional aber nicht kitschig.",thank_you_email:"Schreibe eine pers\xf6nliche Dankesmail an das Hochzeitspaar mit Betreff und nat\xfcrlichem Abschluss. Keine erfundenen Liefertermine.",album_story:"Entwirf eine Album-Story in 8 Kapiteln mit kurzen Titeln und Hinweisen, welche Bildarten jeweils passen."}[c],"Schreibe direkt den verwendbaren Inhalt ohne Vorbemerkung oder Analyse.\n",function({project:a,favoriteCount:b,tags:c,extraInstructions:d}){return[a.coupleName?`Paar: ${a.coupleName}`:"",a.weddingDate?`Datum: ${a.weddingDate}`:"",a.location?`Ort: ${a.location}`:"",`Stil: ${a.style||"hochwertig und authentisch"}`,`Tonalit\xe4t: ${a.tone||"pers\xf6nlich, warm und professionell"}`,`Sprache: ${a.language}`,`Besonderheiten: ${a.specialNotes||"keine zus\xe4tzlichen Angaben"}`,`Auswahl: ${b} Favoriten`,`Bildbereiche: ${c.length>0?c.join(", "):"noch nicht getaggt"}`,d?`Zusatzwunsch: ${d}`:""].filter(Boolean).join("\n")}(d)].join("\n"))}),signal:AbortSignal.timeout(6e4)}),b=await a.json();if(!a.ok){let a=b&&"object"==typeof b&&"error"in b?JSON.stringify(b.error):"OpenAI-Anfrage fehlgeschlagen.";throw Error(a)}let g=b&&"object"==typeof b?"string"==typeof b.output_text?b.output_text.trim():(b.output??[]).flatMap(a=>a.content??[]).filter(a=>"output_text"===a.type&&"string"==typeof a.text).map(a=>a.text?.trim()).filter(Boolean).join("\n\n"):"";if(!g)throw Error("OpenAI hat keinen Text zur\xfcckgegeben.");return u.NextResponse.json({content:g,generator:"openai"})}catch(b){let a=b instanceof Error?b.message:"Generierung fehlgeschlagen.";return u.NextResponse.json({error:a},{status:502})}}let y=new e.AppRouteRouteModule({definition:{kind:f.RouteKind.APP_ROUTE,page:"/api/generate/route",pathname:"/api/generate",filename:"route",bundlePath:"app/api/generate/route"},distDir:".next",relativeProjectDir:"",resolvedPagePath:"/Users/tobiaskostl/.openclaw/workspace/weddingflow-ai/app/api/generate/route.ts",nextConfigOutput:"",userland:d}),{workAsyncStorage:z,workUnitAsyncStorage:A,serverHooks:B}=y;function C(){return(0,g.patchFetch)({workAsyncStorage:z,workUnitAsyncStorage:A})}async function D(a,b,c){var d;let e="/api/generate/route";"/index"===e&&(e="/");let g=await y.prepare(a,b,{srcPage:e,multiZoneDraftMode:!1});if(!g)return b.statusCode=400,b.end("Bad Request"),null==c.waitUntil||c.waitUntil.call(c,Promise.resolve()),null;let{buildId:u,params:v,nextConfig:w,isDraftMode:x,prerenderManifest:z,routerServerContext:A,isOnDemandRevalidate:B,revalidateOnlyGenerated:C,resolvedPathname:D}=g,E=(0,j.normalizeAppPath)(e),F=!!(z.dynamicRoutes[E]||z.routes[D]);if(F&&!x){let a=!!z.routes[D],b=z.dynamicRoutes[E];if(b&&!1===b.fallback&&!a)throw new s.NoFallbackError}let G=null;!F||y.isDev||x||(G="/index"===(G=D)?"/":G);let H=!0===y.isDev||!F,I=F&&!H,J=a.method||"GET",K=(0,i.getTracer)(),L=K.getActiveScopeSpan(),M={params:v,prerenderManifest:z,renderOpts:{experimental:{cacheComponents:!!w.experimental.cacheComponents,authInterrupts:!!w.experimental.authInterrupts},supportsDynamicResponse:H,incrementalCache:(0,h.getRequestMeta)(a,"incrementalCache"),cacheLifeProfiles:null==(d=w.experimental)?void 0:d.cacheLife,isRevalidate:I,waitUntil:c.waitUntil,onClose:a=>{b.on("close",a)},onAfterTaskError:void 0,onInstrumentationRequestError:(b,c,d)=>y.onRequestError(a,b,d,A)},sharedContext:{buildId:u}},N=new k.NodeNextRequest(a),O=new k.NodeNextResponse(b),P=l.NextRequestAdapter.fromNodeNextRequest(N,(0,l.signalFromNodeResponse)(b));try{let d=async c=>y.handle(P,M).finally(()=>{if(!c)return;c.setAttributes({"http.status_code":b.statusCode,"next.rsc":!1});let d=K.getRootSpanAttributes();if(!d)return;if(d.get("next.span_type")!==m.BaseServerSpan.handleRequest)return void console.warn(`Unexpected root span type '${d.get("next.span_type")}'. Please report this Next.js issue https://github.com/vercel/next.js`);let e=d.get("next.route");if(e){let a=`${J} ${e}`;c.setAttributes({"next.route":e,"http.route":e,"next.span_name":a}),c.updateName(a)}else c.updateName(`${J} ${a.url}`)}),g=async g=>{var i,j;let k=async({previousCacheEntry:f})=>{try{if(!(0,h.getRequestMeta)(a,"minimalMode")&&B&&C&&!f)return b.statusCode=404,b.setHeader("x-nextjs-cache","REVALIDATED"),b.end("This page could not be found"),null;let e=await d(g);a.fetchMetrics=M.renderOpts.fetchMetrics;let i=M.renderOpts.pendingWaitUntil;i&&c.waitUntil&&(c.waitUntil(i),i=void 0);let j=M.renderOpts.collectedTags;if(!F)return await (0,o.I)(N,O,e,M.renderOpts.pendingWaitUntil),null;{let a=await e.blob(),b=(0,p.toNodeOutgoingHttpHeaders)(e.headers);j&&(b[r.NEXT_CACHE_TAGS_HEADER]=j),!b["content-type"]&&a.type&&(b["content-type"]=a.type);let c=void 0!==M.renderOpts.collectedRevalidate&&!(M.renderOpts.collectedRevalidate>=r.INFINITE_CACHE)&&M.renderOpts.collectedRevalidate,d=void 0===M.renderOpts.collectedExpire||M.renderOpts.collectedExpire>=r.INFINITE_CACHE?void 0:M.renderOpts.collectedExpire;return{value:{kind:t.CachedRouteKind.APP_ROUTE,status:e.status,body:Buffer.from(await a.arrayBuffer()),headers:b},cacheControl:{revalidate:c,expire:d}}}}catch(b){throw(null==f?void 0:f.isStale)&&await y.onRequestError(a,b,{routerKind:"App Router",routePath:e,routeType:"route",revalidateReason:(0,n.c)({isRevalidate:I,isOnDemandRevalidate:B})},A),b}},l=await y.handleResponse({req:a,nextConfig:w,cacheKey:G,routeKind:f.RouteKind.APP_ROUTE,isFallback:!1,prerenderManifest:z,isRoutePPREnabled:!1,isOnDemandRevalidate:B,revalidateOnlyGenerated:C,responseGenerator:k,waitUntil:c.waitUntil});if(!F)return null;if((null==l||null==(i=l.value)?void 0:i.kind)!==t.CachedRouteKind.APP_ROUTE)throw Object.defineProperty(Error(`Invariant: app-route received invalid cache entry ${null==l||null==(j=l.value)?void 0:j.kind}`),"__NEXT_ERROR_CODE",{value:"E701",enumerable:!1,configurable:!0});(0,h.getRequestMeta)(a,"minimalMode")||b.setHeader("x-nextjs-cache",B?"REVALIDATED":l.isMiss?"MISS":l.isStale?"STALE":"HIT"),x&&b.setHeader("Cache-Control","private, no-cache, no-store, max-age=0, must-revalidate");let m=(0,p.fromNodeOutgoingHttpHeaders)(l.value.headers);return(0,h.getRequestMeta)(a,"minimalMode")&&F||m.delete(r.NEXT_CACHE_TAGS_HEADER),!l.cacheControl||b.getHeader("Cache-Control")||m.get("Cache-Control")||m.set("Cache-Control",(0,q.getCacheControlHeader)(l.cacheControl)),await (0,o.I)(N,O,new Response(l.value.body,{headers:m,status:l.value.status||200})),null};L?await g(L):await K.withPropagatedContext(a.headers,()=>K.trace(m.BaseServerSpan.handleRequest,{spanName:`${J} ${a.url}`,kind:i.SpanKind.SERVER,attributes:{"http.method":J,"http.target":a.url}},g))}catch(b){if(b instanceof s.NoFallbackError||await y.onRequestError(a,b,{routerKind:"App Router",routePath:E,routeType:"route",revalidateReason:(0,n.c)({isRevalidate:I,isOnDemandRevalidate:B})}),F)throw b;return await (0,o.I)(N,O,new Response(null,{status:500})),null}}},6439:a=>{"use strict";a.exports=require("next/dist/shared/lib/no-fallback-error.external")},6487:()=>{},8335:()=>{},9121:a=>{"use strict";a.exports=require("next/dist/server/app-render/action-async-storage.external.js")},9294:a=>{"use strict";a.exports=require("next/dist/server/app-render/work-async-storage.external.js")}};var b=require("../../../webpack-runtime.js");b.C(a);var c=b.X(0,[331,692],()=>b(b.s=5329));module.exports=c})();