import{Bn as l,F as c,Fn as u,Gt as x,I as b,In as A,It as m,Kt as P,Ln as B,Lt as z,Mn as M,Nt as S,On as L,P as d,Pt as D,Sn as p,Tn as _,Un as I,Vn as T,Wn as k,Xn as O,Yn as t,Zn as e,cn as i,in as n,kn as E,ln as s,t as F,tr as h,un as o}from"../index.js";import{n as V,t as f}from"./Editor-Eocvtj6K.js";import{n as w,t as G}from"./ComponentDocumentation-BvhmfJwF.js";import{r as K,t as U}from"./BreadcrumbsFixture-CBgB5Ihy.js";var v,g,y,N,H,C=h((()=>{M(),F(),w(),V(),E(),K(),v="Multi-level header for use in layout components",g=`<neon-header
  title="Page title"
  subtitle="This is a subtitle"
  :back-button="true"
  :breadcrumbs="breadcrumbs"
>
  <template #labels>
    <neon-label color="success" label="Published" size="xs" />
    <neon-icon color="info" name="information-circle" />
  </template>
  <template #actions>
    <neon-button button-style="outline" color="high-contrast" label="Decline" size="m" />
    <neon-button button-style="outline" color="high-contrast" label="Action" size="m" />
    <neon-button label="Save" size="m" />
  </template>
</neon-header>`,y=`<neon-header
  level="section"
  title="Section title"
  subtitle="This is a subtitle"
>
  <template #labels>
    <neon-label color="success" label="Published" size="xs" />
    <neon-icon color="info" name="information-circle" />
  </template>
  <template #actions>
    <neon-button button-style="outline" color="high-contrast" label="Decline" size="s" />
    <neon-button button-style="outline" color="high-contrast" label="Action" size="s" />
    <neon-button label="Save" size="s" />
  </template>
</neon-header>`,N=`<neon-header
  level="sub-section"
  title="Sub-section title"
  subtitle="This is a subtitle"
>
  <template #labels>
    <neon-label color="success" label="Published" size="xs" />
    <neon-icon color="info" name="information-circle" />
  </template>
  <template #actions>
    <neon-button button-style="outline" color="high-contrast" label="Decline" size="s" />
    <neon-button button-style="outline" color="high-contrast" label="Action" size="s" />
    <neon-button label="Save" size="s" />
  </template>
</neon-header>`,H=T({__name:"AppHeader",setup(Z){const r=O(null);return I(()=>r.value=L.getComponentConfig("NeonHeader")),(j,a)=>r.value?(k(),A(G,{key:0,headline:v,model:r.value},{default:t(()=>[l(e(D),null,{default:t(()=>[l(e(S),null,{default:t(()=>[...a[0]||(a[0]=[u("p",null," A header component consisting of a title, an optional subtitle, actions, labels and breadcrumbs. This component supports different levels of headers including Page, Section & SubSection (`NeonHeaderLevel`). ",-1)])]),_:1}),l(e(S),null,{default:t(()=>[l(e(x),{gap:e(P).Large},{default:t(()=>[a[1]||(a[1]=u("h2",{class:"neon-h3"},"Header level examples",-1)),l(e(m),{"back-button":!0,breadcrumbs:e(U)(),subtitle:"This is a subtitle",title:"Page title"},{labels:t(()=>[l(e(d),{color:e(c).Success,size:e(b).ExtraSmall,label:"Published"},null,8,["color","size"]),l(e(p),{color:e(_).Info,class:"app-header__info-icon",name:"information-circle"},null,8,["color"])]),actions:t(()=>[l(e(n),{"button-style":e(i).Outline,color:e(s).HighContrast,size:e(o).Medium,label:"Decline"},null,8,["button-style","color","size"]),l(e(n),{"button-style":e(i).Outline,color:e(s).HighContrast,size:e(o).Medium,label:"Action"},null,8,["button-style","color","size"]),l(e(n),{size:e(o).Medium,label:"Save"},null,8,["size"])]),_:1},8,["breadcrumbs"]),l(f,{"model-value":g,language:"html"}),a[2]||(a[2]=u("br",null,null,-1)),l(e(m),{level:e(z).Section,subtitle:"This is a subtitle",title:"Section title"},{labels:t(()=>[l(e(d),{color:e(c).Success,size:e(b).ExtraSmall,label:"Published"},null,8,["color","size"]),l(e(p),{color:e(_).Info,class:"app-header__info-icon",name:"information-circle"},null,8,["color"])]),actions:t(()=>[l(e(n),{"button-style":e(i).Outline,color:e(s).HighContrast,size:e(o).Small,label:"Decline"},null,8,["button-style","color","size"]),l(e(n),{"button-style":e(i).Outline,color:e(s).HighContrast,size:e(o).Small,label:"Action"},null,8,["button-style","color","size"]),l(e(n),{size:e(o).Small,label:"Save"},null,8,["size"])]),_:1},8,["level"]),l(f,{"model-value":y,language:"html"}),a[3]||(a[3]=u("br",null,null,-1)),l(e(m),{level:e(z).SubSection,subtitle:"This is a subtitle",title:"Sub-section title"},{labels:t(()=>[l(e(d),{color:e(c).Success,size:e(b).ExtraSmall,label:"Published"},null,8,["color","size"]),l(e(p),{color:e(_).Info,class:"app-header__info-icon",name:"information-circle"},null,8,["color"])]),actions:t(()=>[l(e(n),{"button-style":e(i).Outline,color:e(s).HighContrast,size:e(o).Small,label:"Decline"},null,8,["button-style","color","size"]),l(e(n),{"button-style":e(i).Outline,color:e(s).HighContrast,size:e(o).Small,label:"Action"},null,8,["button-style","color","size"]),l(e(n),{size:e(o).Small,label:"Save"},null,8,["size"])]),_:1},8,["level"]),l(f,{"model-value":N,language:"html"})]),_:1},8,["gap"])]),_:1})]),_:1})]),_:1},8,["model"])):B("",!0)}})})),W=h((()=>{})),X,Y=h((()=>{C(),C(),W(),X=H}));Y();export{X as default};
