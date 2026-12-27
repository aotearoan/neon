import{Bn as e,Fn as l,In as y,Kt as f,Ln as c,Mn as g,Nt as s,On as v,Pt as L,Un as h,Ut as N,Vn as b,Wn as C,Xn as u,Yn as t,Zn as a,jt as x,kn as M,t as B,tr as o,zn as r}from"../index.js";import{n as V,t as k}from"./Editor-Eocvtj6K.js";import{n as I,t as U}from"./ComponentDocumentation-BvhmfJwF.js";var w,E=o((()=>{w="/neon/images/list-layout.png"})),p,_,m=o((()=>{g(),E(),B(),I(),V(),M(),p=`<neon-list-layout
  title="Inventory"
  :items="items"
  :pagination="pagination"
  :breadcrumbs="breadcrumbs"
>
  <template #actions>
    <neon-button button-style="outline" color="high-contrast" label="Upload multiple items" />
    <neon-button label="New item" />
  </template>
  <template #filters>
    <neon-filter-bar>
      <neon-search-filter v-model="searchString" search-count="searchCount" />
    </neon-filter-bar>
  </template>
  <template #header>
    <span>Item</span>
    <span>Price</span>
  </template>
  <template #empty-state>
    <neon-empty-state
      title="No items found"
      description="Try changing your search criteria"
    />
  </template>
</neon-list-layout>`,_=b({__name:"ListLayout",setup(D){const i=u(null),d=u("List page layout component");return h(()=>i.value=v.getComponentConfig("NeonListLayout")),(S,n)=>i.value?(C(),y(U,{key:0,headline:d.value,model:i.value,class:"list-layout-page"},{default:t(()=>[e(a(L),null,{default:t(()=>[e(a(s),null,{default:t(()=>[...n[0]||(n[0]=[l("p",null,[r(" A page level layout component for displaying a list with a page header, filter bar, card list, pagination & an empty state. Use this component directly inside the NeonPage "),l("em",null,"contents"),r(" slot. ")],-1)])]),_:1}),e(a(x),null,{default:t(()=>[...n[1]||(n[1]=[l("h2",{class:"neon-h3"},"Example",-1)])]),_:1}),e(a(s),null,{default:t(()=>[e(a(N),{gap:a(f).Large,class:"list-layout-page__example-images"},{default:t(()=>[...n[2]||(n[2]=[l("img",{alt:"list layout example",src:"/neon/images/list-layout.png"},null,-1)])]),_:1},8,["gap"])]),_:1}),e(a(s),null,{default:t(()=>[e(k,{"model-value":p})]),_:1})]),_:1})]),_:1},8,["headline","model"])):c("",!0)}})})),P=o((()=>{})),z,A=o((()=>{m(),m(),P(),z=_}));A();export{z as default};
