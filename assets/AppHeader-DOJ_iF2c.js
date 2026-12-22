import{d as z,n as v,t as y}from"./NeonCardBody-wkjXwSMo.js";import{A as S,Ct as a,Jt as n,O as e,b as N,ht as C,lt as P,t as V,v as i,y as x,yn as A}from"./_plugin-vue_export-helper-Dl-1MJI-.js";import{t as k}from"./NeonButton-DMhVmvZ1.js";import{t as D}from"./NeonStack-DDf5iFl_.js";import{t as H}from"./NeonHeader-C_mJuM63.js";import{t as B}from"./NeonLabel-65B92TZU.js";import{t as T}from"./ComponentDocumentation-D4S2I8FG.js";import{t as M}from"./Editor-Bq_VCZji.js";import{_ as $}from"../index.js";import{t as L}from"./BreadcrumbsFixture-BMOUhwGw.js";var U=S({name:"AppHeader",components:{NeonButton:k,NeonCard:v,NeonCardBody:y,NeonHeader:H,NeonIcon:z,NeonLabel:B,NeonStack:D,ComponentDocumentation:T,Editor:M},setup(){const t=A(null),o="Multi-level header for use in layout components",m=`<neon-header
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
</neon-header>`,d=`<neon-header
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
</neon-header>`,p=`<neon-header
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
</neon-header>`;return P(()=>t.value=$.getComponentConfig("NeonHeader")),{menuModel:t,headline:o,examplePage:m,exampleSection:d,exampleSubsection:p,breadcrumbs:L()}}});function E(t,o,m,d,p,I){const f=a("neon-card-body"),r=a("neon-label"),u=a("neon-icon"),l=a("neon-button"),c=a("neon-header"),b=a("editor"),h=a("neon-stack"),_=a("neon-card"),g=a("component-documentation");return t.menuModel?(C(),x(g,{key:0,headline:t.headline,model:t.menuModel},{default:n(()=>[e(_,null,{default:n(()=>[e(f,null,{default:n(()=>[...o[3]||(o[3]=[i("p",null," A header component consisting of a title, an optional subtitle, actions, labels and breadcrumbs. This component supports different levels of headers including Page, Section & SubSection (`NeonHeaderLevel`). ",-1)])]),_:1}),e(f,null,{default:n(()=>[e(h,{gap:"l"},{default:n(()=>[o[4]||(o[4]=i("h2",{class:"neon-h3"},"Header level examples",-1)),e(c,{"back-button":!0,breadcrumbs:t.breadcrumbs,subtitle:"This is a subtitle",title:"Page title"},{labels:n(()=>[e(r,{color:"success",label:"Published",size:"xs"}),e(u,{class:"app-header__info-icon",color:"info",name:"information-circle"})]),actions:n(()=>[e(l,{"button-style":"outline",color:"high-contrast",label:"Decline",size:"m"}),e(l,{"button-style":"outline",color:"high-contrast",label:"Action",size:"m"}),e(l,{label:"Save",size:"m"})]),_:1},8,["breadcrumbs"]),e(b,{modelValue:t.examplePage,"onUpdate:modelValue":o[0]||(o[0]=s=>t.examplePage=s),language:"html"},null,8,["modelValue"]),o[5]||(o[5]=i("br",null,null,-1)),e(c,{level:"section",subtitle:"This is a subtitle",title:"Section title"},{labels:n(()=>[e(r,{color:"success",label:"Published",size:"xs"}),e(u,{class:"app-header__info-icon",color:"info",name:"information-circle"})]),actions:n(()=>[e(l,{"button-style":"outline",color:"high-contrast",label:"Decline",size:"s"}),e(l,{"button-style":"outline",color:"high-contrast",label:"Action",size:"s"}),e(l,{label:"Save",size:"s"})]),_:1}),e(b,{modelValue:t.exampleSection,"onUpdate:modelValue":o[1]||(o[1]=s=>t.exampleSection=s),language:"html"},null,8,["modelValue"]),o[6]||(o[6]=i("br",null,null,-1)),e(c,{level:"sub-section",subtitle:"This is a subtitle",title:"Sub-section title"},{labels:n(()=>[e(r,{color:"success",label:"Published",size:"xs"}),e(u,{class:"app-header__info-icon",color:"info",name:"information-circle"})]),actions:n(()=>[e(l,{"button-style":"outline",color:"high-contrast",label:"Decline",size:"s"}),e(l,{"button-style":"outline",color:"high-contrast",label:"Action",size:"s"}),e(l,{label:"Save",size:"s"})]),_:1}),e(b,{modelValue:t.exampleSubsection,"onUpdate:modelValue":o[2]||(o[2]=s=>t.exampleSubsection=s),language:"html"},null,8,["modelValue"])]),_:1})]),_:1})]),_:1})]),_:1},8,["headline","model"])):N("",!0)}var W=V(U,[["render",E]]);export{W as default};
