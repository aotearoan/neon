import{i as k,n as C,o as G,t as h}from"./NeonCardBody-wkjXwSMo.js";import{A as w,Ct as l,D as r,Jt as o,O as a,b as V,ht as A,lt as T,t as x,v as n,y as S,yn as s}from"./_plugin-vue_export-helper-Dl-1MJI-.js";import{t as M}from"./NeonStack-DDf5iFl_.js";import{t as B}from"./NeonCardHeader-7ALve56N.js";import{t as E}from"./ComponentDocumentation-D4S2I8FG.js";import{t as L}from"./Editor-Bq_VCZji.js";import{_ as R,a as U,o as $}from"../index.js";var D=w({name:"Grid",components:{NeonCard:C,NeonCardBody:h,NeonCardHeader:B,NeonGrid:$,NeonGridArea:U,NeonLink:G,NeonStack:M,ComponentDocumentation:E,Editor:L},setup(){const t=s(null),e=s("Use CSS grid for page content"),u=[{breakpoint:k.All,grid:[["section-content"]]}],p=`<neon-grid id="content" :layouts="layouts">
  <neon-grid-area id="section-content">
    <span>Grid area (scroll me)</span>
  </neon-grid-area>
</neon-grid>`,m=s(`const layouts = [
  {
    breakpoint: NeonResponsive.LargerThanTablet,
    grid: [['area1', 'area2', 'area3', 'area4']],
  },
  {
    breakpoint: NeonResponsive.Tablet,
    grid: [
      ['area1', 'area1', 'area2'],
      ['area3', 'area4', 'area4'],
    ],
  },
  {
    breakpoint: NeonResponsive.MobileLarge,
    grid: [
      ['area1'],
      ['area2'],
      ['area3'],
      ['area4'],
    ],
  },
];`);return T(()=>t.value=R.getComponentConfig("NeonGrid")),{menuModel:t,headline:e,template:p,layoutExample:m,layouts:u}}}),H={class:"example__output--fixed-content"};function j(t,e,u,p,m,q){const y=l("neon-card-header"),_=l("neon-grid-area"),N=l("neon-grid"),i=l("neon-card-body"),f=l("editor"),g=l("neon-card"),c=l("neon-link"),v=l("neon-stack"),b=l("component-documentation");return t.menuModel?(A(),S(b,{key:0,headline:t.headline,model:t.menuModel},{default:o(()=>[a(g,null,{default:o(()=>[a(y,null,{default:o(()=>[...e[2]||(e[2]=[n("h2",{class:"neon-h3"},"Grid example",-1)])]),_:1}),a(i,{"full-width":!0},{default:o(()=>[n("div",H,[a(N,{id:"content",layouts:t.layouts},{default:o(()=>[a(_,{id:"section-content"},{default:o(()=>[...e[3]||(e[3]=[n("span",null,"Grid area (scroll me)",-1)])]),_:1})]),_:1},8,["layouts"])])]),_:1}),a(i,null,{default:o(()=>[a(f,{modelValue:t.template,"onUpdate:modelValue":e[0]||(e[0]=d=>t.template=d)},null,8,["modelValue"])]),_:1})]),_:1})]),description:o(()=>[a(g,null,{default:o(()=>[a(i,null,{default:o(()=>[a(v,{gap:"l"},{default:o(()=>[e[11]||(e[11]=n("p",null," A CSS grid component for top level layout within a page. This component provides functionality to dynamically generate the grid CSS and inject it into the page as well as defining the grid for different responsive breakpoints. The defined grid can be updated programmatically which is useful for adding/removing items from the grid. ",-1)),e[12]||(e[12]=n("p",null," NeonGrid provides a slot for a set of NeonGridArea components, defining the contents for the various grid areas on the page. ",-1)),n("p",null,[e[5]||(e[5]=r(" Place ",-1)),a(c,{href:"/layout/grid#api"},{default:o(()=>[...e[4]||(e[4]=[r("NeonGridArea",-1)])]),_:1}),e[6]||(e[6]=r(" components inside the NeonGrid default slot, providing each with a unique id. Then create the ",-1)),e[7]||(e[7]=n("em",null,"layouts",-1)),e[8]||(e[8]=r(" property of NeonGrid, using these ids, describing the desired layouts at different breakpoints. Use the ",-1)),e[9]||(e[9]=n("em",null,"All",-1)),e[10]||(e[10]=r(" breakpoint to define a single global layout. ",-1))]),e[13]||(e[13]=n("p",null,[r(" Here is an example layout for a grid with 4 NeonGridAreas with ids "),n("em",null,"area1"),r(", "),n("em",null,"area2"),r(", "),n("em",null,"area3"),r(", "),n("em",null,"area4"),r(": ")],-1)),a(f,{modelValue:t.layoutExample,"onUpdate:modelValue":e[1]||(e[1]=d=>t.layoutExample=d),language:"typescript"},null,8,["modelValue"]),e[14]||(e[14]=n("p",null," This is a very simple example where the grid is a single row at larger sizes, wraps to a 2x3 grid on tablet (with area1 and area4 taking up two columns and area2 and area3 taking only one column), then a single column on mobile. ",-1)),e[15]||(e[15]=n("p",null," This approach can be used to create very complex layouts that differ immensely at responsive breakpoints. For example, grid areas can be: added, removed, reordered or even change shape at specific breakpoints. ",-1))]),_:1})]),_:1})]),_:1})]),_:1},8,["headline","model"])):V("",!0)}var Q=x(D,[["render",j]]);export{Q as default};
