import{n as j,t as G}from"./NeonCardBody-wkjXwSMo.js";import{A as J,Ct as f,D as T,Jt as n,O as t,_ as g,b as q,fr as s,ht as K,lt as Q,t as W,v as o,y as X,yn as i}from"./_plugin-vue_export-helper-Dl-1MJI-.js";import{t as Y}from"./NeonButton-DMhVmvZ1.js";import{t as Z}from"./NeonStack-DDf5iFl_.js";import{r as x}from"./CssVariablesService--28db80R.js";import{t as ee}from"./ComponentDocumentation-D4S2I8FG.js";import{t as le}from"./Editor-Bq_VCZji.js";import{_ as ae,f as te,p as oe}from"../index.js";import{t as h}from"./CardListModelFixture-B_EEjrHQ.js";var ne=J({name:"CardList",components:{NeonButton:Y,NeonCardList:x,NeonCard:j,NeonCardBody:G,NeonStack:Z,NeonInline:te,NeonInput:oe,ComponentDocumentation:ee,Editor:le},setup(){const e=i(null),a=i("Display a list of cards"),w=`<neon-card-list
  :items="onDemandFilteredModel"
  :load-on-demand="onDemandConfig"
  color="brand"
  @show-more="onDemandShowMore"
>
  <template #header>
    <neon-input v-model="onDemandFilter" placeholder="Filter results…" size="s" />
  </template>
  <template #card="{ model, index }">
    <div class="card-contents">
      <span class="card-title">{{ model.title }}</span>
      <span class="card-description">{{ model.description }}</span>
    </div>
  </template>
</neon-card-list>`,b=i(h(5,"http://getskeleton.com")),D=g(()=>S.value===""?b.value:b.value.filter(d=>(d.model.title+d.model.description).includes(S.value))),S=i(""),r=g(()=>({total:S.value===""?10:D.value.length})),u=()=>{b.value=[...b.value,...h(5,"http://getskeleton.com",5)]},m=`<neon-card-list :items="paginationFilteredModel" :pagination="paginationConfig" color="brand">
  <template #header>
    <neon-input v-model="paginationFilter" placeholder="Filter results…" size="s" />
  </template>
  <template #card="{ model, index }">
    <div class="card-contents">
      <span class="card-title">{{ model.title }}</span>
      <span class="card-description">{{ model.description }}</span>
    </div>
  </template>
</neon-card-list>`,c=`<neon-card-list
  :items="paginationFilteredModel"
  :pagination="paginationNoUrlConfig"
  color="brand"
  @page-change="changePage"
>
  <template #header>
    <neon-input v-model="paginationFilter" placeholder="Filter results…" size="s" />
  </template>
  <template #card="{ model }">
    <div class="card-contents">
      <span class="card-title">{{ model.title }}</span>
      <span class="card-description">{{ model.description }}</span>
    </div>
  </template>
</neon-card-list>`,p=i(h(5,"http://getskeleton.com")),_=g(()=>F.value===""?p.value:p.value.filter(d=>(d.model.title+d.model.description).includes(F.value))),F=i(""),l=g(()=>({page:1,urlTemplate:"entity/?page={page}",pageSize:2,total:100})),v=i({page:1,pageSize:2,total:100}),k=d=>{v.value={...v.value,page:d}},B=`<neon-card-list :items="sortableModel" :sortable="true" color="brand" @sort="onSort">
  <template #card="{ model }">
    <div class="card-contents">
      <span class="card-title">{{ model.title }}</span>
      <span class="card-description">{{ model.description }}</span>
    </div>
  </template>
</neon-card-list>`,z=i(h(5,void 0,0,!0)),L=d=>{z.value=d},P=`<neon-card-list
  :items="selectableFilteredModel"
  :load-on-demand="selectableConfig"
  color="brand"
  :selectable="true"
  @toggle-selected="toggleSelected"
>
  <template #header>
    <neon-input v-model="selectableFilter" placeholder="Filter results…" size="s" />
  </template>
  <template #card="{ model, index }">
    <div class="card-contents">
      <span class="card-title">{{ model.title }}</span>
      <span class="card-description">{{ model.description }}</span>
    </div>
  </template>
</neon-card-list>`,I=`<neon-card-list
  :items="singleSelectableFilteredModel"
  :load-on-demand="singleSelectableConfig"
  :multiple="false"
  :selectable="true"
  color="brand"
  @toggle-selected="toggleSingleSelected"
>
  <template #header>
    <neon-input v-model="singleSelectableFilter" placeholder="Filter results…" size="s" />
  </template>
  <template #card="{ model, index }">
    <div class="card-contents">
      <span class="card-title">{{ model.title }}</span>
      <span class="card-description">{{ model.description }}</span>
    </div>
  </template>
</neon-card-list>`,V=i(h(5,void 0,0,!0)),$=g(()=>N.value===""?V.value:V.value.filter(d=>(d.model.title+d.model.description).includes(N.value))),N=i(""),E=g(()=>({page:1,urlTemplate:"entity/?page={page}",pageSize:2,total:100})),H=(d,M)=>{V.value.filter(U=>U.model.id===d).map(U=>U.selected=M),V.value=[...V.value]},C=i(h(5,void 0,0,!0)),O=g(()=>y.value===""?C.value:C.value.filter(d=>(d.model.title+d.model.description).includes(y.value))),y=i(""),A=g(()=>({page:1,urlTemplate:"entity/?page={page}",pageSize:2,total:100})),R=d=>{C.value.forEach(M=>M.selected=d===M.model.id),C.value=[...C.value]};return Q(()=>e.value=ae.getComponentConfig("NeonCardList")),{menuModel:e,headline:a,onDemandModel:b,onDemandFilteredModel:D,onDemandFilter:S,onDemandConfig:r,onDemandShowMore:u,onDemandTemplate:w,paginationFilteredModel:_,paginationFilter:F,paginationConfig:l,paginationTemplate:m,paginationClickHandlerTemplate:c,selectableFilteredModel:$,selectableFilter:N,selectableConfig:E,selectableTemplate:P,toggleSelected:H,singleSelectableFilteredModel:O,singleSelectableFilter:y,singleSelectableConfig:A,singleSelectableTemplate:I,toggleSingleSelected:R,paginationNoUrlConfig:v,changePage:k,sortableTemplate:B,sortableModel:z,onSort:L}}}),de={class:"card-contents"},se={class:"card-title"},ie={class:"card-description"},re={class:"card-contents"},pe={class:"card-title"},me={class:"card-description"},ce={class:"card-contents"},ue={class:"card-title"},ge={class:"card-description"},ve={class:"card-contents"},fe={class:"card-title"},be={class:"card-description"},he={class:"grid-card-contents"},Se={class:"card-title"},Fe={class:"card-description"},Ve={class:"card-contents"},Ce={class:"card-title"},Me={class:"card-description"},Te={class:"card-contents"},De={class:"card-title"},_e={class:"card-description"};function Ne(e,a,w,b,D,S){const r=f("neon-card-body"),u=f("neon-input"),m=f("neon-card-list"),c=f("editor"),p=f("neon-stack"),_=f("neon-card"),F=f("component-documentation");return e.menuModel?(K(),X(F,{key:0,headline:e.headline,model:e.menuModel},{default:n(()=>[t(_,null,{default:n(()=>[t(r,null,{default:n(()=>[...a[13]||(a[13]=[o("p",null,[T(" Represent lists of objects as cards. This is intended to be a more responsive replacement for tables. This component will display a list of items as responsive cards. The implementation supports either pagination OR display of a count (x of y) and a "),o("em",null,"Show more"),T(" button to load more results. There is also a header slot for adding filtering or other content above the list. A slot is provided with card "),o("em",null,"model"),T(" & "),o("em",null,"index"),T(" parameters for customising how to display the model for each card. ")],-1)])]),_:1}),t(r,null,{default:n(()=>[t(p,{gap:"l"},{default:n(()=>[a[14]||(a[14]=o("h2",{class:"neon-h3"},"Pagination example",-1)),t(m,{items:e.paginationFilteredModel,pagination:e.paginationConfig,color:"brand"},{header:n(()=>[t(u,{modelValue:e.paginationFilter,"onUpdate:modelValue":a[0]||(a[0]=l=>e.paginationFilter=l),placeholder:"Filter results…",size:"s"},null,8,["modelValue"])]),card:n(({model:l})=>[o("div",de,[o("span",se,s(l.title),1),o("span",ie,s(l.description),1)])]),_:1},8,["items","pagination"]),t(c,{modelValue:e.paginationTemplate,"onUpdate:modelValue":a[1]||(a[1]=l=>e.paginationTemplate=l)},null,8,["modelValue"])]),_:1})]),_:1}),t(r,null,{default:n(()=>[t(p,{gap:"l"},{default:n(()=>[a[15]||(a[15]=o("h2",{class:"neon-h3"},"Pagination with click handler example",-1)),t(m,{items:e.paginationFilteredModel,pagination:e.paginationNoUrlConfig,color:"brand",onPageChange:e.changePage},{header:n(()=>[t(u,{modelValue:e.paginationFilter,"onUpdate:modelValue":a[2]||(a[2]=l=>e.paginationFilter=l),placeholder:"Filter results…",size:"s"},null,8,["modelValue"])]),card:n(({model:l})=>[o("div",re,[o("span",pe,s(l.title),1),o("span",me,s(l.description),1)])]),_:1},8,["items","pagination","onPageChange"]),t(c,{modelValue:e.paginationClickHandlerTemplate,"onUpdate:modelValue":a[3]||(a[3]=l=>e.paginationClickHandlerTemplate=l)},null,8,["modelValue"])]),_:1})]),_:1}),t(r,null,{default:n(()=>[t(p,{gap:"l"},{default:n(()=>[a[16]||(a[16]=o("h2",{class:"neon-h3"},"On demand loading example",-1)),t(m,{items:e.onDemandFilteredModel,"load-on-demand":e.onDemandConfig,color:"brand",onShowMore:e.onDemandShowMore},{header:n(()=>[t(u,{modelValue:e.onDemandFilter,"onUpdate:modelValue":a[4]||(a[4]=l=>e.onDemandFilter=l),placeholder:"Filter results…",size:"s"},null,8,["modelValue"])]),card:n(({model:l,index:v})=>[o("div",ce,[o("span",ue,s(l.title),1),o("span",ge,s(l.description),1)])]),_:1},8,["items","load-on-demand","onShowMore"]),t(c,{modelValue:e.onDemandTemplate,"onUpdate:modelValue":a[5]||(a[5]=l=>e.onDemandTemplate=l)},null,8,["modelValue"])]),_:1})]),_:1}),t(r,null,{default:n(()=>[t(p,{gap:"l"},{default:n(()=>[a[17]||(a[17]=o("h2",{class:"neon-h3"},"Sortable cards example",-1)),t(m,{items:e.sortableModel,sortable:!0,color:"brand",onSort:e.onSort},{card:n(({model:l})=>[o("div",ve,[o("span",fe,s(l.title),1),o("span",be,s(l.description),1)])]),_:1},8,["items","onSort"]),t(c,{modelValue:e.sortableTemplate,"onUpdate:modelValue":a[6]||(a[6]=l=>e.sortableTemplate=l)},null,8,["modelValue"])]),_:1})]),_:1}),t(r,null,{default:n(()=>[t(p,{gap:"l"},{default:n(()=>[a[18]||(a[18]=o("h2",{class:"neon-h3"},"Grid style example",-1)),t(m,{items:e.onDemandFilteredModel,"load-on-demand":e.onDemandConfig,color:"brand","list-style":"grid",onShowMore:e.onDemandShowMore},{header:n(()=>[t(u,{modelValue:e.onDemandFilter,"onUpdate:modelValue":a[7]||(a[7]=l=>e.onDemandFilter=l),placeholder:"Filter results…",size:"s"},null,8,["modelValue"])]),card:n(({model:l,index:v})=>[o("div",he,[o("span",Se,s(l.title),1),o("span",Fe,s(l.description),1)])]),_:1},8,["items","load-on-demand","onShowMore"]),t(c,{modelValue:e.onDemandTemplate,"onUpdate:modelValue":a[8]||(a[8]=l=>e.onDemandTemplate=l)},null,8,["modelValue"])]),_:1})]),_:1}),t(r,null,{default:n(()=>[t(p,{gap:"l"},{default:n(()=>[a[19]||(a[19]=o("h2",{class:"neon-h3"},"Multi select card list example",-1)),t(m,{items:e.selectableFilteredModel,"load-on-demand":e.selectableConfig,selectable:!0,color:"brand",onToggleSelected:e.toggleSelected},{header:n(()=>[t(u,{modelValue:e.selectableFilter,"onUpdate:modelValue":a[9]||(a[9]=l=>e.selectableFilter=l),placeholder:"Filter results…",size:"s"},null,8,["modelValue"])]),card:n(({model:l,index:v})=>[o("div",Ve,[o("span",Ce,s(l.title),1),o("span",Me,s(l.description),1)])]),_:1},8,["items","load-on-demand","onToggleSelected"]),t(c,{modelValue:e.selectableTemplate,"onUpdate:modelValue":a[10]||(a[10]=l=>e.selectableTemplate=l)},null,8,["modelValue"])]),_:1})]),_:1}),t(r,null,{default:n(()=>[t(p,{gap:"l"},{default:n(()=>[a[20]||(a[20]=o("h2",{class:"neon-h3"},"Single select card list example",-1)),t(m,{items:e.singleSelectableFilteredModel,"load-on-demand":e.singleSelectableConfig,multiple:!1,selectable:!0,color:"brand",onToggleSelected:e.toggleSingleSelected},{header:n(()=>[t(u,{modelValue:e.singleSelectableFilter,"onUpdate:modelValue":a[11]||(a[11]=l=>e.singleSelectableFilter=l),placeholder:"Filter results…",size:"s"},null,8,["modelValue"])]),card:n(({model:l,index:v})=>[o("div",Te,[o("span",De,s(l.title),1),o("span",_e,s(l.description),1)])]),_:1},8,["items","load-on-demand","onToggleSelected"]),t(c,{modelValue:e.singleSelectableTemplate,"onUpdate:modelValue":a[12]||(a[12]=l=>e.singleSelectableTemplate=l)},null,8,["modelValue"])]),_:1})]),_:1})]),_:1})]),_:1},8,["headline","model"])):q("",!0)}var $e=W(ne,[["render",Ne]]);export{$e as default};
