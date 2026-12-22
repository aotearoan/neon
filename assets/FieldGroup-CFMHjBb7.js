import{n as z,t as D}from"./NeonCardBody-wkjXwSMo.js";import{A as C,Ct as r,D as x,Jt as t,O as e,b as U,ht as S,lt as v,t as I,v as p,y as k,yn as s}from"./_plugin-vue_export-helper-Dl-1MJI-.js";import{t as B}from"./NeonButton-DMhVmvZ1.js";import{t as h}from"./NeonStack-DDf5iFl_.js";import{t as G}from"./NeonCardHeader-7ALve56N.js";import{t as $}from"./NeonFieldGroup-bu8dNEyM.js";import{t as M}from"./NeonField-Cn77YEmg.js";import{t as L}from"./NeonInputIndicator-CjkYkgfk.js";import{t as w}from"./NeonSelect-BHj1c7x2.js";import{t as A}from"./ComponentDocumentation-D4S2I8FG.js";import{t as T}from"./Editor-Bq_VCZji.js";import{_ as Z,p as H}from"../index.js";var P=C({name:"FieldGroup",components:{ComponentDocumentation:A,Editor:T,NeonButton:B,NeonCard:z,NeonCardBody:D,NeonCardHeader:G,NeonInput:H,NeonInputIndicator:L,NeonField:M,NeonFieldGroup:$,NeonSelect:w,NeonStack:h},setup(){const n=s(null),l=s("Compose richer input components"),f=s(""),c=s("NZD"),y=s([{key:"CAD",label:"CAD",separatorBefore:!0},{key:"EUR",label:"EUR",separatorBefore:!0},{key:"NZD",label:"NZD",separatorBefore:!0},{key:"PLN",label:"PLN",separatorBefore:!0},{key:"USD",label:"USD",separatorBefore:!0}]),b=`<neon-field-group>
  <neon-input-indicator label="Salary" size="s"/>
  <neon-input v-model="indexFilter" color="primary" placeholder="Enter amount" size="s" type="text"/>
  <neon-input-indicator label="USD" size="s"/>
</neon-field-group>
<neon-field-group>
  <neon-input v-model="indexFilter" color="primary" placeholder="Enter rate" type="text"/>
  <neon-input-indicator label="%"/>
</neon-field-group>
<neon-field for="largeField" label="Large field">
  <neon-field-group>
    <neon-input-indicator for="largeField" label="USD" size="l"/>
    <neon-input id="largeField" v-model="indexFilter" placeholder="Enter amount" size="l" type="text"/>
  </neon-field-group>
</neon-field>
<neon-field for="largeDisabledField" label="Disabled field">
  <neon-field-group :disabled="true">
    <neon-input-indicator for="largeDisabledField" label="USD" size="l" :disabled="true"/>
    <neon-input
      id="largeDisabledField"
      v-model="indexFilter"
      placeholder="Enter amount"
      size="l"
      type="text"
      :disabled="true"
    />
  </neon-field-group>
</neon-field>`,i=`<neon-field-group indicator-style="external">
  <neon-input-indicator label="Salary" size="s"/>
  <neon-input v-model="indexFilter" color="primary" placeholder="Enter amount" size="s" type="text"/>
  <neon-select v-model="currency" :options="currencies" color="primary" placeholder="Currency" size="s"/>
</neon-field-group>
<neon-field-group indicator-style="external">
  <neon-input v-model="indexFilter" color="primary" placeholder="Enter rate" type="text"/>
  <neon-input-indicator label="%"/>
</neon-field-group>
<neon-field-group indicator-style="external">
  <neon-input-indicator label="$" size="l"/>
  <neon-input v-model="indexFilter" placeholder="Enter amount" size="l" type="text"/>
  <neon-button color="low-contrast" label="Submit" size="l"/>
</neon-field-group>`;return v(()=>n.value=Z.getComponentConfig("NeonFieldGroup")),{menuModel:n,headline:l,inputIndicatorInternalExamples:b,inputIndicatorExternalExamples:i,indexFilter:f,currency:c,currencies:y}}});function R(n,l,f,c,y,b){const i=r("neon-stack"),m=r("neon-card-body"),a=r("neon-input-indicator"),d=r("neon-input"),u=r("neon-field-group"),g=r("neon-field"),F=r("editor"),_=r("neon-select"),V=r("neon-button"),N=r("neon-card"),E=r("component-documentation");return n.menuModel?(S(),k(E,{key:0,headline:n.headline,model:n.menuModel,class:"field-group-examples"},{default:t(()=>[e(N,null,{default:t(()=>[e(m,null,{default:t(()=>[e(i,{gap:"l"},{default:t(()=>[...l[10]||(l[10]=[p("p",null,[x(" The "),p("strong",null,"NeonFieldGroup"),x(" component can be used to combine inputs, button and input indicators into a single control. ")],-1),p("p",null," This is useful for providing a richer interface and also giving hints to the users about the input fields they need to complete. ",-1)])]),_:1})]),_:1}),e(m,null,{default:t(()=>[l[11]||(l[11]=p("h2",{class:"neon-h3"},"Field Group internal style examples",-1)),e(i,{gap:"l"},{default:t(()=>[e(i,{gap:"m"},{default:t(()=>[e(u,null,{default:t(()=>[e(a,{label:"Salary",size:"s"}),e(d,{modelValue:n.indexFilter,"onUpdate:modelValue":l[0]||(l[0]=o=>n.indexFilter=o),color:"primary",placeholder:"Enter amount",size:"s",type:"text"},null,8,["modelValue"]),e(a,{label:"USD",size:"s"})]),_:1}),e(u,null,{default:t(()=>[e(d,{modelValue:n.indexFilter,"onUpdate:modelValue":l[1]||(l[1]=o=>n.indexFilter=o),color:"primary",placeholder:"Enter rate",type:"text"},null,8,["modelValue"]),e(a,{label:"%"})]),_:1}),e(g,{for:"largeField",label:"Large field"},{default:t(()=>[e(u,null,{default:t(()=>[e(a,{for:"largeField",label:"USD",size:"l"}),e(d,{id:"largeField",modelValue:n.indexFilter,"onUpdate:modelValue":l[2]||(l[2]=o=>n.indexFilter=o),placeholder:"Enter amount",size:"l",type:"text"},null,8,["modelValue"])]),_:1})]),_:1}),e(g,{for:"largeDisabledField",label:"Disabled field"},{default:t(()=>[e(u,{disabled:!0},{default:t(()=>[e(a,{disabled:!0,for:"largeDisabledField",label:"USD",size:"l"}),e(d,{id:"largeDisabledField",modelValue:n.indexFilter,"onUpdate:modelValue":l[3]||(l[3]=o=>n.indexFilter=o),disabled:!0,placeholder:"Enter amount",size:"l",type:"text"},null,8,["modelValue"])]),_:1})]),_:1})]),_:1}),e(F,{modelValue:n.inputIndicatorInternalExamples,"onUpdate:modelValue":l[4]||(l[4]=o=>n.inputIndicatorInternalExamples=o)},null,8,["modelValue"])]),_:1})]),_:1}),e(m,null,{default:t(()=>[l[12]||(l[12]=p("h2",{class:"neon-h3"},"Field Group external style examples",-1)),e(i,{gap:"l"},{default:t(()=>[e(i,{gap:"m"},{default:t(()=>[e(u,{"indicator-style":"external"},{default:t(()=>[e(a,{label:"Salary",size:"s"}),e(d,{modelValue:n.indexFilter,"onUpdate:modelValue":l[5]||(l[5]=o=>n.indexFilter=o),color:"primary",placeholder:"Enter amount",size:"s",type:"text"},null,8,["modelValue"]),e(_,{modelValue:n.currency,"onUpdate:modelValue":l[6]||(l[6]=o=>n.currency=o),options:n.currencies,color:"primary",placeholder:"Currency",size:"s"},null,8,["modelValue","options"])]),_:1}),e(u,{"indicator-style":"external"},{default:t(()=>[e(d,{modelValue:n.indexFilter,"onUpdate:modelValue":l[7]||(l[7]=o=>n.indexFilter=o),color:"primary",placeholder:"Enter rate",type:"text"},null,8,["modelValue"]),e(a,{label:"%"})]),_:1}),e(u,{"indicator-style":"external"},{default:t(()=>[e(a,{label:"$",size:"l"}),e(d,{modelValue:n.indexFilter,"onUpdate:modelValue":l[8]||(l[8]=o=>n.indexFilter=o),placeholder:"Enter amount",size:"l",type:"text"},null,8,["modelValue"]),e(V,{color:"low-contrast",label:"Submit",size:"l"})]),_:1})]),_:1}),e(F,{modelValue:n.inputIndicatorExternalExamples,"onUpdate:modelValue":l[9]||(l[9]=o=>n.inputIndicatorExternalExamples=o)},null,8,["modelValue"])]),_:1})]),_:1})]),_:1})]),_:1},8,["headline","model"])):U("",!0)}var oe=I(P,[["render",R]]);export{oe as default};
