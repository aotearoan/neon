import{n as $,t as B}from"./NeonCardBody-wkjXwSMo.js";import{A as C,B as w,Ct as n,D as h,Jt as o,O as l,St as s,T as M,Ut as P,b,ht as m,lr as A,lt as T,s as V,t as S,v as g,x as N,y as _,yn as L}from"./_plugin-vue_export-helper-Dl-1MJI-.js";import{t as z}from"./NeonHeader-C_mJuM63.js";import{t as E}from"./NeonCardHeader-7ALve56N.js";import{i as D,l as F,r as O,s as H}from"./CssVariablesService--28db80R.js";import{t as I}from"./NeonEmptyState-CcSHVDbP.js";import{t as U}from"./ComponentDocumentation-D4S2I8FG.js";import{t as j}from"./Editor-Bq_VCZji.js";import{_ as q,f as J,i as R}from"../index.js";import{t as G}from"./CardListModelFixture-B_EEjrHQ.js";import{t as K}from"./BreadcrumbsFixture-BMOUhwGw.js";var Q=C({name:"NeonListLayout",components:{NeonSplashLoader:H,NeonEmptyState:I,NeonCardList:O,NeonHeader:z},props:{title:{type:String,required:!0},subtitle:{type:String},breadcrumbs:{type:Array,default:()=>[]},backButton:{type:Boolean,default:!0},backLabel:{type:String,default:"Back"},items:{type:Array,required:!0},initializing:{type:Boolean},loading:{type:Boolean},color:{type:String,default:()=>F.Brand},selectable:{type:Boolean,default:!1},listStyle:{type:String,default:()=>D.List},loadOnDemand:{type:Object},pagination:{type:Object}},emits:["page-change","show-more","toggle-selected"],setup(e,{emit:t,slots:r}){const i=()=>{t("show-more")},d=(a,u)=>{t("toggle-selected",a,u)};return P(()=>e.initializing,async a=>{!a&&e.items.length>0&&window.scrollTo({top:0,left:0,behavior:"instant"})},{immediate:!0}),{emit:t,slots:r,showMore:i,toggleSelected:d,onPageChange:a=>{window.scrollTo({top:0,left:0,behavior:"instant"}),t("page-change",a)}}}}),W={class:"neon-list-layout"};function X(e,t,r,i,d,c){const a=n("neon-splash-loader"),u=n("neon-header"),y=n("neon-card-list");return m(),N("div",W,[e.initializing?(m(),_(a,{key:0,color:"brand"})):e.initializing?b("",!0):(m(),N(V,{key:1},[l(u,{"back-button":e.backButton,"back-label":e.backLabel,breadcrumbs:e.breadcrumbs,subtitle:e.subtitle,title:e.title},M({labels:o(()=>[s(e.$slots,"labels")]),_:2},[e.items.length>0?{name:"actions",fn:o(()=>[s(e.$slots,"actions")]),key:"0"}:void 0]),1032,["back-button","back-label","breadcrumbs","subtitle","title"]),s(e.$slots,"note"),e.items.length>0?(m(),_(y,{key:0,color:e.color,items:e.items,"list-style":e.listStyle,"load-on-demand":e.loadOnDemand,loading:e.loading,pagination:e.pagination,selectable:e.selectable,onPageChange:t[0]||(t[0]=p=>e.emit("page-change",p)),onShowMore:e.showMore,onToggleSelected:e.toggleSelected},{filters:o(()=>[s(e.$slots,"filters")]),header:o(()=>[s(e.$slots,"header")]),card:o(({model:p,index:f})=>[s(e.$slots,"card",A(w({model:p,index:f})))]),_:3},8,["color","items","list-style","load-on-demand","loading","pagination","selectable","onShowMore","onToggleSelected"])):!e.loading&&e.slots.emptyState?s(e.$slots,"emptyState",{key:1}):b("",!0)],64))])}var Y=S(Q,[["render",X]]),Z=e=>({page:1,urlTemplate:"/test?page={page}",total:e,pageSize:10,displayFirstAndLast:!0}),x=C({name:"ListLayout",components:{NeonCard:$,NeonCardBody:B,NeonCardHeader:E,NeonInline:J,NeonPage:R,NeonListLayout:Y,ComponentDocumentation:U,Editor:j},setup(){const e=L(null),t=L("List page layout component"),r=G(20),i=Z(100),d=K(),c=`<neon-list-layout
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
</neon-list-layout>`;return T(()=>e.value=q.getComponentConfig("NeonListLayout")),{menuModel:e,headline:t,templateAll:c,items:r,pagination:i,breadcrumbs:d}}});function ee(e,t,r,i,d,c){const a=n("neon-card-body"),u=n("neon-card-header"),y=n("neon-inline"),p=n("editor"),f=n("neon-card"),v=n("component-documentation");return e.menuModel?(m(),_(v,{key:0,headline:e.headline,model:e.menuModel,class:"list-layout-page"},{default:o(()=>[l(f,null,{default:o(()=>[l(a,null,{default:o(()=>[...t[1]||(t[1]=[g("p",null,[h(" A page level layout component for displaying a list with a page header, filter bar, card list, pagination & an empty state. Use this component directly inside the NeonPage "),g("em",null,"contents"),h(" slot. ")],-1)])]),_:1}),l(u,null,{default:o(()=>[...t[2]||(t[2]=[g("h2",{class:"neon-h3"},"Example",-1)])]),_:1}),l(a,null,{default:o(()=>[l(y,{class:"list-layout-page__example-images",gap:"l"},{default:o(()=>[...t[3]||(t[3]=[g("img",{alt:"list layout example",src:"/neon/images/list-layout.png"},null,-1)])]),_:1})]),_:1}),l(a,null,{default:o(()=>[l(p,{modelValue:e.templateAll,"onUpdate:modelValue":t[0]||(t[0]=k=>e.templateAll=k)},null,8,["modelValue"])]),_:1})]),_:1})]),_:1},8,["headline","model"])):b("",!0)}var me=S(x,[["render",ee]]);export{me as default};
