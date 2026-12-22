import{n as v,t as C}from"./NeonCardBody-wkjXwSMo.js";import{A as k,Ct as t,D as g,Jt as a,O as n,b as D,ht as y,lt as E,t as F,v as i,y as U,yn as r}from"./_plugin-vue_export-helper-Dl-1MJI-.js";import{t as w}from"./NeonStack-DDf5iFl_.js";import{t as M}from"./NeonField-Cn77YEmg.js";import{t as B}from"./ComponentDocumentation-D4S2I8FG.js";import{t as O}from"./Editor-Bq_VCZji.js";import{_ as P,p as $}from"../index.js";var I=k({name:"Field",components:{NeonCard:v,NeonCardBody:C,NeonField:M,NeonInput:$,NeonStack:w,ComponentDocumentation:B,Editor:O},setup(){const l=r(null),e=r("A field wrapper providing aa label & field messages"),s=r("Input value"),m=`<neon-field label="Default label" label-for="input1">
  <neon-input id="input1" v-model="inputValue" />
</neon-field>
<neon-field :optional="true" label="Optional label" label-for="input2">
  <neon-input id="input2" v-model="inputValue" />
</neon-field>
<neon-field :disabled="true" label="Disabled label" label-for="input3">
  <neon-input id="input3" v-model="inputValue" :disabled="true" />
</neon-field>`,f=`<neon-field label="Default label" label-for="input1" message="Pig doner tri-tip tongue pork">
  <neon-input id="input1" v-model="inputValue" />
</neon-field>
<neon-field :optional="true"
            label="Optional label"
            label-for="input2"
            message="Pig doner tri-tip tongue pork"
            message-color="error"
>
  <neon-input id="input2" v-model="inputValue" />
</neon-field>`;return E(()=>l.value=P.getComponentConfig("NeonField")),{example:m,messagesExample:f,menuModel:l,headline:e,inputValue:s}}});function A(l,e,s,m,f,S){const p=t("neon-card-body"),u=t("neon-input"),d=t("neon-field"),b=t("editor"),V=t("neon-stack"),_=t("neon-card"),N=t("component-documentation");return l.menuModel?(y(),U(N,{key:0,headline:l.headline,model:l.menuModel},{default:a(()=>[n(_,null,{default:a(()=>[n(p,null,{default:a(()=>[...e[7]||(e[7]=[i("p",null,[i("strong",null,"NeonField"),g(" is an input wrapper which provides a"),i("em",null,"label"),g(" supporting an optional indicator as well as messages below the field ")],-1)])]),_:1}),n(p,null,{default:a(()=>[e[8]||(e[8]=i("h2",{class:"neon-h3"},"Examples",-1)),n(V,{gap:"l"},{default:a(()=>[n(d,{label:"Default label","label-for":"input1"},{default:a(()=>[n(u,{id:"input1",modelValue:l.inputValue,"onUpdate:modelValue":e[0]||(e[0]=o=>l.inputValue=o)},null,8,["modelValue"])]),_:1}),n(d,{optional:!0,label:"Optional label","label-for":"input2"},{default:a(()=>[n(u,{id:"input2",modelValue:l.inputValue,"onUpdate:modelValue":e[1]||(e[1]=o=>l.inputValue=o)},null,8,["modelValue"])]),_:1}),n(d,{disabled:!0,label:"Disabled label","label-for":"input3"},{default:a(()=>[n(u,{id:"input3",modelValue:l.inputValue,"onUpdate:modelValue":e[2]||(e[2]=o=>l.inputValue=o),disabled:!0},null,8,["modelValue"])]),_:1}),n(b,{modelValue:l.example,"onUpdate:modelValue":e[3]||(e[3]=o=>l.example=o)},null,8,["modelValue"])]),_:1})]),_:1}),n(p,null,{default:a(()=>[e[9]||(e[9]=i("h2",{class:"neon-h3"},"Message Examples",-1)),n(V,{gap:"l"},{default:a(()=>[n(d,{label:"Default label","label-for":"input1",message:"Pig doner tri-tip tongue pork"},{default:a(()=>[n(u,{id:"input1",modelValue:l.inputValue,"onUpdate:modelValue":e[4]||(e[4]=o=>l.inputValue=o)},null,8,["modelValue"])]),_:1}),n(d,{optional:!0,label:"Optional label","label-for":"input2",message:"Pig doner tri-tip tongue pork","message-color":"error"},{default:a(()=>[n(u,{id:"input2",modelValue:l.inputValue,"onUpdate:modelValue":e[5]||(e[5]=o=>l.inputValue=o)},null,8,["modelValue"])]),_:1}),n(b,{modelValue:l.messagesExample,"onUpdate:modelValue":e[6]||(e[6]=o=>l.messagesExample=o)},null,8,["modelValue"])]),_:1})]),_:1})]),_:1})]),_:1},8,["headline","model"])):D("",!0)}var K=F(I,[["render",A]]);export{K as default};
