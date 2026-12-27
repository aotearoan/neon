import{Bn as u,C as n,Fn as o,Gt as r,In as F,Kt as m,L as G,Ln as H,Mn as X,Nt as p,On as $,Pt as q,Un as K,Vn as O,Wn as Y,X as Z,Xn as t,Yn as d,Zn as l,fn as v,kn as j,pn as N,t as A,tr as w,zn as b}from"../index.js";import{n as J,t as f}from"./Editor-Eocvtj6K.js";import{n as Q,t as R}from"./ComponentDocumentation-BvhmfJwF.js";var D,I,k,P,T=w((()=>{X(),A(),j(),Q(),J(),D=`<neon-number v-model="smallNumber" placeholder="Value" size="s" />
<neon-number v-model="mediumNumber" placeholder="Value" size="m" />
<neon-number v-model="largeNumber" placeholder="Value" size="l" />`,I=`<neon-number v-model="primaryNumber" color="primary" placeholder="Value" />
<neon-number v-model="brandNumber" :spin-buttons="true" color="brand" placeholder="Value" />
<neon-number v-model="infoNumber" :editable="false" :spin-buttons="true" color="info" placeholder="Value" />`,k=`<neon-number v-model="noButtonsNumber" :spin-buttons="true" placeholder="Value" />
<neon-number v-model="notEditableNumber" :editable="false" placeholder="Value" />
<neon-number v-model="notEditableNumber" :editable="false" :spin-buttons="true" placeholder="Value" />
<neon-number v-model="minMaxNumber" :max="90" :min="20" :spin-buttons="true" :step="10" placeholder="Value" />
<neon-number
  v-model="decimalMinMaxNumber"
  :decimals="2"
  :max="10.0"
  :min="-10.0"
  :spin-buttons="true"
  :step="0.05"
  placeholder="Value"
/>
<neon-number v-model="percentageNumber" :percentage="true" placeholder="Value" />
<neon-number
  v-model="customNumber"
  :decimals="2"
  :step="0.05"
  placeholder="Value"
  value-template="\${value}"
/>
<neon-field-group>
  <neon-input-indicator label="USD"/>
  <neon-number
    v-model="indicatorNumber"
    :decimals="2"
    :step="0.05"
    placeholder="Value"
  />
</neon-field-group>
<neon-number v-model="disabledNumber" disabled="disabled" placeholder="Value" />
<neon-number v-model="disabledNumber" :spin-buttons="true" disabled="disabled" placeholder="Value" />`,P=O({__name:"Number",setup(ee){const V=t(null),W=t("HTML number input component"),g=t(void 0),U=t(void 0),M=t(0),x=t(1),z=t(2.5),C=t(2.5),h=t(30),y=t(5),s=t(10),L=t(10),B=t(.42),E=t(10.35),S=t(10.35),i=t(10);return K(()=>V.value=$.getComponentConfig("NeonNumber")),(le,e)=>V.value?(Y(),F(R,{key:0,headline:W.value,model:V.value},{default:d(()=>[u(l(q),null,{default:d(()=>[u(l(p),null,{default:d(()=>[u(l(r),{gap:l(m).Large},{default:d(()=>[...e[16]||(e[16]=[o("p",null,[b(" The "),o("strong",null,"NeonNumber"),b(" component is the equivalent of an "),o("strong",null,'<input type="number" />'),b(" with -/+ spin buttons. In addition, it supports formatting as a percentage or with a provided custom template and also pasting of values in the user's locale, e.g. 6,543.12. ")],-1),o("p",null,[o("strong",null,"NeonNumber"),b(" supports all the properties found on an HTML <input>.")],-1)])]),_:1},8,["gap"])]),_:1}),u(l(p),null,{default:d(()=>[e[17]||(e[17]=o("h2",{class:"neon-h3"},"Number sizes",-1)),u(l(r),{gap:l(m).Large},{default:d(()=>[u(l(r),{gap:l(m).Medium},{default:d(()=>[u(l(n),{modelValue:g.value,"onUpdate:modelValue":e[0]||(e[0]=a=>g.value=a),size:l(N).Small,placeholder:"Value"},null,8,["modelValue","size"]),u(l(n),{modelValue:U.value,"onUpdate:modelValue":e[1]||(e[1]=a=>U.value=a),size:l(N).Medium,placeholder:"Value"},null,8,["modelValue","size"]),u(l(n),{modelValue:M.value,"onUpdate:modelValue":e[2]||(e[2]=a=>M.value=a),size:l(N).Large,placeholder:"Value"},null,8,["modelValue","size"])]),_:1},8,["gap"]),u(f,{"model-value":D})]),_:1},8,["gap"])]),_:1}),u(l(p),null,{default:d(()=>[e[26]||(e[26]=o("h2",{class:"neon-h3"},"Various number options",-1)),u(l(r),{gap:l(m).Large},{default:d(()=>[u(l(r),{gap:l(m).Medium},{default:d(()=>[e[18]||(e[18]=o("h3",{class:"neon-h6"},"spinButtons = true",-1)),u(l(n),{modelValue:L.value,"onUpdate:modelValue":e[3]||(e[3]=a=>L.value=a),"spin-buttons":!0,placeholder:"Value"},null,8,["modelValue"]),e[19]||(e[19]=o("h3",{class:"neon-h6"},"Editable = false",-1)),u(l(n),{modelValue:s.value,"onUpdate:modelValue":e[4]||(e[4]=a=>s.value=a),editable:!1,placeholder:"Value"},null,8,["modelValue"]),u(l(n),{modelValue:s.value,"onUpdate:modelValue":e[5]||(e[5]=a=>s.value=a),editable:!1,"spin-buttons":!0,placeholder:"Value"},null,8,["modelValue"]),e[20]||(e[20]=o("h3",{class:"neon-h6"},"With min, max, step",-1)),u(l(n),{modelValue:h.value,"onUpdate:modelValue":e[6]||(e[6]=a=>h.value=a),max:90,min:20,"spin-buttons":!0,step:10,placeholder:"Value"},null,8,["modelValue"]),e[21]||(e[21]=o("h3",{class:"neon-h6"},"Decimal min, max, step",-1)),u(l(n),{modelValue:y.value,"onUpdate:modelValue":e[7]||(e[7]=a=>y.value=a),decimals:2,max:10,min:-10,"spin-buttons":!0,step:.05,placeholder:"Value"},null,8,["modelValue"]),e[22]||(e[22]=o("h3",{class:"neon-h6"},"Percentage",-1)),u(l(n),{modelValue:B.value,"onUpdate:modelValue":e[8]||(e[8]=a=>B.value=a),percentage:!0,placeholder:"Value"},null,8,["modelValue"]),e[23]||(e[23]=o("h3",{class:"neon-h6"},"Custom template",-1)),u(l(n),{modelValue:E.value,"onUpdate:modelValue":e[9]||(e[9]=a=>E.value=a),decimals:2,step:.05,placeholder:"Value","value-template":"${value}"},null,8,["modelValue"]),e[24]||(e[24]=o("h3",{class:"neon-h6"},"With input indicator",-1)),u(l(Z),null,{default:d(()=>[u(l(G),{label:"USD"}),u(l(n),{modelValue:S.value,"onUpdate:modelValue":e[10]||(e[10]=a=>S.value=a),decimals:2,step:.05,placeholder:"Value"},null,8,["modelValue"])]),_:1}),e[25]||(e[25]=o("h3",{class:"neon-h6"},"Disabled",-1)),u(l(n),{modelValue:i.value,"onUpdate:modelValue":e[11]||(e[11]=a=>i.value=a),disabled:!0,placeholder:"Value"},null,8,["modelValue"]),u(l(n),{modelValue:i.value,"onUpdate:modelValue":e[12]||(e[12]=a=>i.value=a),disabled:!0,"spin-buttons":!0,placeholder:"Value"},null,8,["modelValue"])]),_:1},8,["gap"]),u(f,{"model-value":k})]),_:1},8,["gap"])]),_:1}),u(l(p),null,{default:d(()=>[e[27]||(e[27]=o("h2",{class:"neon-h3"},"Number colors",-1)),u(l(r),{gap:l(m).Large},{default:d(()=>[u(l(r),{gap:l(m).Medium},{default:d(()=>[u(l(n),{modelValue:x.value,"onUpdate:modelValue":e[13]||(e[13]=a=>x.value=a),color:l(v).Primary,placeholder:"Value"},null,8,["modelValue","color"]),u(l(n),{modelValue:z.value,"onUpdate:modelValue":e[14]||(e[14]=a=>z.value=a),color:l(v).Brand,"spin-buttons":!0,placeholder:"Value"},null,8,["modelValue","color"]),u(l(n),{modelValue:C.value,"onUpdate:modelValue":e[15]||(e[15]=a=>C.value=a),color:l(v).Info,editable:!1,"spin-buttons":!0,placeholder:"Value"},null,8,["modelValue","color"])]),_:1},8,["gap"]),u(f,{"model-value":I})]),_:1},8,["gap"])]),_:1})]),_:1})]),_:1},8,["headline","model"])):H("",!0)}})})),_,c=w((()=>{T(),T(),_=P}));c();export{_ as default};
