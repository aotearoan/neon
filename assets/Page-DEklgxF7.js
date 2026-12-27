import{Bn as n,Fn as o,Ft as v,H as c,In as g,Ln as N,Mn as y,Nt as s,On as C,Pt as P,S as k,Un as x,V as M,Vn as h,Wn as B,Xn as d,Yn as e,Zn as a,a as G,jt as S,kn as T,t as V,tr as p,v as b}from"../index.js";import{n as w,t as A}from"./Editor-Eocvtj6K.js";import{n as D,t as E}from"./ComponentDocumentation-BvhmfJwF.js";var i,u,_,r=p((()=>{y(),V(),D(),w(),T(),i={class:"example__output--fixed-content"},u=`<neon-page>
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
</neon-page>`,_=h({__name:"Page",setup(j){const l=d(null),f=d("The basic container for a page"),m=[{breakpoint:v.All,grid:[["section-content"]]}];return x(()=>l.value=C.getComponentConfig("NeonPage")),(I,t)=>l.value?(B(),g(E,{key:0,headline:f.value,model:l.value},{default:e(()=>[n(a(P),null,{default:e(()=>[n(a(s),null,{default:e(()=>[...t[0]||(t[0]=[o("p",null,' A "page" component, this is defined as a wrapper around the contents (NeonGrid, etc) and footer which provides the correct responsive layout accounting for NeonTopNav and NeonSideNav components being used. ',-1)])]),_:1}),n(a(S),null,{default:e(()=>[...t[1]||(t[1]=[o("h2",{class:"neon-h3"},"Page example",-1)])]),_:1}),n(a(s),{"full-width":!0},{default:e(()=>[o("div",i,[n(a(k),null,{"top-nav":e(()=>[n(a(G),null,{default:e(()=>[...t[2]||(t[2]=[o("span",null,"Top Nav content",-1)])]),_:1})]),content:e(()=>[n(a(b),null,{sticky:e(()=>[...t[3]||(t[3]=[o("span",null,"Side nav content",-1)])]),_:1}),n(a(c),{id:"content",layouts:m},{default:e(()=>[n(a(M),{id:"section-content"},{default:e(()=>[...t[4]||(t[4]=[o("span",null,"Grid area",-1)])]),_:1})]),_:1})]),_:1})])]),_:1}),n(a(s),null,{default:e(()=>[n(A,{"model-value":u})]),_:1})]),_:1})]),_:1},8,["headline","model"])):N("",!0)}})})),F,H=p((()=>{r(),r(),F=_}));H();export{F as default};
