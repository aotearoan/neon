import{n as z,t as C}from"./NeonCardBody-wkjXwSMo.js";import{A as y,Ct as n,Jt as p,O as a,b as N,ht as k,lt as P,t as b,v as r,y as v,yn as m}from"./_plugin-vue_export-helper-Dl-1MJI-.js";import{t as V}from"./NeonStack-DDf5iFl_.js";import{c as B}from"./CssVariablesService--28db80R.js";import{t as M}from"./ComponentDocumentation-D4S2I8FG.js";import{t as $}from"./Editor-Bq_VCZji.js";import{_ as w}from"../index.js";var D=y({name:"Pagination",components:{NeonPagination:B,NeonCard:z,NeonCardBody:C,NeonStack:V,ComponentDocumentation:M,Editor:$},setup(){const t=m(null),o=m("Display pagination controls for a list of items"),u=`<neon-pagination :total="77" :page-size="20" :page="1" url-template="https://aotearoan.com?page={page}" />
<neon-pagination :total="100" :page-size="20" :page="1" url-template="https://aotearoan.com?page={page}" />
<neon-pagination :total="120" :page-size="20" :page="1" url-template="https://aotearoan.com?page={page}" />
<neon-pagination :total="4936" :page-size="20" :page="2" url-template="https://aotearoan.com?page={page}" />
<neon-pagination :total="4936" :page-size="20" :page="3" url-template="https://aotearoan.com?page={page}" />
<neon-pagination :total="4936" :page-size="20" :page="4" url-template="https://aotearoan.com?page={page}" />
<neon-pagination :total="4936" :page-size="20" :page="5" url-template="https://aotearoan.com?page={page}" />
<neon-pagination
  :total="4936"
  :page-size="20"
  :page="243"
  url-template="https://aotearoan.com?page={page}"
/>
<neon-pagination
  :total="4936"
  :page-size="20"
  :page="244"
  url-template="https://aotearoan.com?page={page}"
/>
<neon-pagination
  :total="4936"
  :page-size="20"
  :page="245"
  url-template="https://aotearoan.com?page={page}"
/>
<neon-pagination
  :total="4936"
  :page-size="20"
  :page="246"
  url-template="https://aotearoan.com?page={page}"
/>
<neon-pagination
  :total="4936"
  :page-size="20"
  :page="247"
  url-template="https://aotearoan.com?page={page}"
/>
<neon-pagination
  :total="4936"
  :page-size="20"
  :page="9"
  url-template="https://aotearoan.com?page={page}"
  display-first-and-last
/>`,g=m(1),d='<neon-pagination :total="77" :page-size="20" :page="page" @page-change="changePage" />',c=l=>{g.value=l};return P(()=>t.value=w.getComponentConfig("NeonPagination")),{menuModel:t,headline:o,template:u,templateClickable:d,page:g,changePage:c}}});function E(t,o,u,g,d,c){const l=n("neon-stack"),s=n("neon-card-body"),e=n("neon-pagination"),h=n("editor"),f=n("neon-card"),_=n("component-documentation");return t.menuModel?(k(),v(_,{key:0,headline:t.headline,model:t.menuModel},{default:p(()=>[a(f,null,{default:p(()=>[a(s,null,{default:p(()=>[a(l,{gap:"l"},{default:p(()=>[...o[2]||(o[2]=[r("p",null," A pagination component that displays a list of page numbers and allows the user to navigate between pages. Typically, the component displays the first and last page numbers and 3 pages before and after the current page. ",-1)])]),_:1})]),_:1}),a(s,null,{default:p(()=>[o[3]||(o[3]=r("h2",{class:"neon-h3"},"Layout Examples",-1)),a(l,{gap:"l"},{default:p(()=>[a(e,{page:1,"page-size":20,total:77,"url-template":"https://aotearoan.com?page={page}"}),a(e,{page:1,"page-size":20,total:100,"url-template":"https://aotearoan.com?page={page}"}),a(e,{page:1,"page-size":20,total:120,"url-template":"https://aotearoan.com?page={page}"}),a(e,{page:2,"page-size":20,total:4936,"url-template":"https://aotearoan.com?page={page}"}),a(e,{page:3,"page-size":20,total:4936,"url-template":"https://aotearoan.com?page={page}"}),a(e,{page:4,"page-size":20,total:4936,"url-template":"https://aotearoan.com?page={page}"}),a(e,{page:5,"page-size":20,total:4936,"url-template":"https://aotearoan.com?page={page}"}),a(e,{page:243,"page-size":20,total:4936,"url-template":"https://aotearoan.com?page={page}"}),a(e,{page:244,"page-size":20,total:4936,"url-template":"https://aotearoan.com?page={page}"}),a(e,{page:245,"page-size":20,total:4936,"url-template":"https://aotearoan.com?page={page}"}),a(e,{page:246,"page-size":20,total:4936,"url-template":"https://aotearoan.com?page={page}"}),a(e,{page:247,"page-size":20,total:4936,"url-template":"https://aotearoan.com?page={page}"}),a(e,{page:9,"page-size":20,total:4936,"display-first-and-last":"","url-template":"https://aotearoan.com?page={page}"}),a(h,{modelValue:t.template,"onUpdate:modelValue":o[0]||(o[0]=i=>t.template=i)},null,8,["modelValue"])]),_:1})]),_:1}),a(s,null,{default:p(()=>[o[4]||(o[4]=r("h2",{class:"neon-h3"},"Click handler examples",-1)),a(l,{gap:"l"},{default:p(()=>[a(e,{page:t.page,"page-size":20,total:77,onPageChange:t.changePage},null,8,["page","onPageChange"]),a(h,{modelValue:t.templateClickable,"onUpdate:modelValue":o[1]||(o[1]=i=>t.templateClickable=i)},null,8,["modelValue"])]),_:1})]),_:1})]),_:1})]),_:1},8,["headline","model"])):N("",!0)}var j=b(D,[["render",E]]);export{j as default};
