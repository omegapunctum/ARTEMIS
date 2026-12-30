(() => {
  'use strict';
  const LAYERS = ['leonardo', 'roman', 'architecture', 'catalog'];
  const calendarBounds = bundle => ({min:bundle.calendar.min_year, max:bundle.calendar.max_year});
  const words = {
    en: {technicalDetails:'Research details',preview:'Public research prototype · user value unvalidated',globe:'Globe',map:'2D map',layers:'Layers',leonardo:'Leonardo',roman:'Roman Empire',architecture:'Architecture references',eleven:'11 selected presences',three:'3 reconstructions',atemporal:'Atemporal · historical applicability unknown',visible:'Visible records',choose:'Choose a record',focus:'Focus map on this record',evidence:'Claims, evidence and uncertainty',raw:'Source-native input and provenance',range:'Range',scrub:'Scrub',from:'From',to:'To',cursor:'Current year CE',routes:'Leonardo chronology is not a travel route; exact routes and historical positions remain unknown.',sources:'Sources',none:'outside dated coverage / no matching record',off:'off',unknown:'Unknown',interval:'Interval collection; records may come from different eras, not simultaneous context.',trace:'Leonardo accumulates from',reference:'Atemporal imported reference. Historical applicability, lifetime and historical position are unknown.',reconstruction:'Approximate scholarly reconstruction; not exact historical borders.',presence:'Source-bounded documented presence; exact historical position and routes unknown.',sourceScope:'Source links do not mean historical claims have been verified. Other historical sources may exist; no reliability score is assigned.',legacy:'Raw export flags are metadata, not historical acceptance or geometry precision.',context:'Present-day reference context; not historical terrain.',error:'Could not complete the view change. The controls show the current view; try again.'},
    ru: {technicalDetails:'Данные для проверки',preview:'Публичный исследовательский прототип · пользовательская ценность не подтверждена',globe:'Глобус',map:'Карта 2D',layers:'Слои',leonardo:'Леонардо',roman:'Римская империя',architecture:'Архитектурные объекты',eleven:'11 выбранных присутствий',three:'3 реконструкции',atemporal:'Вне времени · историческая применимость неизвестна',visible:'Видимые записи',choose:'Выберите запись',focus:'Фокусировать карту на записи',evidence:'Утверждения, доказательства и неопределённость',raw:'Исходные данные и происхождение',range:'Интервал',scrub:'Курсор',from:'От',to:'До',cursor:'Текущий год н. э.',routes:'Хронология Леонардо не является маршрутом; точные маршруты и исторические положения неизвестны.',sources:'Источники',none:'вне временного покрытия / нет подходящих записей',off:'выключен',unknown:'Неизвестно',interval:'Коллекция интервала: записи могут относиться к разным эпохам, а не одновременному контексту.',trace:'След Леонардо накапливается с',reference:'Импортированная опорная запись вне времени. Историческая применимость, время существования и историческое положение неизвестны.',reconstruction:'Приблизительная научная реконструкция; не точные исторические границы.',presence:'Документированное присутствие в пределах источников; точное историческое положение и маршруты неизвестны.',sourceScope:'Связь с источником не означает проверенность исторических утверждений. Могут существовать другие источники; рейтинг достоверности не назначается.',legacy:'Флаги исходного экспорта — метаданные, а не историческое принятие или точность геометрии.',error:'Не удалось завершить смену вида. Кнопки показывают текущий вид; попробуйте снова.'}
  };
  Object.assign(words.en, {amboiseDates: 'Settled in autumn 1516 and died here on 2 May 1519.', amboiseResidence: 'Final residence and work period'});
  Object.assign(words.ru, {amboiseDates: 'Поселился здесь осенью 1516 года и умер 2 мая 1519 года.', amboiseResidence: 'Последнее место проживания и работы Леонардо'});
  Object.assign(words.en,{catalog:'London architecture catalog',catalogPilot:'Selected pilot · 10 objects · London',catalogReference:'Modern reference point. Historical position and lifetime are unknown.',catalogUnverified:'Imported from Wikidata; independent verification has not been performed.',search:'Search names or QID',clearSearch:'Clear search',searchEmpty:'No matching visible records. Clear search or enable another layer.',searchCount:'Matching visible records',coordinate:'Reported longitude / latitude',precision:'Source numeric precision (degrees)',precisionLimit:'Numeric precision is not measurement accuracy. Site extent and historical applicability are unknown.',revision:'Wikidata source revision',wikipedia:'Wikipedia context',searchHint:'Search filters this chooser only; the map and open record remain unchanged.'});
  Object.assign(words.ru,{catalog:'Каталог архитектуры Лондона',catalogPilot:'Пилотный каталог · 10 объектов · Лондон',catalogReference:'Современная опорная точка. Историческое положение и период существования не установлены.',catalogUnverified:'Импортировано из Wikidata; независимая проверка не выполнена.',search:'Поиск по названию или QID',clearSearch:'Очистить поиск',searchEmpty:'Нет подходящих видимых записей. Очистите поиск или включите другой слой.',searchCount:'Найдено видимых записей',coordinate:'Указанные долгота / широта',precision:'Численная точность в источнике (градусы)',precisionLimit:'Численная точность не означает точность измерения. Размер объекта и историческая применимость неизвестны.',revision:'Версия источника Wikidata',wikipedia:'Контекст в Wikipedia',searchHint:'Поиск фильтрует только список; карта и открытая запись остаются прежними.'});
  Object.assign(words.en,{recordDetails:'Record details',sourceRecord:'Technical source record',openSource:'Open source',sourceManifest:'Source manifest · provenance and license',importedStart:'Imported start date',importedConstructionEnd:'Imported construction end',importedEnd:'Imported end date',recordId:'Original record ID',geometryVersion:'Geometry version',durationUnknown:'Duration beyond this documented date is not established.'});
  Object.assign(words.ru,{recordDetails:'Сведения о записи',sourceRecord:'Техническая запись источника',openSource:'Открыть источник',sourceManifest:'Данные источника · происхождение и лицензия',importedStart:'Начальная дата в импорте',importedConstructionEnd:'Окончание строительства в импорте',importedEnd:'Конечная дата в импорте',recordId:'Исходный ID записи',geometryVersion:'Версия геометрии',durationUnknown:'Длительность пребывания за пределами указанной даты не установлена.'});
  Object.assign(words.en,{durationCorpus:'The available sources do not establish the duration of this stay.',durationRange:'Residence interval; continuous day-by-day presence is not established.',license:'License',textUse:'Text / data use',mediaUse:'Media reuse',geometryUse:'Derived geometry use',citationOnly:'Citations and factual claims only',attributedData:'Structured data with attribution',permitted:'Permitted',permissionRequired:'Prohibited without permission',notApplicable:'Not applicable',prohibited:'Prohibited',unresolved:'Unresolved'});
  Object.assign(words.ru,{durationCorpus:'Длительность пребывания не установлена по имеющимся источникам.',durationRange:'Период проживания; непрерывное ежедневное присутствие не установлено.',license:'Лицензия',textUse:'Использование текста / данных',mediaUse:'Повторное использование медиа',geometryUse:'Производная геометрия',citationOnly:'Только ссылки и фактические утверждения',attributedData:'Структурированные данные с атрибуцией',permitted:'Разрешено',permissionRequired:'Запрещено без разрешения',notApplicable:'Неприменимо',prohibited:'Запрещено',unresolved:'Не установлено'});
  const year = (value, fallback, bundle) => /^\d{1,4}$/.test(String(value ?? '')) && Number(value) >= calendarBounds(bundle).min && Number(value) <= calendarBounds(bundle).max ? Number(value) : fallback;
  Object.assign(words.en,{cesenaCandidateContext:'Unverified candidate context follows. The presence claim does not establish surveying.'});
  Object.assign(words.ru,{cesenaCandidateContext:'Ниже — неподтверждённый контекст-кандидат. Утверждение о присутствии не подтверждает проведение изысканий.'});
  Object.assign(words.en,{datedMatches:'Dated matches',unknownContext:'Atemporal reference context',construction:'Construction',completed:'Completed structure',inferredPhase:'Inferred continuity',sourcePhase:'Source-reported',modernAnchor:'Modern reference point; historical position and footprint remain unknown.',temporalEvidence:'Separate temporal evidence',sourceNativeTime:'Source-native time',phaseLimits:'Coverage ends in 1894, not the structure’s existence. Exclusion does not establish historical absence.',transitionYear:'Transition year: both phases may apply within this year.',temporalScope:'Temporal assertions are separately reviewed; the imported Wikidata coordinate claim remains unverified.'});
  Object.assign(words.ru,{datedMatches:'Датированные совпадения',unknownContext:'Опорный контекст вне времени',construction:'Строительство',completed:'Завершённый объект',inferredPhase:'Вывод о непрерывном существовании',sourcePhase:'Сообщается источником',modernAnchor:'Современная опорная точка; историческое положение и контур неизвестны.',temporalEvidence:'Отдельные временные свидетельства',sourceNativeTime:'Датировка в источнике',phaseLimits:'1894 — граница покрытия, а не конец существования объекта. Исключение не доказывает историческое отсутствие.',transitionYear:'Переходный год: в течение года возможны обе фазы.',temporalScope:'Временные утверждения проверяются отдельно; импортированное утверждение Wikidata о координатах не проверено.'});
  const clone = value => JSON.parse(JSON.stringify(value));
  function freeze(value) { if (value && typeof value === 'object' && !Object.isFrozen(value)) { Object.freeze(value); for (const item of Object.values(value)) freeze(item); } return value; }
  // Process the latest event once per frame; events arriving inside a callback
  // still schedule the next frame rather than being lost.
  function frameThrottle(callback, requestFrame = requestAnimationFrame) {
    let pending = false, latest;
    return (...args) => { latest = args; if (pending) return; pending = true; requestFrame(() => { pending = false; callback(...latest); }); };
  }
  // Selection presentation is local; it never enters canonical WorkspaceState.
  function selectionPresentation() {
    let itemId = null, details = false;
    return {
      sync(id) { if (id !== itemId) { itemId = id; details = false; } return {itemId,details}; },
      open() { if (itemId) details = true; },
      summary() { details = false; }
    };
  }
  function summaryAnchor(bundle,item) {
    if (item.kind === 'presence') return placeGroups(bundle,[item])[0]?.coordinates || null;
    if (item.kind === 'reference' || item.kind === 'catalog_reference') {
      return (item.kind === 'reference' ? bundle.architecture : bundle.catalog).references.find(row => row.item_id === item.item_id)?.geometry.coordinates || null;
    }
    return null; // A region has no invented representative historical point.
  }
  function defaults(profile = 'globe') { return {mode:'range',startYear:profile === 'region' ? 91 : 1452,endYear:profile === 'region' ? 105 : 1519,cursorYear:profile === 'region' ? 100 : 1519,traceOriginYear:1452,layers:['leonardo','roman','catalog'],selectedItemId:null,language:'en',presentationView:'globe',camera:{center:[10,15],zoom:.8,pitch:0,bearing:0}}; }
  function architectureTimeRecord(bundle,item) { return bundle.architectureTime?.objects.find(row => row.existing_item_id === item.item_id) || null; }
  function isDatedArchitecture(bundle,item) { return Boolean(architectureTimeRecord(bundle,item)?.phases.length); }
  function matchingPhases(bundle,item,state) {
    const start = state.mode === 'scrub' ? state.cursorYear : state.startYear, end = state.mode === 'scrub' ? state.cursorYear : state.endYear;
    return (architectureTimeRecord(bundle,item)?.phases || []).filter(phase => phase.interval[0] <= end && phase.interval[1] >= start);
  }
  function query(bundle, state) {
    const overlap = (interval, start, end) => interval && interval.start <= end && interval.end >= start;
    return Object.freeze(bundle.registry.filter(item => {
      if (!state.layers.includes(item.layer_id)) return false;
      if (item.layer_id === 'architecture' || item.layer_id === 'catalog') return !isDatedArchitecture(bundle,item) || matchingPhases(bundle,item,state).length > 0;
      if (state.mode === 'range') return overlap(item.interval, state.startYear, state.endYear);
      if (item.layer_id === 'roman') return overlap(item.interval, state.cursorYear, state.cursorYear);
      return state.cursorYear >= state.traceOriginYear && overlap(item.interval, state.traceOriginYear, state.cursorYear);
    }));
  }
  function resolveSelection(bundle, value) {
    return bundle.registry.find(item => item.item_id === value || item.presence_id === value || item.event_item_id === value || item.original_id === value || (Array.isArray(item.aliases) && item.aliases.includes(value)))?.item_id || null;
  }
  function normalizeState(bundle, input, fallback = defaults()) {
    const state = {...clone(fallback),...clone(input)};
    state.mode = state.mode === 'scrub' ? 'scrub' : 'range';
    state.startYear = year(state.startYear, fallback.startYear,bundle); state.endYear = year(state.endYear, fallback.endYear,bundle);
    if (state.startYear > state.endYear) [state.startYear,state.endYear] = [state.endYear,state.startYear];
    state.cursorYear = year(state.cursorYear, fallback.cursorYear,bundle);
    state.traceOriginYear = year(state.traceOriginYear,1452,bundle); if (state.traceOriginYear < 1452) state.traceOriginYear = 1452;
    state.layers = Array.isArray(state.layers) ? LAYERS.filter(layer => state.layers.includes(layer)) : [...fallback.layers];
    state.language = state.language === 'ru' ? 'ru' : 'en'; state.presentationView = state.presentationView === 'map' ? 'map' : 'globe';
    const camera = state.camera || {}, finite = (value,min,max,other) => typeof value === 'number' && Number.isFinite(value) && value >= min && value <= max ? value : other;
    state.camera = {center:[finite(camera.center?.[0],-180,180,fallback.camera.center[0]),finite(camera.center?.[1],-90,90,fallback.camera.center[1])],zoom:finite(camera.zoom,0,20,fallback.camera.zoom),pitch:finite(camera.pitch,0,85,fallback.camera.pitch),bearing:finite(camera.bearing,-180,180,fallback.camera.bearing)};
    state.selectedItemId = resolveSelection(bundle,state.selectedItemId);
    if (!query(bundle,state).some(item => item.item_id === state.selectedItemId)) state.selectedItemId = null;
    return state;
  }
  function parseUrl(bundle, href, profile = 'globe') {
    const params = new URL(href).searchParams, base = defaults(profile), requested = {};
    requested.mode = params.get('mode') || 'range';
    requested.startYear = year(params.get('start'),base.startYear,bundle); requested.endYear = year(params.get('end'),base.endYear,bundle);
    requested.cursorYear = year(params.get('at'),base.cursorYear,bundle); requested.traceOriginYear = year(params.get('from'),1452,bundle);
    if (params.has('layers')) {
      const layers = params.get('layers').split(',');
      // Existing isolated semantic layer IDs are translated by their entry profile.
      requested.layers = layers.every(value => LAYERS.includes(value)) || !params.get('layers') ? layers : base.layers;
    }
    const preset = bundle.roman.versions.find(version => version.preset_id === params.get('time'));
    if (preset) { requested.mode = 'range'; requested.startYear = preset.interval.start; requested.endYear = preset.interval.end; }
    requested.selectedItemId = params.get('presence') || params.get('item');
    requested.language = params.get('lang'); requested.presentationView = params.get('view');
    const centerParts = params.get('center')?.split(','), center = centerParts?.map(Number);
    if (center?.length === 2 && center.every(Number.isFinite) && centerParts.every(part => part.trim() !== '')) requested.camera = {...base.camera,center};
    for (const key of ['zoom','pitch','bearing']) if (params.has(key) && params.get(key).trim() !== '') { requested.camera ||= clone(base.camera); requested.camera[key] = Number(params.get(key)); }
    return normalizeState(bundle,requested,base);
  }
  function stateUrl(href, state, bundle) {
    const url = new URL(href), params = url.searchParams;
    for (const key of ['time','stop','presence','item','mode','start','end','from','at','layers','lang','view','center','zoom','pitch','bearing']) params.delete(key);
    params.set('mode',state.mode); params.set('start',state.startYear); params.set('end',state.endYear);
    params.set('from',state.traceOriginYear); params.set('at',state.cursorYear);
    params.set('layers',state.layers.join(',')); params.set('lang',state.language); params.set('view',state.presentationView);
    if (state.selectedItemId) { params.set('item',state.selectedItemId); const selected = bundle.registry.find(item => item.item_id === state.selectedItemId); if (selected?.presence_id) params.set('presence',selected.presence_id); }
    // Renderer-local camera values round-trip exactly; these are not historical coordinates.
    params.set('center',state.camera.center.join(','));
    for (const key of ['zoom','pitch','bearing']) params.set(key,state.camera[key]);
    return url;
  }
  // Application WorkspaceState coordinates native inputs. It is not a migrated
  // canonical ExplorerState v1 and does not rewrite the retained input states.
  function placeGroups(bundle, items) {
    const visible = new Set(items.filter(item => item.kind === 'presence').map(item => item.item_id)), groups = new Map();
    for (const presence of bundle.leonardo.lifePath.presences) {
      if (!visible.has(presence.presence_item_id)) continue;
      if (!groups.has(presence.place_ref)) groups.set(presence.place_ref,{place_ref:presence.place_ref,label:presence.place_label,coordinates:presence.coordinates,presences:[]});
      groups.get(presence.place_ref).presences.push(presence);
    }
    return freeze([...groups.values()].map(group => ({...group,presences:group.presences.sort((a,b) => a.index-b.index)})));
  }
  function placeChoice(group, state) {
    return group.presences.find(item => item.presence_item_id === state.selectedItemId)
      || (state.mode === 'scrub' ? group.presences.at(-1) : group.presences[0]);
  }
  function presentationEmphasis(bundle, items, state) {
    const visible = new Set(items.map(item => item.item_id));
    const presences = bundle.leonardo.lifePath.presences.filter(item => visible.has(item.presence_item_id)).sort((a,b) => a.index-b.index);
    const selected = presences.find(item => item.presence_item_id === state.selectedItemId), current = state.mode === 'scrub' ? presences.at(-1) : null;
    const episode = selected || current;
    const incoming = episode && bundle.leonardo.lifePath.transitions.find(transition => transition.to_presence_ref === episode.presence_id && presences.some(presence => presence.presence_id === transition.from_presence_ref));
    return freeze({selectedPresence:selected?.presence_id || null,currentPresence:current?.presence_id || null,selectedPlace:selected?.place_ref || null,currentPlace:current?.place_ref || null,transitions:bundle.leonardo.lifePath.transitions.map(transition => ({id:transition.transition_id,emphasis:episode && (incoming ? transition === incoming : transition.from_presence_ref === episode.presence_id) ? selected ? 2 : 1 : 0}))});
  }
  function featuresFor(bundle, items) {
    const features = [], visible = new Set(items.map(item => item.item_id));
    for (const group of placeGroups(bundle,items)) if (group.coordinates) features.push({type:'Feature',id:`place-anchor:${group.place_ref}`,geometry:{type:'Point',coordinates:group.coordinates},properties:{item_id:group.presences[0].presence_item_id,place_ref:group.place_ref,layer_id:'leonardo',kind:'presence',episode_count:group.presences.length,presence_item_ids:JSON.stringify(group.presences.map(item => item.presence_item_id))}});
    for (const item of items) {
      if (item.kind === 'presence') {
        continue; // One fixed Place anchor; all Presence identities remain selectable.
      } else if (item.kind === 'reference' || item.kind === 'catalog_reference') {
        const reference = (item.kind === 'reference' ? bundle.architecture : bundle.catalog).references.find(value => value.item_id === item.item_id);
        features.push({type:'Feature',id:item.item_id,geometry:reference.geometry,properties:{item_id:item.item_id,layer_id:item.layer_id,kind:item.kind}});
      } else {
        const version = bundle.roman.versions.find(value => value.item_id === item.item_id);
        for (const primitive of version.globe.primitives) {
          if (primitive.item_id !== item.item_id) continue;
          const type = {cartographic_polygon:'Polygon',cartographic_multipolygon:'MultiPolygon',point_anchor:'Point',cartographic_line:'LineString'}[primitive.primitive_kind];
          if (!type) throw Error(`Unsupported native primitive: ${primitive.primitive_kind}`);
          features.push({type:'Feature',id:primitive.primitive_id,geometry:{type,coordinates:primitive.coordinates},properties:{item_id:item.item_id,layer_id:item.layer_id,kind:item.kind,geometry_ref:primitive.geometry_ref || item.geometry_version_ref,native_start:item.interval.start,native_end:item.interval.end}});
        }
      }
    }
    if (bundle.leonardo.lifePath.route_policy?.chronological_connector_permitted === true) {
      const presences = new Map(bundle.leonardo.lifePath.presences.map(item => [item.presence_id,item]));
      for (const transition of bundle.leonardo.lifePath.transitions) {
        const from = presences.get(transition.from_presence_ref), to = presences.get(transition.to_presence_ref);
        if (from && to && visible.has(from.presence_item_id) && visible.has(to.presence_item_id) && from.coordinates && to.coordinates) features.push({type:'Feature',id:transition.transition_id,geometry:{type:'LineString',coordinates:[from.coordinates,to.coordinates]},properties:{kind:'chronology',layer_id:'leonardo',route_geometry:null}});
      }
    }
    // Technical renderer key binds native tile IDs to presentation feature state.
    // Native input/item IDs and geometry are retained; source objects are not mutated.
    return {type:'FeatureCollection',features:features.map(feature => ({...feature,properties:{...feature.properties,render_key:feature.id}}))};
  }
  function chronologyCues(bundle,items,state) {
    const emphasis = presentationEmphasis(bundle,items,state);
    return freeze(featuresFor(bundle,items).features.filter(feature => feature.properties.kind === 'chronology').filter(feature => JSON.stringify(feature.geometry.coordinates[0]) !== JSON.stringify(feature.geometry.coordinates[1])).map(feature => ({id:feature.id,coordinates:feature.geometry.coordinates,midpoint:[(feature.geometry.coordinates[0][0]+feature.geometry.coordinates[1][0])/2,(feature.geometry.coordinates[0][1]+feature.geometry.coordinates[1][1])/2],emphasis:emphasis.transitions.find(transition => transition.id === feature.id)?.emphasis || 0,renderer_only:true,route_geometry:null})));
  }
  // Reuse the phone captions for search and reader presentation only.
  const russianEpisodes = freeze({
    'presence-leonardo-vinci-birth-1452':['Винчи','15 апреля 1452','Здесь родился Леонардо.'],
    'presence-leonardo-florence-st-luke-1472':['Флоренция','1472','Леонардо записан в братство художников Святого Луки.'],
    'presence-leonardo-milan-altarpiece-contract-1483':['Милан','25 апреля 1483','Этим днём датирован договор на алтарный образ для Сан-Франческо-Гранде.'],
    'presence-rimini-1502-08-08':['Римини','8 августа 1502','Леонардо датировал запись о своём наблюдении в Римини.'],
    'presence-cesena-1502-08-10':['Чезена','10 августа 1502','Есть свидетельство пребывания Леонардо. Его участие в съёмке местности требует подтверждения.'],
    'presence-cesenatico-1502-09-06':['Чезенатико','6 сентября 1502','Леонардо сделал запись о порте.'],
    'presence-imola-autumn-1502':['Имола','Осень 1502','С этим местом связана работа Леонардо над картой Имолы.'],
    'presence-leonardo-florence-second-period-1503':['Флоренция','1503','Леонардо вновь работал во Флоренции.'],
    'presence-leonardo-milan-ms-f-1508-09-12':['Милан','12 сентября 1508','Леонардо начал рукопись F.'],
    'presence-leonardo-rome-belvedere-1513-1516':['Рим','1513–1516','Леонардо жил в Риме. Его работа в Бельведере относится примерно к 1514 году.'],
    'presence-leonardo-amboise-clos-luce-1516-1519':['Кло-Люсе, Амбуаз','Осень 1516 — 2 мая 1519','Здесь Леонардо жил и работал в последние годы жизни.']
  });
  function recordLabel(item, language) {
    if (item.kind === 'presence' && language === 'ru') return russianEpisodes[item.presence_id]?.[0] || item.label;
    if (item.kind !== 'catalog_reference') return item.label;
    const labels = item.labels || {}, preferred = labels[language];
    if (preferred) return preferred;
    const fallback = labels.en ? 'en' : Object.keys(labels).sort()[0];
    return fallback ? `${labels[fallback]} (${fallback})` : item.label;
  }
  function intervalLabel({start,end}) { return start === end ? String(start) : `${start}–${end}`; }
  function placePreview(group, registry, language) {
    // Use the visible calendar intervals, never a span across separate visits.
    const episodes = group.presences.map(p => registry.get(p.presence_item_id));
    const dates = episodes.map(item => intervalLabel(item.interval));
    return {name:recordLabel(episodes[0],language),dates:dates.join(' · ')};
  }
  function searchKey(value) { return String(value ?? '').normalize('NFKC').toLocaleLowerCase('und'); }
  function chooserItems(bundle, items, search) {
    const needle = searchKey(search).trim(); if (!needle) return items;
    return items.filter(item => {
      const original = item.kind === 'reference' ? bundle.architecture.references.find(value => value.item_id === item.item_id)?.raw_feature.properties : null;
      const aliases = [...(Array.isArray(item.aliases) ? item.aliases : []),...Object.values(item.localized_aliases || {}).flat()];
      return [item.label,russianEpisodes[item.presence_id]?.[0],item.qid,...Object.values(item.labels || {}),...aliases,original?.name_en,original?.name_ru].some(value => searchKey(value).includes(needle));
    });
  }
  function contextualEvent(bundle,selected,state) {
    const packet = bundle.amboiseContext;
    if (!packet || selected?.presence_id !== packet.residence_ref) return null;
    if (state.queryResolution && state.queryResolution !== 'year') throw new Error('Amboise only supports year queries');
    return (state.mode === 'scrub' ? state.cursorYear === 1518 : state.startYear <= 1518 && state.endYear >= 1518) ? packet : null;
  }
  const helpers = Object.freeze({contextualEvent,calendarBounds,architectureTimeRecord,isDatedArchitecture,matchingPhases,recordLabel,placePreview,searchKey,chooserItems,defaults,query,resolveSelection,normalizeState,parseUrl,stateUrl,featuresFor,placeGroups,placeChoice,presentationEmphasis,chronologyCues,freeze,frameThrottle,selectionPresentation,summaryAnchor});
  if (typeof module !== 'undefined' && module.exports) module.exports = helpers;
  if (typeof document === 'undefined') return;
  const runtime = {bundle:null,state:null,registry:null,visibleItems:[],map:null,readerOnly:false,ready:false,meta:null,placeMarkers:new Map(),chronologyMarkers:new Map(),search:''};
  window.__ARTEMIS_EXPLORER = Object.freeze({get bundle(){return runtime.bundle;},get state(){return runtime.state;},get registry(){return runtime.bundle?.registry;},get visibleItems(){return runtime.visibleItems;},get placeGroups(){return runtime.bundle ? placeGroups(runtime.bundle,runtime.visibleItems) : [];},get map(){return runtime.map;},get ready(){return runtime.ready;},get meta(){return runtime.meta;},query:state => query(runtime.bundle,state || runtime.state)});
  const byId = id => document.getElementById(id), text = (id,value) => { byId(id).textContent = value; }, t = key => words[runtime.state?.language || 'en'][key] || key;
  let renderedSelection = null, restoringCamera = false, recordSignature = '', mobile = null, desktop = null;
  const selectionUI = selectionPresentation();
  let selectionPopup = null, summarySignature = '', clickAnchor = null;
  function node(tag, value, className = '') { const element = document.createElement(tag); element.textContent = value ?? ''; if (className) element.className = className; return element; }
  const pendingJson = new WeakMap(), boundDisclosures = new WeakSet();
  const inspectData = new URL(location.href).searchParams.get('inspectData') === '1';
  function inputJson(host,value) {
    if (!inspectData) return;
    const pre = node('pre',''), disclosure = host.closest('details'); host.append(pre);
    if (!disclosure || disclosure.open) { pre.textContent = JSON.stringify(value,null,2); return; }
    // Keep the source value intact; formatting a large native Region input is
    // needed only when the user opens this disclosure.
    pre.dataset.jsonPending = 'true'; pendingJson.set(pre,value);
    if (!boundDisclosures.has(disclosure)) {
      boundDisclosures.add(disclosure);
      disclosure.addEventListener('toggle',() => { if (!disclosure.open) return; for (const target of disclosure.querySelectorAll('pre[data-json-pending]')) { target.textContent = JSON.stringify(pendingJson.get(target),null,2); pendingJson.delete(target); delete target.dataset.jsonPending; } });
    }
  }
  function safeLink(value) { try { const url = new URL(value,location.href); return ['https:','http:'].includes(url.protocol) ? url.href : null; } catch (_) { return null; } }
  function layout() {
    paintRange();
    const style = document.documentElement.style;
    const values = {'--header-bottom':Math.ceil(byId('workspace-header').getBoundingClientRect().bottom),'--dock-height':Math.ceil(byId('time-dock').getBoundingClientRect().height),'--attribution-height':Math.ceil(byId('attribution').getBoundingClientRect().height)};
    for (const [key,value] of Object.entries(values)) if (style.getPropertyValue(key) !== `${value}px`) style.setProperty(key,`${value}px`);
  }
  function history(mode = 'push') { window.history[mode === 'replace' ? 'replaceState' : 'pushState']({artemisExplorer:true},'',stateUrl(location.href,runtime.state,runtime.bundle)); }
  function sourceRecord(item) {
    const bundle = runtime.bundle;
    if (item.kind === 'reference') return bundle.architecture.references.find(value => value.item_id === item.item_id);
    if (item.kind === 'catalog_reference') return bundle.catalog.references.find(value => value.item_id === item.item_id);
    if (item.kind === 'region') return {version:bundle.roman.versions.find(value => value.item_id === item.item_id),record:bundle.roman.knowledge.records.find(value => value.item_id === item.item_id)};
    const presence = bundle.leonardo.lifePath.presences.find(value => value.presence_item_id === item.item_id);
    const record = bundle.leonardo.knowledge.records.find(value => value.item_id === presence.event_item_id) || presence;
    return {presence,record};
  }
  function sourcesFor(input) { return input.sources || input.record?.sources || input.presence?.sources || []; }
  function inspectEpisode(itemId) {
    selectItem(itemId);
    selectionUI.open();
    renderInspector();
    byId('selection-title').focus({preventScroll:true});
  }
  function renderEpisodeChoices(selected) {
    const host = byId('place-episodes'), group = selected?.kind === 'presence' ? placeGroups(runtime.bundle,runtime.visibleItems).find(value => value.presences.some(presence => presence.presence_item_id === selected.item_id)) : null;
    host.hidden = !group || group.presences.length < 2;
    if (host.hidden) { delete host.dataset.signature; host.replaceChildren(); return; }
    const signature = `${runtime.state.language}|${selected.item_id}|${group.presences.map(item => item.presence_item_id).join('|')}`;
    if (host.dataset.signature === signature) return;
    const position = group.presences.findIndex(item => item.presence_item_id === selected.item_id) + 1;
    const count = group.presences.length;
    const heading = runtime.state.language === 'ru' ? `Эпизод в этом месте · ${position} из ${count}` : `Episode at this place · ${position} of ${count}`;
    host.dataset.signature = signature; host.replaceChildren(node('span',heading));
    host.setAttribute('role','group');
    host.setAttribute('aria-label',`${recordLabel(selected,runtime.state.language)} · ${heading}`);
    for (const presence of group.presences) {
      const button = node('button',presence.temporal.source_native?.length < 25 ? presence.temporal.source_native : `${presence.temporal.start} — ${presence.temporal.end}`);
      button.type = 'button'; button.dataset.presenceItemId = presence.presence_item_id; button.setAttribute('aria-pressed',String(presence.presence_item_id === selected.item_id));
      button.addEventListener('click',() => inspectEpisode(presence.presence_item_id)); host.append(button);
    }
  }
  function renderEpisodeNeighbors(selected) {
    const host = byId('episode-neighbors');
    const ru = runtime.state.language === 'ru';
    const path = runtime.bundle.leonardo.lifePath;
    const neighbors = [];
    if (selected.kind === 'presence' && path.route_policy?.chronological_connector_permitted) {
      const emphasis = presentationEmphasis(runtime.bundle,runtime.visibleItems,runtime.state);
      const highlighted = emphasis.transitions.find(edge => edge.emphasis > 0)?.id;
      for (const transition of path.transitions) {
        const earlier = transition.to_presence_ref === selected.presence_id;
        if (!earlier && transition.from_presence_ref !== selected.presence_id) continue;
        const ref = earlier ? transition.from_presence_ref : transition.to_presence_ref;
        const item = runtime.visibleItems.find(record => record.presence_id === ref);
        if (item) neighbors.push({item, earlier, highlighted:!runtime.readerOnly && transition.transition_id === highlighted});
      }
    }
    const signature = JSON.stringify([selected.item_id, ru, neighbors.map(({item, highlighted}) => [item.item_id, highlighted])]);
    if (host.dataset.signature === signature) return;
    host.dataset.signature = signature;
    host.hidden = !neighbors.length;
    host.replaceChildren();
    if (host.hidden) return;
    const heading = ru ? 'Соседние записи' : 'Adjacent records';
    host.setAttribute('aria-label',heading);
    host.append(node('h3',heading));
    for (const {item, earlier, highlighted} of neighbors) {
      const direction = earlier ? (ru ? 'Ранее' : 'Earlier') : (ru ? 'Позднее' : 'Later');
      const date = item.interval.start === item.interval.end ? item.interval.start : `${item.interval.start}–${item.interval.end}`;
      const button = node('button','');
      button.type = 'button';
      const label = recordLabel(item,runtime.state.language);
      button.append(node('span',direction),node('strong',`${label} · ${date}`));
      if (highlighted) {
        button.className = 'highlighted-neighbor';
        const hint = ru ? 'Выделено на карте' : 'Highlighted on map';
        button.title = hint;
        button.setAttribute('aria-label',`${direction} · ${label} · ${date}. ${hint}`);
      }
      button.addEventListener('click',() => inspectEpisode(item.item_id));
      host.append(button);
    }
  }
  function clearSummary() {
    selectionPopup?.remove(); selectionPopup = null; summarySignature = '';
    byId('selection-summary').replaceChildren(); byId('selection-summary').hidden = true;
  }
  function selectionTitle(selected,input) { return selected.kind === 'reference' ? input.raw_feature.properties[`name_${runtime.state.language}`] || selected.label : recordLabel(selected,runtime.state.language); }
  function phaseSummary(selected) {
    const phases = matchingPhases(runtime.bundle,selected,runtime.state);
    if (!phases.length) return t('unknownContext');
    return phases.map(phase => `${t(phase.kind)} · ${phase.interval.join('–')} · ${t(phase.support === 'inferred' ? 'inferredPhase' : 'sourcePhase')}`).join(' / ');
  }
  function temporalSourceSummary(selected) {
    // Presentation labels only: dates remain the accepted source expressions,
    // never the year-level query bounds or an inferred lifetime.
    const labels = {
      'c:tower-start':['Construction start','Начало строительства'],
      'c:tower-final-works':['Finishing work complete','Завершение отделочных работ'],
      'c:tower-opening':['Opening','Открытие'],
      'c:monument-start':['Construction start','Начало строительства'],
      'c:monument-complete':['Completion','Завершение строительства'],
      'c:monument-opening':['Opening','Открытие'],
      'c:banquet-build':['Construction (London Museum)','Строительство (London Museum)'],
      'c:banquet-complete':['Completion (HRP)','Завершение (HRP)'],
      'c:banquet-alternative':['Construction (Historic England)','Строительство (Historic England)']
    };
    return runtime.bundle.architectureTime.claims.filter(claim => claim.subject_id === selected.item_id && labels[claim.id]).map(claim => `${labels[claim.id][runtime.state.language === 'ru' ? 1 : 0]}: ${claim.source_native_expression || claim.time.value}`).join(' · ');
  }
  function temporalFacts(selected,host) {
    const packet = runtime.bundle.architectureTime, record = architectureTimeRecord(runtime.bundle,selected);
    if (!record) return;
    host.append(node('p',phaseSummary(selected)),node('p',t('temporalScope')),node('p',t('phaseLimits')));
    const phases = matchingPhases(runtime.bundle,selected,runtime.state);
    if (runtime.state.mode === 'scrub' && phases.length > 1) host.append(node('p',t('transitionYear')));
    for (const conflict of packet.conflicts.filter(row => row.subject_id === selected.item_id)) {
      host.append(node('p',`${t('unresolved')}: ${conflict.reason}`));
    }
  }
  function temporalDetails(selected,host) {
    const packet = runtime.bundle.architectureTime, record = architectureTimeRecord(runtime.bundle,selected);
    if (!record) return;
    host.append(node('h3',t('temporalEvidence')),node('p',record.subject_scope));
    for (const claim of packet.claims.filter(row => row.subject_id === selected.item_id)) {
      const entry = node('article','','source-entry'); entry.append(node('p',claim.statement));
      if (claim.time) entry.append(node('p',`${t('sourceNativeTime')}: ${claim.source_native_expression || claim.time.value || `${claim.time.start}–${claim.time.end}`} · ${claim.time.precision}`));
      for (const eid of claim.evidence_link_ids) {
        const evidence = packet.evidence_links.find(row => row.id === eid), source = packet.sources.find(row => row.id === evidence.source_id), link = node('a',`${source.publisher} · ${source.title}`);
        const href = safeLink(source.url); if (href) { link.href = href; link.target = '_blank'; link.rel = 'noopener noreferrer'; entry.append(link); }
        entry.append(node('p',evidence.locator),node('p',source.rights.reuse));
      }
      host.append(entry);
    }
    for (const inference of packet.inferences.filter(row => row.subject_id === selected.item_id && row.admission !== 'withheld_conflict')) {
      host.append(node('h4',t('inferredPhase')),node('p',inference.statement),node('p',inference.rule));
      for (const limit of inference.limitations) host.append(node('p',limit));
    }
    technicalJson(host,{record,claims:packet.claims.filter(row => row.subject_id === selected.item_id),inferences:packet.inferences.filter(row => row.subject_id === selected.item_id),conflicts:packet.conflicts.filter(row => row.subject_id === selected.item_id)},'temporal-record');
  }
  function selectionScope(selected) { if (architectureTimeRecord(runtime.bundle,selected)) return t('modernAnchor'); return t(selected.kind === 'catalog_reference' ? 'catalogReference' : selected.kind === 'reference' ? 'reference' : selected.kind === 'region' ? 'reconstruction' : 'presence'); }
  function renderPhoneSummary(selected) {
    const signature = JSON.stringify(['phone', selected.item_id, runtime.state.language, selected.kind]);
    if (summarySignature === signature) return;
    const focusId = document.activeElement?.closest('.selection-card') ? document.activeElement.id : null;
    clearSummary(); summarySignature = signature;
    const input = sourceRecord(selected), ru = runtime.state.language === 'ru';
    const episode = selected.kind === 'presence' ? input.presence : null;
    const caption = ru && episode && russianEpisodes[episode.presence_id];
    const card = node('article','','selection-card phone-selection');
    card.id = 'selection-card';
    const open = node('button','','phone-selection-open');
    open.id = 'open-details'; open.type = 'button'; open.setAttribute('aria-controls','inspector');
    const title = node('strong',caption?.[0] || selectionTitle(selected,input)); title.id = 'summary-title';
    open.append(title);
    const time = episode?.temporal || selected.interval;
    const date = caption?.[1] || (time && (time.source_native || (time.start === time.end ? time.start : time.start + '–' + time.end)));
    if (date) open.append(node('span',date,'phone-date'));
    else if (architectureTimeRecord(runtime.bundle,selected)) open.append(node('span',temporalSourceSummary(selected),'phone-activity'));
    let description = caption?.[2] || episode?.short_description;
    if (!caption && episode?.event_ref === 'event-leonardo-cesena-survey') description = 'Leonardo’s presence is documented. His surveying activity remains unconfirmed.';
    if (description) open.append(node('span',description,'phone-activity'));
    open.title = ru ? 'Открыть подробности' : 'Open details';
    open.addEventListener('click',() => { selectionUI.open(); renderInspector(); byId('selection-title').focus({preventScroll:true}); });
    const close = node('button','×'); close.id = 'close-summary'; close.type = 'button';
    close.setAttribute('aria-label',ru ? 'Снять выбор' : 'Clear selection');
    close.addEventListener('click',() => { selectItem(null); focusSelectionOrigin(); });
    card.append(open,close);
    byId('selection-summary').append(card); byId('selection-summary').hidden = false;
    if (focusId) byId(focusId)?.focus({preventScroll:true});
  }
  function renderSummary(selected) {
    if (selected && mobile?.isCompact?.() && (runtime.ready || runtime.readerOnly)) return renderPhoneSummary(selected);
    if (!runtime.ready || !selected) { clearSummary(); return; }
    const point = summaryAnchor(runtime.bundle,selected) || (clickAnchor?.itemId === selected.item_id ? clickAnchor.coordinates : null);
    const projected = point ? runtime.map.project(point) : null, canvas = runtime.map.getCanvas();
    const headerBottom = byId('workspace-header').getBoundingClientRect().bottom, dockTop = byId('time-dock').getBoundingClientRect().top;
    const center = runtime.map.getCenter(), radians = value => value*Math.PI/180;
    const facing = !point || runtime.state.presentationView !== 'globe' || Math.sin(radians(center.lat))*Math.sin(radians(point[1])) + Math.cos(radians(center.lat))*Math.cos(radians(point[1]))*Math.cos(radians(center.lng-point[0])) > 0;
    const room = projected ? Math.max(projected.y-headerBottom-30,dockTop-projected.y-30) : 0;
    const anchored = projected && room >= 160 && facing && projected.x >= 12 && projected.x <= canvas.clientWidth-12 && projected.y >= headerBottom+20 && projected.y <= dockTop-20;
    const signature = `${selected.item_id}|${runtime.state.language}|${runtime.state.mode}|${runtime.state.startYear}|${runtime.state.endYear}|${runtime.state.cursorYear}|${JSON.stringify(clickAnchor)}|${Boolean(anchored)}|${Math.round(projected?.x || 0)}|${Math.round(projected?.y || 0)}|${canvas.clientWidth}|${canvas.clientHeight}`;
    if (summarySignature === signature) return;
    const focusId = document.activeElement?.closest('.selection-card') ? document.activeElement.id : null;
    clearSummary(); summarySignature = signature;
    const ru = runtime.state.language === 'ru', input = sourceRecord(selected), card = node('article','','selection-card');
    card.id = 'selection-card'; card.setAttribute('aria-label',ru ? 'Выбранная запись' : 'Selected record');
    const heading = node('div','','selection-card-heading'), title = node('h2',selectionTitle(selected,input)), close = node('button','×');
    title.id = 'summary-title'; close.id = 'close-summary'; close.type = 'button'; close.setAttribute('aria-label',ru ? 'Снять выбор' : 'Clear selection');
    close.addEventListener('click',() => { selectItem(null); focusSelectionOrigin(); }); heading.append(title,close); card.append(heading);
    card.append(node('p',`${t(selected.layer_id)} · ${selected.kind === 'presence' ? input.presence.temporal.source_native || (input.presence.temporal.start === input.presence.temporal.end ? input.presence.temporal.start : `${input.presence.temporal.start}–${input.presence.temporal.end}`) : selected.interval ? `${selected.interval.start}–${selected.interval.end} ${ru ? 'н. э.' : 'CE'}` : architectureTimeRecord(runtime.bundle,selected) ? phaseSummary(selected) : t('atemporal')}`,'summary-meta'));
    card.append(node('p',selectionScope(selected),'summary-scope'));
    if (architectureTimeRecord(runtime.bundle,selected)?.conflict_ids.length) card.append(node('p',runtime.state.language === 'ru' ? 'Даты источников расходятся; временные фазы не установлены.' : 'Source dates conflict; temporal phases are withheld.','summary-scope'));
    if (architectureTimeRecord(runtime.bundle,selected)) card.append(node('p',`${t('sourceNativeTime')}: ${temporalSourceSummary(selected)}`,'summary-scope'),node('p',t('phaseLimits'),'summary-scope'));
    if (runtime.state.mode === 'scrub' && matchingPhases(runtime.bundle,selected,runtime.state).length > 1) card.append(node('p',t('transitionYear'),'summary-scope'));
    if (selected.kind === 'catalog_reference' && !architectureTimeRecord(runtime.bundle,selected)) card.append(node('p',t('catalogUnverified'),'summary-scope'));
    if (selected.kind === 'presence') {
      const key = {not_established_beyond_source_anchor:'durationUnknown',not_established_in_current_corpus:'durationCorpus',range_not_continuous_position:'durationRange'}[input.presence.duration_status];
      card.append(node('p',key ? t(key) : input.presence.duration_status,'summary-scope'));
      if (input.presence.event_ref === 'event-leonardo-cesena-survey') { card.append(node('p',t('cesenaCandidateContext'),'summary-scope')); card.append(node('p',input.presence.short_description || '')); }
    }
    const details = node('button',ru ? 'Подробнее' : 'Details'); details.id = 'open-details'; details.type = 'button'; details.setAttribute('aria-controls','inspector');
    details.addEventListener('click',() => { selectionUI.open(); renderInspector(); byId('selection-title').focus({preventScroll:true}); }); card.append(details);
    if (anchored) {
      // Keep the compact card below the header / above the calendar. Side
      // anchors keep edge points usable without panning the user's camera.
      const vertical = projected.y-headerBottom < 340 && dockTop-projected.y > projected.y-headerBottom ? 'top' : 'bottom';
      card.style.maxHeight = `${Math.min(340,room)}px`;
      const side = projected.x < 170 ? '-left' : projected.x > canvas.clientWidth-170 ? '-right' : '';
      selectionPopup = new maplibregl.Popup({anchor:vertical+side,closeButton:false,closeOnClick:false,focusAfterOpen:false,offset:18,maxWidth:'300px',className:'workspace-selection-popup',locationOccludedOpacity:0});
      selectionPopup.setLngLat(point).setDOMContent(card).addTo(runtime.map);
      const popup = selectionPopup;
      requestAnimationFrame(() => {
        if (selectionPopup !== popup || runtime.map.isMoving()) return;
        const element = popup.getElement(), box = element.getBoundingClientRect();
        // Native globe occlusion is more accurate than the quick hemisphere
        // hint above. A hidden/clipped popup must still offer usable Details.
        if (getComputedStyle(element).opacity === '0' || box.top < headerBottom+4 || box.bottom > dockTop-4 || box.left < 4 || box.right > canvas.clientWidth-4) {
          const focused = card.contains(document.activeElement) ? document.activeElement : null;
          popup.remove(); selectionPopup = null;
          byId('selection-summary').append(card); byId('selection-summary').hidden = false;
          focused?.focus({preventScroll:true});
        }
      });
    } else { byId('selection-summary').append(card); byId('selection-summary').hidden = false; }
    if (focusId) document.getElementById(focusId)?.focus({preventScroll:true});
  }
  function focusSelectionOrigin() {
    // The chooser may be hidden by the responsive panel; never focus hidden UI.
    for (const id of ['record-select','records-toggle','mobile-records']) {
      const target = byId(id); if (!target.disabled && target.checkVisibility({checkVisibilityCSS:true})) { target.focus({preventScroll:true}); return; }
    }
  }
  function renderInspector() {
    const selected = runtime.registry.get(runtime.state.selectedItemId), inspector = byId('inspector');
    mobile?.selectionChanged(selected?.item_id || null);
    desktop?.selectionChanged(selected?.item_id || null);
    const presentation = selectionUI.sync(selected?.item_id || null);
    if (!selected) { clearSummary(); inspector.hidden = true; renderedSelection = null; renderEpisodeChoices(null); return; }
    if (!presentation.details && (!runtime.readerOnly || mobile?.isCompact?.())) { inspector.hidden = true; renderSummary(selected); return; }
    clearSummary(); inspector.hidden = false;
    // Layer/time/projection changes that retain this item preserve native disclosures.
    if (renderedSelection === selected.item_id) { renderInspectorLanguage(selected); renderEpisodeChoices(selected); return; }
    renderedSelection = selected.item_id; inspector.scrollTop = 0;
    inspector.dataset.itemId = selected.item_id;
    for (const id of ['selection-facts','selection-details','selection-sources','selection-evidence','selection-input']) byId(id).replaceChildren();
    for (const id of ['technical-disclosure','record-disclosure','sources-disclosure','evidence-disclosure','input-disclosure']) byId(id).open = false;
    const input = sourceRecord(selected), facts = byId('selection-facts');
    if (selected.kind === 'catalog_reference') {
      renderCatalogFacts(input);
      inputJson(byId('selection-evidence'),{claims:input.claims,evidence_links:input.evidence_links,uncertainties:input.uncertainties,historical_position:input.historical_position,historical_applicability:input.historical_applicability});
    } else if (selected.kind === 'reference') {
      const raw = input.raw_feature.properties;
      inputJson(byId('selection-evidence'),{claim_refs:input.claim_refs,evidence_link_refs:input.evidence_link_refs,historical_applicability:input.historical_applicability,legacy_export_flags:{validated:raw.validated,date_valid:raw.date_valid,coordinates_confidence:raw.coordinates_confidence,coordinates_source:raw.coordinates_source}});
    } else if (selected.kind === 'presence') {
      const durationKey = {not_established_beyond_source_anchor:'durationUnknown',not_established_in_current_corpus:'durationCorpus',range_not_continuous_position:'durationRange'}[input.presence.duration_status];
      const duration = node('p',durationKey ? t(durationKey) : input.presence.duration_status);
      if (durationKey) duration.dataset.i18n = durationKey;
      const {source_native, start, end} = input.presence.temporal;
      facts.append(node('p',source_native || (start === end ? start : `${start} — ${end}`),'presence-date'));
      // Retain the literal candidate label without presenting its survey context
      // as established by the separately amended, still-draft presence Claim.
      if (input.presence.event_ref === 'event-leonardo-cesena-survey') {
        const notice = node('p',t('cesenaCandidateContext'));
        notice.dataset.i18n = 'cesenaCandidateContext';
        facts.append(notice);
      }
      const description = node('p',input.presence.short_description || '');
      if (input.presence.event_ref !== 'event-leonardo-cesena-survey' && selected.presence_id !== runtime.bundle.amboiseContext?.residence_ref) {
        description.id = 'episode-description';
      }
      if (selected.presence_id === runtime.bundle.amboiseContext?.residence_ref) {
        facts.querySelector('.presence-date').dataset.i18n = 'amboiseDates';
        facts.querySelector('.presence-date').textContent = t('amboiseDates');
        description.dataset.i18n = 'amboiseResidence';
        description.textContent = t('amboiseResidence');
      }
      facts.append(description,duration);
      inputJson(byId('selection-evidence'),{claims:input.record.claims || [],evidence_links:input.record.evidence_links || [],uncertainties:input.record.uncertainties || [],route_geometry:null,spatial_precision:input.presence.spatial_precision});
    } else {
      facts.append(node('p',`${selected.interval.start}–${selected.interval.end} CE`));
      inputJson(byId('selection-evidence'),{claims:input.record?.claims || [],evidence_links:input.record?.evidence_links || [],uncertainties:input.record?.uncertainties || [],native_temporal_extent:input.version.geometry_version.temporal_extent});
    }
    const sourceHost = byId('selection-sources'), sourceScope = node('p',t('sourceScope')); sourceScope.dataset.i18n = 'sourceScope'; sourceHost.append(sourceScope);
    for (const [index,source] of sourcesFor(input).entries()) {
      const entry = node('article','', 'source-entry'); entry.append(node('strong',selected.kind === 'catalog_reference' ? 'Wikidata' : source.title || source.source_id || source.id));
      const locator = source.url || source.source_url || source.uri || source.artifact_uri, href = safeLink(locator);
      if (href && (inspectData || !/\.geo?json(?:$|[?#])|\.json(?:$|[?#])/i.test(href))) { const link = node('a',t('openSource')); link.dataset.i18n = 'openSource'; link.href = href; link.target = '_blank'; link.rel = 'noopener noreferrer'; if (selected.kind === 'catalog_reference') link.id = 'catalog-revision-link'; const paragraph = node('p',''); paragraph.append(link); entry.append(paragraph); }
      renderSourceRights(entry,source);
      technicalJson(entry,source,`source-record-${index}`); sourceHost.append(entry);
    }
    if (selected.kind === 'catalog_reference') { const p = node('p',''), context = node('a',''); context.id = 'catalog-context-link'; context.target = '_blank'; context.rel = 'noopener noreferrer'; p.append(context); sourceHost.append(p); }
    if (selected.kind === 'region') { sourceHost.append(node('p','Cliopatria · CC-BY-4.0')); const link = node('a',t('sourceManifest')); link.dataset.i18n = 'sourceManifest'; link.href = './source_manifest.json'; if (inspectData) sourceHost.append(link); technicalJson(sourceHost,runtime.bundle.roman.sourceManifest,'source-manifest-record'); }
    inputJson(byId('selection-input'),{registry:selected,source_native_input:input,input_ledger:runtime.bundle.input_ledger});
    renderInspectorLanguage(selected); renderEpisodeChoices(selected); layout();
  }
  function renderCatalogFacts(input) {
    const facts = byId('selection-facts'); facts.replaceChildren(node('p',t('catalogUnverified')));
    const selected = runtime.registry.get(runtime.state.selectedItemId); if (selected) temporalFacts(selected,facts);
  }
  function technicalJson(host,value,id) {
    if (!inspectData) return;
    const disclosure = node('details',''), summary = node('summary',t('sourceRecord')); summary.dataset.i18n = 'sourceRecord';
    disclosure.id = id;
    disclosure.append(summary); host.append(disclosure); inputJson(disclosure,value);
  }
  function renderSourceRights(host,source) {
    const rights = source.rights || {}, license = source.license || rights.license;
    const licenseLine = node('p',''), label = node('span',t('license')); label.dataset.i18n = 'license';
    const value = node('span',license || t('unknown')); if (!license) value.dataset.i18n = 'unknown';
    licenseLine.append(label,document.createTextNode(': '),value); host.append(licenseLine);
    const valueKeys = {citation_and_factual_claims_only:'citationOnly',attributed_structured_data:'attributedData',permitted:'permitted',prohibited_without_permission:'permissionRequired',not_applicable:'notApplicable',prohibited:'prohibited',unresolved:'unresolved'};
    for (const [field,key] of [['data_or_text_use','textUse'],['media_reuse','mediaUse'],['derived_geometry_use','geometryUse']]) {
      if (rights[field] == null) continue;
      const line = node('p',''), name = node('span',t(key)), valueKey = valueKeys[rights[field]], content = node('span',valueKey ? t(valueKey) : rights[field]);
      name.dataset.i18n = key; if (valueKey) content.dataset.i18n = valueKey;
      line.append(name,document.createTextNode(': '),content); host.append(line);
    }
  }
  function renderRecordDetails(selected,input) {
    const host = byId('selection-details'), list = node('dl',''); host.replaceChildren();
    byId('record-disclosure').hidden = selected.kind === 'presence';
    let fields = [];
    if (selected.kind === 'catalog_reference') {
      const coordinateValue = input.coordinate_statement?.mainsnak?.datavalue?.value || {};
      fields = [[t('coordinate'),`${input.geometry.coordinates[0]} / ${input.geometry.coordinates[1]}`],[t('precision'),coordinateValue.precision ?? t('unknown')],['Wikidata',input.qid]];
    } else if (selected.kind === 'reference') {
      const raw = input.raw_feature.properties;
      fields = [[t('coordinate'),input.geometry.coordinates.join(' / ')],[t('importedStart'),raw.date_start],[t('importedConstructionEnd'),raw.date_construction_end],[t('importedEnd'),raw.date_end],[t('recordId'),input.original_id]];
    } else if (selected.kind === 'region') fields = [[t('geometryVersion'),selected.geometry_version_ref]];
    for (const [key,value] of fields) list.append(node('dt',key),node('dd',value == null ? t('unknown') : String(value)));
    host.append(list);
    if (selected.kind === 'catalog_reference') { host.append(node('p',t('precisionLimit'))); temporalDetails(selected,host); }
    if (selected.kind === 'reference') host.append(node('p',t('legacy')));
  }
  function renderCatalogContext(input) {
    const urls = input.wikipedia_urls || {}, language = urls[runtime.state.language] ? runtime.state.language : urls.en ? 'en' : Object.keys(urls).sort()[0];
    const context = byId('catalog-context-link'), href = language && safeLink(urls[language]); context.hidden = !href;
    if (href) { context.textContent = `${t('wikipedia')} (${language})`; context.href = href; }
  }
  function renderAmboiseContext(selected, open = false) {
    const detailsOpen = byId('amboise-event')?.open || false;
    byId('amboise-context')?.remove();
    const packet = contextualEvent(runtime.bundle,selected,runtime.state); if (!packet) return;
    const ru = runtime.state.language === 'ru', section = node('section',''); section.id = 'amboise-context';
    const {start, end} = selected.interval;
    const year = packet.normalization.year;
    const details = node('details','');
    details.id = 'amboise-event';
    details.open = detailsOpen;
    const summary = node('summary','');
    const bounds = node('span','','amboise-bounds');
    bounds.append(node('span',start), node('span',ru ? 'Проживание в Кло-Люсе' : 'Residence at Clos Lucé'), node('span',end));
    const track = node('span','','amboise-track');
    track.setAttribute('aria-hidden','true');
    track.style.setProperty('--event-position', ((year - start) / (end - start) * 100) + '%');
    summary.append(bounds,track,node('strong',year + (ru ? ' · Крещение дофина в Амбуазе' : ' · Baptism of the dauphin at Amboise')));
    details.append(summary);
    details.append(node('p',ru ? 'Крещение дофина Франциска в Амбуазе. Каталог BnF: 25 апреля 1518 (n. st.).' : 'Baptism of dauphin François at Amboise. BnF catalogue: 25 April 1518 (n. st.).'));
    details.append(node('p',ru ? 'Календарь не установлен: возможны 25 апреля или 5 мая по григорианскому календарю. Общий год — 1518; точный день и длительность неизвестны. Это не событие длиной в год.' : 'Calendar unresolved: 25 April or 5 May in the Gregorian calendar. Both share 1518; exact day and duration remain unknown. This is not a year-long event.'));
    details.append(node('p',ru ? 'Проживание Леонардо в Кло-Люсе не доказывает присутствие или участие в крещении. Подлинники не просмотрены; независимость пересказов не установлена.' : 'Leonardo’s residence at Clos Lucé does not establish attendance or involvement in the baptism. Original documents have not been inspected; independence of the mediated accounts is unestablished.'));
    for (const source of packet.sources.slice(0,2)) { const line=node('p',''),link=node('a',source.title); link.href=source.url; link.target='_blank'; link.rel='noopener noreferrer'; line.append(link,node('span',' · '+source.locator));details.append(line); }
    section.append(details,node('p',ru ? 'Точный день неизвестен. Участие Леонардо не подтверждено.' : 'Exact day unknown. Leonardo’s attendance is unconfirmed.'));
    if (inspectData) { technicalJson(section,packet,'amboise-context-provenance'); section.querySelector('#amboise-context-provenance').open=open; }
    byId('selection-facts').append(section);
  }
  function renderInspectorLanguage(selected) {
    const input = sourceRecord(selected); text('selection-title',selectionTitle(selected,input));
    text('selection-scope',selectionScope(selected));
    if (selected.kind === 'presence' && byId('episode-description')) {
      const caption = runtime.state.language === 'ru' && russianEpisodes[selected.presence_id];
      text('episode-description',caption?.[2] || input.presence.short_description || '');
    }
    byId('back-to-summary').hidden = runtime.readerOnly && !mobile?.isCompact?.();
    text('back-to-summary',runtime.state.language === 'ru' ? 'К карточке' : 'Back to card');
    text('sources-summary',inspectData ? `${t('sources')} · ${sourcesFor(input).length}` : t('sources'));
    const contextDisclosureOpen = byId('amboise-context-provenance')?.open || false;
    renderEpisodeNeighbors(selected);
    if (inspectData) renderRecordDetails(selected,input);
    else {
      const citations = byId('historical-citations');
      citations.replaceChildren();
      temporalDetails(selected,citations);
    }
    renderAmboiseContext(selected,contextDisclosureOpen);
    if (selected.kind === 'catalog_reference') { renderCatalogFacts(input); renderCatalogContext(input); }
  }
  function paintRange() {
    const {min:MIN,max:MAX} = calendarBounds(runtime.bundle);
    const start = Number(byId('range-start-handle').value), end = Number(byId('range-end-handle').value), track = byId('range-start-handle').parentElement;
    track.style.setProperty('--range-start',`${(Math.min(start,end)-MIN)/(MAX-MIN)*100}%`);
    track.style.setProperty('--range-end',`${(Math.max(start,end)-MIN)/(MAX-MIN)*100}%`);
    track.dataset.overlap = String(start === end);
    track.dataset.rangeReady = 'true';
  }
  function renderControls() {
    const canRead = runtime.ready || runtime.readerOnly;
    if (runtime.readerOnly) {
      text('workspace-error',runtime.state.language === 'ru'
        ? 'Карта недоступна. Записи доступны через поиск.'
        : 'Map unavailable. Use search to read records.');
      byId('workspace-error').hidden = false;
    }
    const state = runtime.state; document.documentElement.lang = state.language;
    const bounds = calendarBounds(runtime.bundle);
    for (const id of ['time-start','time-end','range-start-handle','range-end-handle','cursor-year','time-cursor']) { byId(id).min = bounds.min; byId(id).max = bounds.max; }
    text('period-all',`${bounds.min}–${bounds.max}`);
    for (const element of document.querySelectorAll('[data-i18n]')) element.textContent = t(element.dataset.i18n);
    for (const value of ['globe','map']) { byId(`view-${value}`).disabled = !runtime.ready; byId(`view-${value}`).setAttribute('aria-pressed',String(state.presentationView === value)); }
    for (const value of ['en','ru']) byId(`language-${value}`).setAttribute('aria-pressed',String(state.language === value));
    for (const layer of LAYERS) { byId(`layer-${layer}`).checked = state.layers.includes(layer); byId(`layer-${layer}`).disabled = !canRead; }
    for (const value of ['range','scrub']) byId(`mode-${value}`).setAttribute('aria-pressed',String(state.mode === value));
    byId('range-controls').hidden = state.mode !== 'range'; byId('scrub-controls').hidden = state.mode !== 'scrub';
    byId('time-start').value = state.startYear; byId('time-end').value = state.endYear; byId('cursor-year').value = state.cursorYear; byId('time-cursor').value = state.cursorYear;
    byId('range-start-handle').value = state.startYear; byId('range-end-handle').value = state.endYear;
    for (const id of ['time-start','time-end','range-start-handle','range-end-handle','cursor-year','time-cursor','mode-range','mode-scrub','period-roman','period-leonardo','period-all']) byId(id).disabled = !canRead;
    text('time-status',state.mode === 'range' ? `${state.startYear}–${state.endYear} CE · ${t('interval')}` : `${state.cursorYear} CE · ${t('trace')} ${state.traceOriginYear}; ${state.cursorYear < state.traceOriginYear ? t('none') : `${state.traceOriginYear}–${state.cursorYear}`}`);
    text('layer-status',LAYERS.map(layer => {
      const rows = runtime.visibleItems.filter(item => item.layer_id === layer), dated = rows.filter(item => isDatedArchitecture(runtime.bundle,item)).length;
      const count = ['architecture','catalog'].includes(layer) ? `${t('datedMatches')}: ${dated}; ${t('unknownContext')}: ${rows.length-dated}` : rows.length || t('none');
      return `${t(layer)}: ${!state.layers.includes(layer) ? t('off') : count}`;
    }).join(' · '));
    const results = chooserItems(runtime.bundle,runtime.visibleItems,runtime.search);
    const select = byId('record-select'), nextSignature = `${state.language}|${state.mode}|${state.startYear}|${state.endYear}|${state.cursorYear}|${runtime.search}|${results.map(item => item.item_id).join('|')}`;
    if (recordSignature !== nextSignature) {
      recordSignature = nextSignature; select.replaceChildren(node('option',t('choose'))); select.firstChild.value = '';
      for (const item of results) {
        const temporalLabel = isDatedArchitecture(runtime.bundle,item) ? `${t('datedMatches')} · ${phaseSummary(item)}` : null;
        const option = node('option',`${t(item.layer_id)} · ${recordLabel(item,state.language)}${item.interval ? ` · ${intervalLabel(item.interval)}` : temporalLabel ? ` · ${temporalLabel}` : ` · ${t('unknownContext')}`}`);
        if (item.kind === 'presence') option.dataset.placeLabel = recordLabel(item,state.language);
        if (temporalLabel) option.dataset.temporalLabel = temporalLabel;
        option.value = item.item_id; select.append(option);
      }
    }
    select.value = results.some(item => item.item_id === state.selectedItemId) ? state.selectedItemId : ''; select.disabled = !canRead || !results.length;
    byId('record-search').disabled = !canRead; byId('clear-search').disabled = !canRead || !runtime.search;
    text('search-status',results.length ? `${t('searchCount')}: ${results.length}` : t('searchEmpty'));
    byId('record-search').placeholder = t('search');
    document.documentElement.dataset.artemisLanguage = state.language; document.documentElement.dataset.artemisPresentationView = state.presentationView;
    document.documentElement.dataset.artemisSelectedItem = state.selectedItemId || ''; document.documentElement.dataset.artemisTimeCursor = String(state.cursorYear);
    const attributionContext = byId('attribution-context'); if (attributionContext) attributionContext.textContent = state.language === 'ru' ? 'Современный опорный контекст; не историческая поверхность.' : words.en.context;
    mobile?.render(); desktop?.render(); paintRange(); layout();
  }
  function applyState(input, options = {}) {
    const previous = runtime.state, next = normalizeState(runtime.bundle,{...previous,...input},previous);
    if (runtime.ready && next.presentationView !== previous.presentationView) {
      const actual = () => runtime.map.getProjection().type === 'mercator' ? 'map' : 'globe';
      try { runtime.map.setProjection({type:next.presentationView === 'map' ? 'mercator' : 'globe'}); if (actual() !== next.presentationView) throw Error('Projection not applied'); byId('workspace-error').hidden = true; }
      catch (_) { try { runtime.map.setProjection({type:previous.presentationView === 'map' ? 'mercator' : 'globe'}); } catch (_) {} next.presentationView = actual(); text('workspace-error',words[next.language].error); byId('workspace-error').hidden = false; options.history = 'replace'; }
    }
    const visibleItems = query(runtime.bundle,next), membershipChanged = runtime.visibleItems.map(item => item.item_id).join('|') !== visibleItems.map(item => item.item_id).join('|');
    runtime.state = freeze(next); runtime.visibleItems = visibleItems;
    if (runtime.ready) {
      if (membershipChanged) runtime.map.getSource('workspace-features').setData(featuresFor(runtime.bundle,runtime.visibleItems));
      if (JSON.stringify(previous.camera) !== JSON.stringify(next.camera)) { restoringCamera = true; try { runtime.map.jumpTo(next.camera); } finally { restoringCamera = false; } }
      updatePlacePresentation();
    }
    renderControls(); renderInspector(); if (options.history !== false) history(options.history || 'push');
    return runtime.state;
  }
  function selectItem(itemId, coordinates = null) {
    clickAnchor = coordinates && itemId ? {itemId,coordinates} : null;
    selectionUI.summary(); return applyState({selectedItemId:itemId});
  }
  function layoutPlaceLabels() {
    if (!runtime.ready) return;
    const canvas = runtime.map.getCanvas(), occupied = [];
    const emphasis = presentationEmphasis(runtime.bundle,runtime.visibleItems,runtime.state), groups = placeGroups(runtime.bundle,runtime.visibleItems), ends = new Set([groups[0]?.place_ref,groups.at(-1)?.place_ref]);
    const priority = place => place === emphasis.selectedPlace ? 0 : place === emphasis.currentPlace ? 1 : ends.has(place) ? 2 : (groups.find(group => group.place_ref === place)?.presences.length || 0) > 1 ? 3 : 4;
    const markers = [...runtime.placeMarkers].sort((a,b) => priority(a[0])-priority(b[0]));
    // Read every label before writing any position. Interleaved reads/writes
    // could repeatedly invalidate browser style/layout state.
    const measurements = markers.map(([place,marker]) => { const label = marker.getElement().querySelector('.place-label'); return {place,label,point:runtime.map.project(marker.getLngLat()),width:label.offsetWidth,height:label.offsetHeight}; });
    const points = measurements.map(({place,point}) => ({place,...point})), placements = [];
    for (const {place,label,point,width,height} of measurements) {
      const candidates = [[9,-10],[-width-9,-10],[9,-height-12],[-width-9,12],[9,12],[-width/2,-height-20],[-width/2,20]];
      const fits = ([dx,dy]) => { const rect = {left:point.x+dx,right:point.x+dx+width,top:point.y+dy,bottom:point.y+dy+height}; return rect.left >= 0 && rect.right <= canvas.clientWidth && rect.top >= 0 && rect.bottom <= canvas.clientHeight && !points.some(other => other.place !== place && rect.left < other.x+8 && rect.right > other.x-8 && rect.top < other.y+8 && rect.bottom > other.y-8) && !occupied.some(other => rect.left < other.right+3 && rect.right > other.left-3 && rect.top < other.bottom+3 && rect.bottom > other.top-3); };
      const placement = candidates.find(fits), [dx,dy] = placement || candidates[0];
      placements.push({label,suppressed:!placement,left:`${16+dx}px`,top:`${16+dy}px`});
      if (placement) occupied.push({left:point.x+dx,right:point.x+dx+width,top:point.y+dy,bottom:point.y+dy+height});
    }
    for (const {label,suppressed,left,top} of placements) { if (label.classList.contains('is-suppressed') !== suppressed) label.classList.toggle('is-suppressed',suppressed); if (label.style.left !== left) label.style.left = left; if (label.style.top !== top) label.style.top = top; }
    for (const {marker,coordinates} of runtime.chronologyMarkers.values()) { const from = runtime.map.project(coordinates[0]), to = runtime.map.project(coordinates[1]); const glyph = marker.getElement().firstChild, rotation = `rotate(${Math.atan2(to.y-from.y,to.x-from.x)}rad)`; if (glyph.style.transform !== rotation) glyph.style.transform = rotation; }
  }
  function updatePlacePresentation() {
    const groups = placeGroups(runtime.bundle,runtime.visibleItems), emphasis = presentationEmphasis(runtime.bundle,runtime.visibleItems,runtime.state), visiblePlaces = new Set(groups.map(group => group.place_ref));
    for (const [place,marker] of runtime.placeMarkers) if (!visiblePlaces.has(place)) { marker.remove(); runtime.placeMarkers.delete(place); }
    for (const group of groups) {
      let marker = runtime.placeMarkers.get(group.place_ref);
      if (!marker) {
        const button = node('button','', 'workspace-place-marker'); button.type = 'button'; button.dataset.placeRef = group.place_ref;
        const dot = node('span','', 'place-dot'); dot.setAttribute('aria-hidden','true'); button.append(dot);
        const label = node('span','', 'place-label'); label.append(node('span','', 'place-name'),node('span','', 'place-count')); button.append(label);
        const preview = node('span','', 'place-preview');
        preview.setAttribute('aria-hidden','true');
        preview.append(node('strong',''),node('span','')); button.append(preview);
        const positionPreview = () => {
          const box = button.getBoundingClientRect();
          preview.style.left = `${Math.max(6-box.left, Math.min(-74, window.innerWidth-box.left-186))}px`;
          preview.classList.toggle('below',box.top < byId('workspace-header').getBoundingClientRect().bottom + 76);
        };
        button.addEventListener('mouseenter',positionPreview);
        button.addEventListener('focus',positionPreview);
        button.addEventListener('click',() => { const active = placeGroups(runtime.bundle,runtime.visibleItems).find(value => value.place_ref === group.place_ref); if (active) selectItem(placeChoice(active,runtime.state).presence_item_id); });
        button.addEventListener('dblclick',event => { event.preventDefault(); event.stopPropagation(); const active = placeGroups(runtime.bundle,runtime.visibleItems).find(value => value.place_ref === group.place_ref); if (active) { selectItem(placeChoice(active,runtime.state).presence_item_id); focusSelection(); } });
        marker = new maplibregl.Marker({element:button,anchor:'center'}).setLngLat(group.coordinates).addTo(runtime.map); runtime.placeMarkers.set(group.place_ref,marker);
      }
      const button = marker.getElement(); button.querySelector('.place-name').textContent = group.label; button.querySelector('.place-count').textContent = group.presences.length > 1 ? ` ×${group.presences.length}` : '';
      const preview = button.querySelector('.place-preview');
      const {name,dates} = placePreview(group,runtime.registry,runtime.state.language);
      preview.firstChild.textContent = name;
      preview.lastChild.textContent = dates;
      button.setAttribute('aria-label',runtime.state.language === 'ru'
        ? `${name} (${group.label}) · ${dates} · видимых присутствий: ${group.presences.length}; двойной щелчок — фокус карты`
        : `${group.label} · ${dates} · ${group.presences.length} visible presences; double-click to focus map`);
      button.setAttribute('aria-pressed',String(group.place_ref === emphasis.selectedPlace)); button.classList.toggle('is-selected',group.place_ref === emphasis.selectedPlace); button.classList.toggle('is-current',group.place_ref === emphasis.currentPlace);
      runtime.map.setFeatureState({source:'workspace-features',id:`place-anchor:${group.place_ref}`},{selected:group.place_ref === emphasis.selectedPlace,current:group.place_ref === emphasis.currentPlace});
    }
    for (const transition of emphasis.transitions) runtime.map.setFeatureState({source:'workspace-features',id:transition.id},{emphasis:transition.emphasis});
    const cues = chronologyCues(runtime.bundle,runtime.visibleItems,runtime.state), cueIds = new Set(cues.map(cue => cue.id));
    for (const [id,cue] of runtime.chronologyMarkers) if (!cueIds.has(id)) { cue.marker.remove(); runtime.chronologyMarkers.delete(id); }
    for (const cue of cues) {
      let rendered = runtime.chronologyMarkers.get(cue.id);
      if (!rendered) { const glyph = node('span','', 'workspace-chronology-cue'); glyph.dataset.transitionId = cue.id; glyph.setAttribute('aria-hidden','true'); glyph.append(node('span','▸')); rendered = {coordinates:cue.coordinates,marker:new maplibregl.Marker({element:glyph,anchor:'center'}).setLngLat(cue.midpoint).addTo(runtime.map)}; runtime.chronologyMarkers.set(cue.id,rendered); }
      rendered.marker.getElement().dataset.emphasis = String(cue.emphasis); rendered.marker.getElement().firstChild.style.opacity = cue.emphasis ? '.95' : '.12';
    }
    for (const item of runtime.visibleItems.filter(item => item.kind !== 'presence')) {
      if (item.kind === 'reference' || item.kind === 'catalog_reference') runtime.map.setFeatureState({source:'workspace-features',id:item.item_id},{selected:item.item_id === runtime.state.selectedItemId});
      else for (const primitive of runtime.bundle.roman.versions.find(version => version.item_id === item.item_id).globe.primitives) runtime.map.setFeatureState({source:'workspace-features',id:primitive.primitive_id},{selected:item.item_id === runtime.state.selectedItemId});
    }
    layoutPlaceLabels();
  }
  function focusSelection() {
    const selected = runtime.registry.get(runtime.state.selectedItemId); if (!selected || !runtime.ready) return;
    const feature = featuresFor(runtime.bundle,[selected]).features.find(item => item.properties.item_id === selected.item_id); if (!feature) return;
    if (feature.geometry.type === 'Point') runtime.map.flyTo({center:feature.geometry.coordinates,zoom:Math.max(runtime.map.getZoom(),['reference','catalog_reference'].includes(selected.kind) ? 10 : 5),duration:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 800});
    else { const positions = []; const collect = value => { if (typeof value[0] === 'number') positions.push(value); else value.forEach(collect); }; collect(feature.geometry.coordinates); const bounds = positions.reduce((box,p) => box.extend(p),new maplibregl.LngLatBounds()); runtime.map.fitBounds(bounds,{padding:60,duration:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 800}); }
  }
  function bindControls() {
    byId('technical-disclosure').hidden = !inspectData;
    mobile = window.ARTEMIS_MOBILE?.mount({runtime,applyState,layout,t}) || null;
    desktop = window.ARTEMIS_DESKTOP?.mount({runtime,layout}) || null;
    for (const layer of LAYERS) byId(`layer-${layer}`).addEventListener('change',() => applyState({layers:LAYERS.filter(value => byId(`layer-${value}`).checked)}));
    for (const language of ['en','ru']) byId(`language-${language}`).addEventListener('click',() => applyState({language}));
    for (const presentationView of ['globe','map']) byId(`view-${presentationView}`).addEventListener('click',() => { if (presentationView !== runtime.state.presentationView) applyState({presentationView}); });
    for (const mode of ['range','scrub']) byId(`mode-${mode}`).addEventListener('click',() => applyState({mode}));
    for (const id of ['range-start-handle','range-end-handle']) byId(id).addEventListener('input',paintRange);
    byId('time-start').addEventListener('change',event => applyState({startYear:year(event.target.value,runtime.state.startYear,runtime.bundle)}));
    byId('time-end').addEventListener('change',event => applyState({endYear:year(event.target.value,runtime.state.endYear,runtime.bundle)}));
    byId('range-start-handle').addEventListener('change',event => applyState({startYear:year(event.target.value,runtime.state.startYear,runtime.bundle)}));
    byId('range-end-handle').addEventListener('change',event => applyState({endYear:year(event.target.value,runtime.state.endYear,runtime.bundle)}));
    for (const id of ['time-cursor','cursor-year']) byId(id).addEventListener('change',event => applyState({cursorYear:year(event.target.value,runtime.state.cursorYear,runtime.bundle)}));
    for (const [id,startYear,endYear] of [['period-roman',91,116],['period-leonardo',1452,1519],['period-all',runtime.bundle.calendar.min_year,runtime.bundle.calendar.max_year]]) byId(id).addEventListener('click',() => applyState({mode:'range',startYear,endYear}));
    byId('record-search').addEventListener('input',event => { runtime.search = event.target.value; renderControls(); });
    function clearSearch() {
      runtime.search = '';
      byId('record-search').value = '';
      renderControls();
      byId('record-search').focus();
    }
    byId('clear-search').addEventListener('click',clearSearch);
    byId('record-select').addEventListener('change',event => {
      selectItem(event.target.value);
      if (mobile?.isCompact() && runtime.state.selectedItemId) byId('open-details')?.focus({preventScroll:true});
    });
    byId('back-to-summary').addEventListener('click',() => { selectionUI.summary(); renderInspector(); byId('open-details')?.focus({preventScroll:true}); });
    byId('close-details').addEventListener('click',() => { selectItem(null); focusSelectionOrigin(); }); byId('focus-selection').addEventListener('click',focusSelection);
    document.addEventListener('keydown',event => {
      if (event.key !== 'Escape' || event.isComposing) return;
      // Escape clears an active filter before it can dismiss the current visit.
      if (event.target === byId('record-search') && runtime.search) {
        event.preventDefault();
        clearSearch();
      } else if (runtime.state.selectedItemId) { selectItem(null); focusSelectionOrigin(); }
    });
    window.addEventListener('popstate',() => applyState(parseUrl(runtime.bundle,location.href,document.documentElement.dataset.entryProfile),{history:false}));
    const observer = new ResizeObserver(layout); for (const id of ['workspace-header','time-dock','attribution']) observer.observe(byId(id));
    window.addEventListener('resize',layout);
    window.matchMedia(window.ARTEMIS_MOBILE.MOBILE_QUERY).addEventListener?.('change',() => renderInspector());
  }
  async function load(path) {
    const embedded = byId(`embedded-${path.slice(2)}`);
    if (embedded) {
      const bytes = Uint8Array.from(atob(embedded.textContent.trim()),character => character.charCodeAt(0));
      return JSON.parse(new TextDecoder().decode(bytes));
    }
    const version = document.documentElement.dataset[path.includes('unified-bundle') ? 'bundleVersion' : 'contextVersion'];
    const reusable = path.includes('unified-bundle') || path.includes('earth-context');
    const url = reusable && version ? `${path}?v=${version}` : path;
    const controller = new AbortController(), timer = setTimeout(() => controller.abort(),15000);
    try {
      const response = await fetch(url,{cache:reusable ? 'default' : 'no-cache',signal:controller.signal});
      if (!response.ok) throw Error(`${path}: HTTP ${response.status}`);
      return await response.json();
    } catch (error) {
      if (controller.signal.aborted) throw Error(`${path}: local data request timed out`);
      throw error;
    } finally {clearTimeout(timer);}
  }
  async function main() {
    window.ARTEMIS_STARTUP?.phase('data');
    const [bundle,context,assets,meta] = await Promise.all(['./unified-bundle.json','./earth-context.geojson','./geospatial-assets.json','./build-meta.json'].map(load));
    runtime.bundle = freeze(bundle); runtime.registry = new Map(bundle.registry.map(item => [item.item_id,item])); runtime.meta = freeze(meta);
    runtime.state = freeze(parseUrl(bundle,location.href,document.documentElement.dataset.entryProfile)); runtime.visibleItems = query(bundle,runtime.state);
    runtime.query = state => query(runtime.bundle,state || runtime.state);
    if (!window.ARTEMIS_MOBILE || !window.ARTEMIS_DESKTOP) throw Error('Required workspace controls could not be loaded (mobile.js / desktop.js).');
    bindControls(); renderControls(); renderInspector();
    if (!window.maplibregl) throw Error('Pinned MapLibre engine could not be loaded.');
    window.ARTEMIS_STARTUP?.phase('map');
    let map;
    try {
      map = new maplibregl.Map({container:'map',style:{version:8,projection:{type:runtime.state.presentationView === 'map' ? 'mercator' : 'globe'},sources:{},layers:[{id:'space',type:'background',paint:{'background-color':'#02050b'}}],sky:{'atmosphere-blend':['interpolate',['linear'],['zoom'],0,1,4,.8,7,0]}},...runtime.state.camera,attributionControl:false,pixelRatio:Math.min(window.devicePixelRatio || 1,1.5),canvasContextAttributes:{antialias:true}});
    } catch (error) {
      if (!/webgl|gl context/i.test(String(error?.message || error))) throw error;
      runtime.readerOnly = true;
      const notice = byId('workspace-error');
      byId('workspace-header').append(notice);
      notice.className = 'reader-notice';
      for (const id of ['map','focus-selection','back-to-summary','route-note','attribution-toggle']) byId(id).hidden = true;
      renderControls(); renderInspector(); history('replace');
      window.ARTEMIS_STARTUP?.ready();
      return;
    }
    runtime.map = map; map.addControl(new maplibregl.NavigationControl({visualizePitch:true}),'top-left');
    map.on('error',event => { console.error('ARTEMIS map error',event.error || event); window.ARTEMIS_STARTUP?.fail(event.error?.message || String(event.error || event)); const host = byId('fatal-error'); host.hidden = false; host.textContent = `ARTEMIS map rendering failed: ${event.error?.message || String(event.error || event)}`; });
    map.on('load',() => {
      map.addSource('earth-context',{type:'geojson',data:context});
      map.addLayer({id:'earth-land',type:'fill',source:'earth-context',filter:['==',['get','semantic_role'],'present_day_context'],paint:{'fill-color':'#17334a','fill-outline-color':'#68a8c4'}});
      map.addSource('workspace-features',{type:'geojson',promoteId:'render_key',data:featuresFor(bundle,runtime.visibleItems)});
      map.addLayer({id:'workspace-regions',type:'fill',source:'workspace-features',filter:['==',['get','kind'],'region'],paint:{'fill-color':['match',['get','native_start'],91,'#36ccb9',106,'#73d0ec','#b6a3f1'],'fill-opacity':['case',['boolean',['feature-state','selected'],false],.4,.24]}});
      map.addLayer({id:'workspace-region-outlines',type:'line',source:'workspace-features',filter:['==',['get','kind'],'region'],paint:{'line-color':'#74d8cf','line-width':['case',['boolean',['feature-state','selected'],false],2.2,1.4]}});
      map.addLayer({id:'workspace-chronology',type:'line',source:'workspace-features',filter:['==',['get','kind'],'chronology'],paint:{'line-color':['match',['coalesce',['feature-state','emphasis'],0],2,'#ffd590',1,'#79cfff','#a8bed0'],'line-width':['case',['>', ['coalesce',['feature-state','emphasis'],0],0],2.2,1.4],'line-dasharray':[1.5,2.2],'line-opacity':['match',['coalesce',['feature-state','emphasis'],0],2,.95,1,.8,.22]}});
      map.addLayer({id:'workspace-points',type:'circle',source:'workspace-features',filter:['==',['geometry-type'],'Point'],paint:{'circle-radius':['case',['boolean',['feature-state','selected'],false],8,['boolean',['feature-state','current'],false],7,['match',['get','kind'],'reference',5,'catalog_reference',5,6]],'circle-color':['case',['boolean',['feature-state','selected'],false],'#ffd590',['boolean',['feature-state','current'],false],'#79cfff',['match',['get','kind'],'reference','#f0b55a','catalog_reference','#c6d697','#268dad']],'circle-stroke-color':'#c6edff','circle-stroke-width':1.5}});
      runtime.ready = true;
      const scheduleLabels = frameThrottle(layoutPlaceLabels);
      updatePlacePresentation(); map.on('movestart',() => byId('map').classList.add('is-moving'));
      map.on('moveend',() => { byId('map').classList.remove('is-moving'); scheduleLabels(); const view = selectionUI.sync(runtime.state.selectedItemId); if (!view.details) renderSummary(runtime.registry.get(view.itemId)); });
      map.on('resize',() => { scheduleLabels(); const view = selectionUI.sync(runtime.state.selectedItemId); if (!view.details) renderSummary(runtime.registry.get(view.itemId)); });
      const attribution = (assets.assets || []).filter(asset => asset.attribution).map(asset => asset.attribution).join(' · ');
      byId('attribution').replaceChildren(node('span',`${attribution || 'Natural Earth · public domain'} · Cliopatria CC-BY-4.0 · Wikidata CC0-1.0 · `)); const explanation = node('span',words.en.context); explanation.id = 'attribution-context'; byId('attribution').append(explanation);
      renderControls(); renderInspector(); history('replace');
      map.on('click',event => { const hits = map.queryRenderedFeatures(event.point,{layers:['workspace-points','workspace-regions']}); if (hits.length) { const hit = hits[0], group = hit.properties.place_ref ? placeGroups(runtime.bundle,runtime.visibleItems).find(value => value.place_ref === hit.properties.place_ref) : null; selectItem(group ? placeChoice(group,runtime.state).presence_item_id : hit.properties.item_id,[event.lngLat.lng,event.lngLat.lat]); } });
      map.on('mousemove',frameThrottle(event => { if (map.isMoving()) return; const cursor = map.queryRenderedFeatures(event.point,{layers:['workspace-points','workspace-regions']}).length ? 'pointer' : ''; if (map.getCanvas().style.cursor !== cursor) map.getCanvas().style.cursor = cursor; }));
      map.on('moveend',() => {
        if (restoringCamera) return;
        const center = map.getCenter(), camera = {center:[center.lng,center.lat],zoom:map.getZoom(),pitch:map.getPitch(),bearing:map.getBearing()};
        if (JSON.stringify(camera) !== JSON.stringify(runtime.state.camera)) { runtime.state = freeze(normalizeState(bundle,{...runtime.state,camera},runtime.state)); history('push'); }
      });
      map.once('idle',() => { document.documentElement.dataset.artemisRuntimeReady = 'true'; document.documentElement.dataset.artemisVisualReady = String(map.queryRenderedFeatures({layers:['earth-land']}).length > 0); layout(); window.ARTEMIS_STARTUP?.ready(); });
    });
  }
  main().catch(error => { window.ARTEMIS_STARTUP?.fail(error.message); const host = byId('fatal-error'); host.hidden = false; host.textContent = `ARTEMIS Explorer could not start: ${error.message}`; console.error(error); });
})();
