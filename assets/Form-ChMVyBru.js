import{n as C,t as k}from"./NeonCardBody-wkjXwSMo.js";import{A as v,Ct as i,D as o,Jt as l,O as e,b as F,ht as w,lt as V,t as B,v as t,y as U,yn as _}from"./_plugin-vue_export-helper-Dl-1MJI-.js";import{t as E}from"./NeonButton-DMhVmvZ1.js";import{t as x}from"./NeonStack-DDf5iFl_.js";import{n as g,t as S}from"./NeonForm-Ddv2a8H6.js";import{t as $}from"./ComponentDocumentation-D4S2I8FG.js";import{t as A}from"./Editor-Bq_VCZji.js";import{_ as J,f as M,p as H}from"../index.js";var I=v({name:"AppForm",components:{NeonButton:E,NeonCard:C,NeonCardBody:k,NeonForm:S,NeonInput:H,NeonStack:x,NeonInline:M,ComponentDocumentation:$,Editor:A},setup(){const a=_(null),n=_("Build forms with content and action slots that can switch to sticky actions"),u=`<neon-form gap="m" button-position-type="${g.Auto}">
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
</neon-form>`,d=`<neon-form gap="l" button-position-type="${g.Auto}" style="height: 200rem">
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
</neon-form>`;return V(()=>a.value=J.getComponentConfig("NeonForm")),{headline:n,menuModel:a,template:u,templateFixedHeight:d}}});function L(a,n,u,d,T,D){const p=i("neon-input"),s=i("neon-stack"),r=i("neon-button"),c=i("neon-inline"),f=i("neon-form"),h=i("editor"),b=i("neon-card-body"),y=i("neon-card"),N=i("component-documentation");return a.menuModel?(w(),U(N,{key:0,headline:a.headline,model:a.menuModel},{default:l(()=>[e(y,null,{default:l(()=>[e(b,null,{default:l(()=>[n[4]||(n[4]=t("h2",{class:"neon-h3"},"Example",-1)),n[5]||(n[5]=t("p",null,"Reduce the viewport height to see the action area switch to sticky positioning automatically.",-1)),e(f,{gap:"l"},{content:l(()=>[e(s,{gap:"m"},{default:l(()=>[n[2]||(n[2]=t("p",null,"Use the content slot for fields and explanatory copy.",-1)),e(p,{placeholder:"First name"}),e(p,{placeholder:"Last name"}),e(p,{placeholder:"Email"}),e(p,{placeholder:"Company"}),e(p,{placeholder:"Job title"})]),_:1})]),actions:l(()=>[e(c,{gap:"l"},{default:l(()=>[e(r,{color:"low-contrast",label:"Cancel"}),e(r,{label:"Save"})]),_:1})]),_:1}),n[6]||(n[6]=t("br",null,null,-1)),e(h,{modelValue:a.template,"onUpdate:modelValue":n[0]||(n[0]=m=>a.template=m)},null,8,["modelValue"]),n[7]||(n[7]=t("br",null,null,-1)),n[8]||(n[8]=t("h2",{class:"neon-h3"},"Example (Fixed Height)",-1)),n[9]||(n[9]=t("p",null,[o("This example forces the form height to "),t("em",null,"200rem"),o(" using the style attribute.")],-1)),e(f,{gap:"l",style:{height:"200rem"}},{content:l(()=>[e(s,{gap:"m"},{default:l(()=>[n[3]||(n[3]=t("p",null,"Use the content slot for fields and explanatory copy.",-1)),e(p,{placeholder:"First name"}),e(p,{placeholder:"Last name"}),e(p,{placeholder:"Email"}),e(p,{placeholder:"Company"}),e(p,{placeholder:"Job title"})]),_:1})]),actions:l(()=>[e(c,{gap:"l"},{default:l(()=>[e(r,{color:"low-contrast",label:"Cancel"}),e(r,{label:"Save"})]),_:1})]),_:1}),n[10]||(n[10]=t("br",null,null,-1)),e(h,{modelValue:a.templateFixedHeight,"onUpdate:modelValue":n[1]||(n[1]=m=>a.templateFixedHeight=m)},null,8,["modelValue"])]),_:1})]),_:1})]),description:l(()=>[e(y,null,{default:l(()=>[e(b,null,{default:l(()=>[e(s,{gap:"l"},{default:l(()=>[...n[11]||(n[11]=[t("p",null,[o(" A form wrapper with named "),t("em",null,"content"),o(" and "),t("em",null,"actions"),o(" slots. The actions container becomes sticky based on the "),t("em",null,"button-position-type"),o(" prop. ")],-1),t("p",null,[o(" Use "),t("em",null,'button-position-type="auto"'),o(" to decide sticky behavior from the form height compared to the internal content and action area height. Use "),t("em",null,"sticky"),o(" to force sticky actions, or "),t("em",null,"free"),o(" to prevent sticky behavior entirely. ")],-1),t("p",null,[o(" Use the "),t("em",null,"gap"),o(" prop to control the internal "),t("em",null,"NeonStack"),o(" spacing between the content and actions areas. ")],-1),t("p",null,[o(" NeonForm emits "),t("em",null,"submitted"),o(" when the form is submitted and prevents the native browser submit behavior by default. ")],-1),t("p",null,[o(" Provide the main form body in the "),t("em",null,"content"),o(" slot and the buttons or submit controls in the "),t("em",null,"actions"),o(" slot. ")],-1)])]),_:1})]),_:1})]),_:1})]),_:1},8,["headline","model"])):F("",!0)}var Q=B(I,[["render",L]]);export{Q as default};
