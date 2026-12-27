import{Bn as o,Fn as n,Gt as i,In as D,Kt as r,Ln as T,Mn as W,Nt as v,On as H,Pt as A,Un as F,Vn as G,Wn as K,Xn as s,Yn as t,Zn as l,en as d,fn as f,kn as O,pn as y,t as P,tr as w,zn as z}from"../index.js";import{n as X,t as g}from"./Editor-Eocvtj6K.js";import{n as Y,t as Z}from"./ComponentDocumentation-BvhmfJwF.js";var M,U,x,E,B=w((()=>{W(),P(),O(),Y(),X(),M=`<neon-list v-model="smallItems"
           size="s"
           @close="onClose"
/>
<neon-list v-model="mediumItems"
           @close="onClose"
/>
<neon-list v-model="largeItems"
           size="l"
           @close="onClose"
/>`,U=`<neon-list v-model="hcItems"
           color="high-contrast"
           @close="onClose"
/>
<neon-list v-model="brandItems"
           color="brand"
           @close="onClose"
/>
<neon-list v-model="warnItems"
           color="warn"
           @close="onClose"
/>`,x='<neon-list v-model="disabledItems" :disabled="true" />',E=G({__name:"List",setup(q){const p=s(null),S=s("A vertical list of removable items"),u=s([{key:"key1",label:"Item 1"},{key:"key2",label:"Item 2"},{key:"key3",label:"Item 3"},{key:"key4",label:"Item 4"}]),V=s([...u.value]),I=s([...u.value]),C=s([...u.value]),L=s([...u.value]),b=s([...u.value]),_=s([...u.value]),N=s([...u.value]),m=k=>console.log(`${k} removed`);return F(()=>p.value=H.getComponentConfig("NeonList")),(k,e)=>p.value?(K(),D(Z,{key:0,headline:S.value,model:p.value},{default:t(()=>[o(l(A),null,{default:t(()=>[o(l(v),null,{default:t(()=>[...e[7]||(e[7]=[n("p",null,[z(" The "),n("strong",null,"NeonList"),z(" component renders a list of removable items. This can be used as an alternative to removable chips where a vertical list is more appropriate. ")],-1)])]),_:1}),o(l(v),null,{default:t(()=>[e[11]||(e[11]=n("h2",{class:"neon-h3"},"List sizes",-1)),o(l(i),{gap:l(r).Large},{default:t(()=>[o(l(i),{gap:l(r).Medium},{default:t(()=>[e[8]||(e[8]=n("h4",null,"Small",-1)),o(l(d),{modelValue:V.value,"onUpdate:modelValue":e[0]||(e[0]=a=>V.value=a),size:l(y).Small,onClose:m},null,8,["modelValue","size"]),e[9]||(e[9]=n("h4",null,"Medium",-1)),o(l(d),{modelValue:I.value,"onUpdate:modelValue":e[1]||(e[1]=a=>I.value=a),onClose:m},null,8,["modelValue"]),e[10]||(e[10]=n("h4",null,"Large",-1)),o(l(d),{modelValue:C.value,"onUpdate:modelValue":e[2]||(e[2]=a=>C.value=a),size:l(y).Large,onClose:m},null,8,["modelValue","size"])]),_:1},8,["gap"]),o(g,{"model-value":M})]),_:1},8,["gap"])]),_:1}),o(l(v),null,{default:t(()=>[e[15]||(e[15]=n("h2",{class:"neon-h3"},"List colors",-1)),o(l(i),{gap:l(r).Large},{default:t(()=>[o(l(i),{gap:l(r).Medium},{default:t(()=>[e[12]||(e[12]=n("h4",null,"High contrast",-1)),o(l(d),{modelValue:L.value,"onUpdate:modelValue":e[3]||(e[3]=a=>L.value=a),color:l(f).HighContrast,onClose:m},null,8,["modelValue","color"]),e[13]||(e[13]=n("h4",null,"Brand",-1)),o(l(d),{modelValue:b.value,"onUpdate:modelValue":e[4]||(e[4]=a=>b.value=a),color:l(f).Brand,onClose:m},null,8,["modelValue","color"]),e[14]||(e[14]=n("h4",null,"Warn",-1)),o(l(d),{modelValue:_.value,"onUpdate:modelValue":e[5]||(e[5]=a=>_.value=a),color:l(f).Warn,onClose:m},null,8,["modelValue","color"])]),_:1},8,["gap"]),o(g,{"model-value":U})]),_:1},8,["gap"])]),_:1}),o(l(v),null,{default:t(()=>[e[17]||(e[17]=n("h2",{class:"neon-h3"},"List states",-1)),o(l(i),{gap:l(r).Large},{default:t(()=>[o(l(i),{gap:l(r).Medium},{default:t(()=>[e[16]||(e[16]=n("h4",null,"Disabled",-1)),o(l(d),{modelValue:N.value,"onUpdate:modelValue":e[6]||(e[6]=a=>N.value=a),disabled:!0},null,8,["modelValue"])]),_:1},8,["gap"]),o(g,{"model-value":x})]),_:1},8,["gap"])]),_:1})]),_:1})]),_:1},8,["headline","model"])):T("",!0)}})})),$,j=w((()=>{B(),B(),$=E}));j();export{$ as default};
