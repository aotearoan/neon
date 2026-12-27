import{Bn as n,Fn as a,Ft as b,Gt as G,H as k,In as h,Kt as w,Ln as x,Mn as C,Nt as l,On as T,Pt as s,Un as S,V as A,Vn as M,Wn as c,Xn as d,Yn as t,Zn as o,jt as L,kn as V,t as B,tr as g,vn as R,zn as r}from"../index.js";import{n as z,t as u}from"./Editor-Eocvtj6K.js";import{n as E,t as F}from"./ComponentDocumentation-BvhmfJwF.js";var p,m,v,f=g((()=>{C(),B(),E(),V(),z(),p={class:"example__output--fixed-content"},m=`<neon-grid id="content" :layouts="layouts">
  <neon-grid-area id="section-content">
    <span>Grid area (scroll me)</span>
  </neon-grid-area>
</neon-grid>`,v=M({__name:"Grid",setup(j){const i=d(null),_=d("Use CSS grid for page content"),y=[{breakpoint:b.All,grid:[["section-content"]]}],N=d(`const layouts = [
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
];`);return S(()=>i.value=T.getComponentConfig("NeonGrid")),(D,e)=>i.value?(c(),h(F,{key:0,headline:_.value,model:i.value},{default:t(()=>[n(o(s),null,{default:t(()=>[n(o(L),null,{default:t(()=>[...e[0]||(e[0]=[a("h2",{class:"neon-h3"},"Grid example",-1)])]),_:1}),n(o(l),{"full-width":!0},{default:t(()=>[a("div",p,[n(o(k),{id:"content",layouts:y},{default:t(()=>[n(o(A),{id:"section-content"},{default:t(()=>[...e[1]||(e[1]=[a("span",null,"Grid area (scroll me)",-1)])]),_:1})]),_:1})])]),_:1}),n(o(l),null,{default:t(()=>[n(u,{"model-value":m})]),_:1})]),_:1})]),description:t(()=>[n(o(s),null,{default:t(()=>[n(o(l),null,{default:t(()=>[n(o(G),{gap:o(w).Large},{default:t(()=>[e[9]||(e[9]=a("p",null," A CSS grid component for top level layout within a page. This component provides functionality to dynamically generate the grid CSS and inject it into the page as well as defining the grid for different responsive breakpoints. The defined grid can be updated programmatically which is useful for adding/removing items from the grid. ",-1)),e[10]||(e[10]=a("p",null," NeonGrid provides a slot for a set of NeonGridArea components, defining the contents for the various grid areas on the page. ",-1)),a("p",null,[e[3]||(e[3]=r(" Place ",-1)),n(o(R),{href:"/layout/grid#api"},{default:t(()=>[...e[2]||(e[2]=[r("NeonGridArea",-1)])]),_:1}),e[4]||(e[4]=r(" components inside the NeonGrid default slot, providing each with a unique id. Then create the ",-1)),e[5]||(e[5]=a("em",null,"layouts",-1)),e[6]||(e[6]=r(" property of NeonGrid, using these ids, describing the desired layouts at different breakpoints. Use the ",-1)),e[7]||(e[7]=a("em",null,"All",-1)),e[8]||(e[8]=r(" breakpoint to define a single global layout. ",-1))]),e[11]||(e[11]=a("p",null,[r(" Here is an example layout for a grid with 4 NeonGridAreas with ids "),a("em",null,"area1"),r(", "),a("em",null,"area2"),r(", "),a("em",null,"area3"),r(", "),a("em",null,"area4"),r(": ")],-1)),n(u,{"model-value":N.value,language:"typescript"},null,8,["model-value"]),e[12]||(e[12]=a("p",null," This is a very simple example where the grid is a single row at larger sizes, wraps to a 2x3 grid on tablet (with area1 and area4 taking up two columns and area2 and area3 taking only one column), then a single column on mobile. ",-1)),e[13]||(e[13]=a("p",null," This approach can be used to create very complex layouts that differ immensely at responsive breakpoints. For example, grid areas can be: added, removed, reordered or even change shape at specific breakpoints. ",-1))]),_:1},8,["gap"])]),_:1})]),_:1})]),_:1},8,["headline","model"])):x("",!0)}})})),H,U=g((()=>{f(),f(),H=v}));U();export{H as default};
