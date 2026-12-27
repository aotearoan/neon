import{Bn as t,Fn as n,Gt as u,In as w,Kt as r,Ln as L,Mn as x,Nt as m,On as U,Pt as d,U as c,Un as B,Ut as h,Vn as E,W as f,Wn as M,Xn as g,Yn as a,Zn as e,in as s,kn as S,ln as b,t as V,tn as i,tr as v,zn as l}from"../index.js";import{n as J,t as _}from"./Editor-Eocvtj6K.js";import{n as T,t as A}from"./ComponentDocumentation-BvhmfJwF.js";var C,y=v((()=>{x(),V(),T(),J(),S(),C=E({__name:"Form",setup(z){const p=g(null),N=g("Build forms with content and action slots that can switch to sticky actions"),k=`<neon-form gap="m" button-position-type="${f.Auto}">
  <template #content>
    <neon-stack gap="m">
      <p>Use the content slot for fields and supporting copy.</p>
      <neon-input placeholder="First name" />
      <neon-input placeholder="Last name" />
      <neon-input placeholder="Email" />
      <neon-input placeholder="Company" />
      <neon-input placeholder="Job title" />
    </neon-stack>
  </template>
  <template #actions>
    <neon-inline gap="m">
      <neon-button color="low-contrast" label="Cancel" />
      <neon-button label="Save" />
    </neon-inline>
  </template>
</neon-form>`,F=`<neon-form gap="l" button-position-type="${f.Auto}" style="height: 200rem">
  <template #content>
    <neon-stack gap="m">
      <p>Use the content slot for fields and supporting copy.</p>
      <neon-input placeholder="First name" />
      <neon-input placeholder="Last name" />
      <neon-input placeholder="Email" />
      <neon-input placeholder="Company" />
      <neon-input placeholder="Job title" />
    </neon-stack>
  </template>
  <template #actions>
    <neon-inline gap="l">
      <neon-button color="low-contrast" label="Cancel" />
      <neon-button label="Save" />
    </neon-inline>
  </template>
</neon-form>`;return B(()=>p.value=U.getComponentConfig("NeonForm")),(D,o)=>p.value?(M(),w(A,{key:0,headline:N.value,model:p.value},{default:a(()=>[t(e(d),null,{default:a(()=>[t(e(m),null,{default:a(()=>[o[2]||(o[2]=n("h2",{class:"neon-h3"},"Example",-1)),o[3]||(o[3]=n("p",null,"Reduce the viewport height to see the action area switch to sticky positioning automatically.",-1)),t(e(c),{gap:e(r).Large},{content:a(()=>[t(e(u),{gap:e(r).Medium},{default:a(()=>[o[0]||(o[0]=n("p",null,"Use the content slot for fields and explanatory copy.",-1)),t(e(i),{placeholder:"First name"}),t(e(i),{placeholder:"Last name"}),t(e(i),{placeholder:"Email"}),t(e(i),{placeholder:"Company"}),t(e(i),{placeholder:"Job title"})]),_:1},8,["gap"])]),actions:a(()=>[t(e(h),{gap:e(r).Large},{default:a(()=>[t(e(s),{color:e(b).LowContrast,label:"Cancel"},null,8,["color"]),t(e(s),{label:"Save"})]),_:1},8,["gap"])]),_:1},8,["gap"]),o[4]||(o[4]=n("br",null,null,-1)),t(_,{"model-value":k}),o[5]||(o[5]=n("br",null,null,-1)),o[6]||(o[6]=n("h2",{class:"neon-h3"},"Example (Fixed Height)",-1)),o[7]||(o[7]=n("p",null,[l("This example forces the form height to "),n("em",null,"200rem"),l(" using the style attribute.")],-1)),t(e(c),{gap:e(r).Large,style:{height:"200rem"}},{content:a(()=>[t(e(u),{gap:e(r).Medium},{default:a(()=>[o[1]||(o[1]=n("p",null,"Use the content slot for fields and explanatory copy.",-1)),t(e(i),{placeholder:"First name"}),t(e(i),{placeholder:"Last name"}),t(e(i),{placeholder:"Email"}),t(e(i),{placeholder:"Company"}),t(e(i),{placeholder:"Job title"})]),_:1},8,["gap"])]),actions:a(()=>[t(e(h),{gap:e(r).Large},{default:a(()=>[t(e(s),{color:e(b).LowContrast,label:"Cancel"},null,8,["color"]),t(e(s),{label:"Save"})]),_:1},8,["gap"])]),_:1},8,["gap"]),o[8]||(o[8]=n("br",null,null,-1)),t(_,{"model-value":F})]),_:1})]),_:1})]),description:a(()=>[t(e(d),null,{default:a(()=>[t(e(m),null,{default:a(()=>[t(e(u),{gap:e(r).Large},{default:a(()=>[...o[9]||(o[9]=[n("p",null,[l(" A form wrapper with named "),n("em",null,"content"),l(" and "),n("em",null,"actions"),l(" slots. The actions container becomes sticky based on the "),n("em",null,"button-position-type"),l(" prop. ")],-1),n("p",null,[l(" Use "),n("em",null,'button-position-type="auto"'),l(" to decide sticky behavior from the form height compared to the internal content and action area height. Use "),n("em",null,"sticky"),l(" to force sticky actions, or "),n("em",null,"free"),l(" to prevent sticky behavior entirely. ")],-1),n("p",null,[l(" Use the "),n("em",null,"gap"),l(" prop to control the internal "),n("em",null,"NeonStack"),l(" spacing between the content and actions areas. ")],-1),n("p",null,[l(" NeonForm emits "),n("em",null,"submitted"),l(" when the form is submitted and prevents the native browser submit behavior by default. ")],-1),n("p",null,[l(" Provide the main form body in the "),n("em",null,"content"),l(" slot and the buttons or submit controls in the "),n("em",null,"actions"),l(" slot. ")],-1)])]),_:1},8,["gap"])]),_:1})]),_:1})]),_:1},8,["headline","model"])):L("",!0)}})})),I,P=v((()=>{y(),y(),I=C}));P();export{I as default};
