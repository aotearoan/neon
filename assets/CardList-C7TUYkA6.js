import{$n as i,At as u,Bn as a,Fn as n,Gt as m,In as Me,Kt as g,Ln as xe,Mn as ze,Nt as c,On as Ve,Pn as p,Pt as ye,St as Le,Un as Ne,Vn as Te,Wn as De,Xn as r,Yn as o,Zn as e,kn as Be,pn as C,t as we,tn as F,tr as T,yt as v,zn as N}from"../index.js";import{n as ke,t as _}from"./Editor-Eocvtj6K.js";import{n as Ue,t as Pe}from"./ComponentDocumentation-BvhmfJwF.js";var h,$e=T((()=>{h=(D,M,x=0,f=!1)=>{const S=[];for(let d=x;d<D+x;d++)S.push({model:{id:`${d+1}`,title:`Title ${d+1}`,description:`Description ${d+1}`},href:M,disabled:d===D+x-1,selected:f&&d<2});return S}})),O,A,I,R,j,H,K,W,X,Y,Z,q,J,Q,ee,le,ae,te,ne,oe,se,k,de,ie,re,ce,pe,me,ue=T((()=>{ze(),Ue(),ke(),Be(),we(),$e(),O={class:"card-contents"},A={class:"card-title"},I={class:"card-description"},R={class:"card-contents"},j={class:"card-title"},H={class:"card-description"},K={class:"card-contents"},W={class:"card-title"},X={class:"card-description"},Y={class:"card-contents"},Z={class:"card-title"},q={class:"card-description"},J={class:"grid-card-contents"},Q={class:"card-title"},ee={class:"card-description"},le={class:"card-contents"},ae={class:"card-title"},te={class:"card-description"},ne={class:"card-contents"},oe={class:"card-title"},se={class:"card-description"},k=`<neon-card-list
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
</neon-card-list>`,de=`<neon-card-list :items="paginationFilteredModel" :pagination="paginationConfig" color="brand">
  <template #header>
    <neon-input v-model="paginationFilter" placeholder="Filter results…" size="s" />
  </template>
  <template #card="{ model, index }">
    <div class="card-contents">
      <span class="card-title">{{ model.title }}</span>
      <span class="card-description">{{ model.description }}</span>
    </div>
  </template>
</neon-card-list>`,ie=`<neon-card-list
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
</neon-card-list>`,re=`<neon-card-list :items="sortableModel" :sortable="true" color="brand" @sort="onSort">
  <template #card="{ model }">
    <div class="card-contents">
      <span class="card-title">{{ model.title }}</span>
      <span class="card-description">{{ model.description }}</span>
    </div>
  </template>
</neon-card-list>`,ce=`<neon-card-list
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
</neon-card-list>`,pe=`<neon-card-list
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
</neon-card-list>`,me=Te({__name:"CardList",setup(D){const M=r(null),x=r("Display a list of cards"),f=r(h(5,"http://getskeleton.com")),S=p(()=>d.value===""?f.value:f.value.filter(s=>(s.model.title+s.model.description).includes(d.value))),d=r(""),U=p(()=>({total:d.value===""?10:S.value.length})),P=()=>{f.value=[...f.value,...h(5,"http://getskeleton.com",5)]},$=r(h(5,"http://getskeleton.com")),E=p(()=>b.value===""?$.value:$.value.filter(s=>(s.model.title+s.model.description).includes(b.value))),b=r(""),ge=p(()=>({page:1,urlTemplate:"entity/?page={page}",pageSize:2,total:100})),B=r({page:1,pageSize:2,total:100}),ve=s=>{B.value={...B.value,page:s}},G=r(h(5,void 0,0,!0)),_e=s=>{G.value=s},z=r(h(5,void 0,0,!0)),he=p(()=>y.value===""?z.value:z.value.filter(s=>(s.model.title+s.model.description).includes(y.value))),y=r(""),fe=p(()=>({page:1,urlTemplate:"entity/?page={page}",pageSize:2,total:100})),Se=(s,t)=>{z.value.filter(l=>l.model.id===s).map(l=>l.selected=t),z.value=[...z.value]},V=r(h(5,void 0,0,!0)),be=p(()=>L.value===""?V.value:V.value.filter(s=>(s.model.title+s.model.description).includes(L.value))),L=r(""),Ce=p(()=>({page:1,urlTemplate:"entity/?page={page}",pageSize:2,total:100})),Fe=s=>{V.value.forEach(t=>t.selected=s===t.model.id),V.value=[...V.value]};return Ne(()=>M.value=Ve.getComponentConfig("NeonCardList")),(s,t)=>M.value?(De(),Me(Pe,{key:0,headline:x.value,model:M.value},{default:o(()=>[a(e(ye),null,{default:o(()=>[a(e(c),null,{default:o(()=>[...t[6]||(t[6]=[n("p",null,[N(" Represent lists of objects as cards. This is intended to be a more responsive replacement for tables. This component will display a list of items as responsive cards. The implementation supports either pagination OR display of a count (x of y) and a "),n("em",null,"Show more"),N(" button to load more results. There is also a header slot for adding filtering or other content above the list. A slot is provided with card "),n("em",null,"model"),N(" & "),n("em",null,"index"),N(" parameters for customising how to display the model for each card. ")],-1)])]),_:1}),a(e(c),null,{default:o(()=>[a(e(m),{gap:e(g).Large},{default:o(()=>[t[7]||(t[7]=n("h2",{class:"neon-h3"},"Pagination example",-1)),a(e(v),{color:e(u).Brand,items:E.value,pagination:ge.value},{header:o(()=>[a(e(F),{modelValue:b.value,"onUpdate:modelValue":t[0]||(t[0]=l=>b.value=l),size:e(C).Small,placeholder:"Filter results…"},null,8,["modelValue","size"])]),card:o(({model:l})=>[n("div",O,[n("span",A,i(l.title),1),n("span",I,i(l.description),1)])]),_:1},8,["color","items","pagination"]),a(_,{"model-value":de})]),_:1},8,["gap"])]),_:1}),a(e(c),null,{default:o(()=>[a(e(m),{gap:e(g).Large},{default:o(()=>[t[8]||(t[8]=n("h2",{class:"neon-h3"},"Pagination with click handler example",-1)),a(e(v),{color:e(u).Brand,items:E.value,pagination:B.value,onPageChange:ve},{header:o(()=>[a(e(F),{modelValue:b.value,"onUpdate:modelValue":t[1]||(t[1]=l=>b.value=l),size:e(C).Small,placeholder:"Filter results…"},null,8,["modelValue","size"])]),card:o(({model:l})=>[n("div",R,[n("span",j,i(l.title),1),n("span",H,i(l.description),1)])]),_:1},8,["color","items","pagination"]),a(_,{"model-value":ie})]),_:1},8,["gap"])]),_:1}),a(e(c),null,{default:o(()=>[a(e(m),{gap:e(g).Large},{default:o(()=>[t[9]||(t[9]=n("h2",{class:"neon-h3"},"On demand loading example",-1)),a(e(v),{color:e(u).Brand,items:S.value,"load-on-demand":U.value,onShowMore:P},{header:o(()=>[a(e(F),{modelValue:d.value,"onUpdate:modelValue":t[2]||(t[2]=l=>d.value=l),size:e(C).Small,placeholder:"Filter results…"},null,8,["modelValue","size"])]),card:o(({model:l,index:w})=>[n("div",K,[n("span",W,i(l.title),1),n("span",X,i(l.description),1)])]),_:1},8,["color","items","load-on-demand"]),a(_,{"model-value":k})]),_:1},8,["gap"])]),_:1}),a(e(c),null,{default:o(()=>[a(e(m),{gap:e(g).Large},{default:o(()=>[t[10]||(t[10]=n("h2",{class:"neon-h3"},"Sortable cards example",-1)),a(e(v),{color:e(u).Brand,items:G.value,sortable:!0,onSort:_e},{card:o(({model:l})=>[n("div",Y,[n("span",Z,i(l.title),1),n("span",q,i(l.description),1)])]),_:1},8,["color","items"]),a(_,{"model-value":re})]),_:1},8,["gap"])]),_:1}),a(e(c),null,{default:o(()=>[a(e(m),{gap:e(g).Large},{default:o(()=>[t[11]||(t[11]=n("h2",{class:"neon-h3"},"Grid style example",-1)),a(e(v),{color:e(u).Brand,items:S.value,"list-style":e(Le).Grid,"load-on-demand":U.value,onShowMore:P},{header:o(()=>[a(e(F),{modelValue:d.value,"onUpdate:modelValue":t[3]||(t[3]=l=>d.value=l),size:e(C).Small,placeholder:"Filter results…"},null,8,["modelValue","size"])]),card:o(({model:l,index:w})=>[n("div",J,[n("span",Q,i(l.title),1),n("span",ee,i(l.description),1)])]),_:1},8,["color","items","list-style","load-on-demand"]),a(_,{"model-value":k})]),_:1},8,["gap"])]),_:1}),a(e(c),null,{default:o(()=>[a(e(m),{gap:e(g).Large},{default:o(()=>[t[12]||(t[12]=n("h2",{class:"neon-h3"},"Multi select card list example",-1)),a(e(v),{color:e(u).Brand,items:he.value,"load-on-demand":fe.value,selectable:!0,onToggleSelected:Se},{header:o(()=>[a(e(F),{modelValue:y.value,"onUpdate:modelValue":t[4]||(t[4]=l=>y.value=l),size:e(C).Small,placeholder:"Filter results…"},null,8,["modelValue","size"])]),card:o(({model:l,index:w})=>[n("div",le,[n("span",ae,i(l.title),1),n("span",te,i(l.description),1)])]),_:1},8,["color","items","load-on-demand"]),a(_,{"model-value":ce})]),_:1},8,["gap"])]),_:1}),a(e(c),null,{default:o(()=>[a(e(m),{gap:e(g).Large},{default:o(()=>[t[13]||(t[13]=n("h2",{class:"neon-h3"},"Single select card list example",-1)),a(e(v),{color:e(u).Brand,items:be.value,"load-on-demand":Ce.value,multiple:!1,selectable:!0,onToggleSelected:Fe},{header:o(()=>[a(e(F),{modelValue:L.value,"onUpdate:modelValue":t[5]||(t[5]=l=>L.value=l),size:e(C).Small,placeholder:"Filter results…"},null,8,["modelValue","size"])]),card:o(({model:l,index:w})=>[n("div",ne,[n("span",oe,i(l.title),1),n("span",se,i(l.description),1)])]),_:1},8,["color","items","load-on-demand"]),a(_,{"model-value":pe})]),_:1},8,["gap"])]),_:1})]),_:1})]),_:1},8,["headline","model"])):xe("",!0)}})})),Ee=T((()=>{})),Ge,Oe=T((()=>{ue(),ue(),Ee(),Ge=me}));Oe();export{Ge as default};
