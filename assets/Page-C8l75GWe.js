import{i as C,n as h,t as G}from"./NeonCardBody-wkjXwSMo.js";import{A as P,Ct as t,Jt as n,O as o,b,ht as k,lt as T,t as V,v as d,y as A,yn as p}from"./_plugin-vue_export-helper-Dl-1MJI-.js";import{t as B}from"./NeonCardHeader-7ALve56N.js";import{t as M}from"./ComponentDocumentation-D4S2I8FG.js";import{t as S}from"./Editor-Bq_VCZji.js";import{_ as w,a as $,i as D,n as E,o as H,r as x}from"../index.js";var J=P({name:"Page",components:{NeonCard:h,NeonCardBody:G,NeonCardHeader:B,NeonGrid:H,NeonGridArea:$,NeonPage:D,NeonSideNav:x,NeonTopNav:E,ComponentDocumentation:M,Editor:S},setup(){const a=p(null),e=p("The basic container for a page"),r=`<neon-page>
  <template #top-nav>
    <neon-top-nav>
      <span>Top Nav content</span>
    </neon-top-nav>
  </template>
  <template #content>
    <neon-side-nav>
      <template #sticky>
        <span>Side nav content</span>
      </template>
    </neon-side-nav>
    <neon-grid id="content" :layouts="layouts">
      <neon-grid-area id="section-content">
        <span>Grid area</span>
      </neon-grid-area>
    </neon-grid>
  </template>
</neon-page>`,s=[{breakpoint:C.All,grid:[["section-content"]]}];return T(()=>a.value=w.getComponentConfig("NeonPage")),{menuModel:a,headline:e,layouts:s,template:r}}}),O={class:"example__output--fixed-content"};function R(a,e,r,s,U,j){const l=t("neon-card-body"),i=t("neon-card-header"),u=t("neon-top-nav"),_=t("neon-side-nav"),m=t("neon-grid-area"),c=t("neon-grid"),f=t("neon-page"),v=t("editor"),N=t("neon-card"),g=t("component-documentation");return a.menuModel?(k(),A(g,{key:0,headline:a.headline,model:a.menuModel},{default:n(()=>[o(N,null,{default:n(()=>[o(l,null,{default:n(()=>[...e[1]||(e[1]=[d("p",null,' A "page" component, this is defined as a wrapper around the contents (NeonGrid, etc) and footer which provides the correct responsive layout accounting for NeonTopNav and NeonSideNav components being used. ',-1)])]),_:1}),o(i,null,{default:n(()=>[...e[2]||(e[2]=[d("h2",{class:"neon-h3"},"Page example",-1)])]),_:1}),o(l,{"full-width":!0},{default:n(()=>[d("div",O,[o(f,null,{"top-nav":n(()=>[o(u,null,{default:n(()=>[...e[3]||(e[3]=[d("span",null,"Top Nav content",-1)])]),_:1})]),content:n(()=>[o(_,null,{sticky:n(()=>[...e[4]||(e[4]=[d("span",null,"Side nav content",-1)])]),_:1}),o(c,{id:"content",layouts:a.layouts},{default:n(()=>[o(m,{id:"section-content"},{default:n(()=>[...e[5]||(e[5]=[d("span",null,"Grid area",-1)])]),_:1})]),_:1},8,["layouts"])]),_:1})])]),_:1}),o(l,null,{default:n(()=>[o(v,{modelValue:a.template,"onUpdate:modelValue":e[0]||(e[0]=y=>a.template=y)},null,8,["modelValue"])]),_:1})]),_:1})]),_:1},8,["headline","model"])):b("",!0)}var Q=V(J,[["render",R]]);export{Q as default};
