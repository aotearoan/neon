import{Bn as l,Fn as o,Gt as m,In as F,Kt as f,Ln as x,Mn as D,Nt as r,On as M,Pt as w,Un as E,Vn as U,Wn as y,Xn as s,Y as i,Yn as n,Zn as e,fn as B,kn as O,t as P,tn as d,tr as N,zn as b}from"../index.js";import{n as I,t as _}from"./Editor-Eocvtj6K.js";import{n as L,t as z}from"./ComponentDocumentation-BvhmfJwF.js";var v,g,C,V=N((()=>{D(),O(),L(),P(),I(),v=`<neon-field label="Default label" label-for="input1">
  <neon-input id="input1" v-model="inputValue" />
</neon-field>
<neon-field :optional="true" label="Optional label" label-for="input2">
  <neon-input id="input2" v-model="inputValue" />
</neon-field>
<neon-field :disabled="true" label="Disabled label" label-for="input3">
  <neon-input id="input3" v-model="inputValue" :disabled="true" />
</neon-field>`,g=`<neon-field label="Default label" label-for="input1" message="Pig doner tri-tip tongue pork">
  <neon-input id="input1" v-model="inputValue" />
</neon-field>
<neon-field :optional="true"
            label="Optional label"
            label-for="input2"
            message="Pig doner tri-tip tongue pork"
            message-color="error"
>
  <neon-input id="input2" v-model="inputValue" />
</neon-field>`,C=U({__name:"Field",setup(A){const p=s(null),k=s("A field wrapper providing aa label & field messages"),t=s("Input value");return E(()=>p.value=M.getComponentConfig("NeonField")),(G,a)=>p.value?(y(),F(z,{key:0,headline:k.value,model:p.value},{default:n(()=>[l(e(w),null,{default:n(()=>[l(e(r),null,{default:n(()=>[...a[5]||(a[5]=[o("p",null,[o("strong",null,"NeonField"),b(" is an input wrapper which provides a"),o("em",null,"label"),b(" supporting an optional indicator as well as messages below the field ")],-1)])]),_:1}),l(e(r),null,{default:n(()=>[a[6]||(a[6]=o("h2",{class:"neon-h3"},"Examples",-1)),l(e(m),{gap:e(f).Large},{default:n(()=>[l(e(i),{label:"Default label","label-for":"input1"},{default:n(()=>[l(e(d),{id:"input1",modelValue:t.value,"onUpdate:modelValue":a[0]||(a[0]=u=>t.value=u)},null,8,["modelValue"])]),_:1}),l(e(i),{optional:!0,label:"Optional label","label-for":"input2"},{default:n(()=>[l(e(d),{id:"input2",modelValue:t.value,"onUpdate:modelValue":a[1]||(a[1]=u=>t.value=u)},null,8,["modelValue"])]),_:1}),l(e(i),{disabled:!0,label:"Disabled label","label-for":"input3"},{default:n(()=>[l(e(d),{id:"input3",modelValue:t.value,"onUpdate:modelValue":a[2]||(a[2]=u=>t.value=u),disabled:!0},null,8,["modelValue"])]),_:1}),l(_,{"model-value":v})]),_:1},8,["gap"])]),_:1}),l(e(r),null,{default:n(()=>[a[7]||(a[7]=o("h2",{class:"neon-h3"},"Message Examples",-1)),l(e(m),{gap:e(f).Large},{default:n(()=>[l(e(i),{label:"Default label","label-for":"input1",message:"Pig doner tri-tip tongue pork"},{default:n(()=>[l(e(d),{id:"input1",modelValue:t.value,"onUpdate:modelValue":a[3]||(a[3]=u=>t.value=u)},null,8,["modelValue"])]),_:1}),l(e(i),{"message-color":e(B).Error,optional:!0,label:"Optional label","label-for":"input2",message:"Pig doner tri-tip tongue pork"},{default:n(()=>[l(e(d),{id:"input2",modelValue:t.value,"onUpdate:modelValue":a[4]||(a[4]=u=>t.value=u)},null,8,["modelValue"])]),_:1},8,["message-color"]),l(_,{"model-value":g})]),_:1},8,["gap"])]),_:1})]),_:1})]),_:1},8,["headline","model"])):x("",!0)}})})),S,Y=N((()=>{V(),V(),S=C}));Y();export{S as default};
