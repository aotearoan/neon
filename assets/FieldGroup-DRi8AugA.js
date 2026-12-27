import{Bn as l,Fn as p,Gt as m,In as C,Kt as f,L as i,Ln as B,Mn as h,Nt as _,On as G,Pt as I,Un as T,Vn as k,Wn as M,X as u,Xn as y,Y as x,Yn as a,Z as b,Zn as e,fn as g,h as P,in as Z,kn as w,ln as A,pn as r,rn as d,t as R,tn as s,tr as v,un as X,zn as F}from"../index.js";import{n as Y,t as V}from"./Editor-Eocvtj6K.js";import{n as $,t as K}from"./ComponentDocumentation-BvhmfJwF.js";var N,S,D,E=v((()=>{h(),R(),w(),$(),Y(),N=`<neon-field-group>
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
</neon-field>`,S=`<neon-field-group indicator-style="external">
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
</neon-field-group>`,D=k({__name:"FieldGroup",setup(q){const c=y(null),U=y("Compose richer input components"),t=y(""),z=y("NZD"),L=y([{key:"CAD",label:"CAD",separatorBefore:!0},{key:"EUR",label:"EUR",separatorBefore:!0},{key:"NZD",label:"NZD",separatorBefore:!0},{key:"PLN",label:"PLN",separatorBefore:!0},{key:"USD",label:"USD",separatorBefore:!0}]);return T(()=>c.value=G.getComponentConfig("NeonFieldGroup")),(H,n)=>c.value?(M(),C(K,{key:0,headline:U.value,model:c.value,class:"field-group-examples"},{default:a(()=>[l(e(I),null,{default:a(()=>[l(e(_),null,{default:a(()=>[l(e(m),{gap:e(f).Large},{default:a(()=>[...n[8]||(n[8]=[p("p",null,[F(" The "),p("strong",null,"NeonFieldGroup"),F(" component can be used to combine inputs, button and input indicators into a single control. ")],-1),p("p",null," This is useful for providing a richer interface and also giving hints to the users about the input fields they need to complete. ",-1)])]),_:1},8,["gap"])]),_:1}),l(e(_),null,{default:a(()=>[n[9]||(n[9]=p("h2",{class:"neon-h3"},"Field Group internal style examples",-1)),l(e(m),{gap:e(f).Large},{default:a(()=>[l(e(m),{gap:e(f).Medium},{default:a(()=>[l(e(u),null,{default:a(()=>[l(e(i),{size:e(r).Small,label:"Salary"},null,8,["size"]),l(e(s),{modelValue:t.value,"onUpdate:modelValue":n[0]||(n[0]=o=>t.value=o),color:e(g).Primary,size:e(r).Small,type:e(d).Text,placeholder:"Enter amount"},null,8,["modelValue","color","size","type"]),l(e(i),{size:e(r).Small,label:"USD"},null,8,["size"])]),_:1}),l(e(u),null,{default:a(()=>[l(e(s),{modelValue:t.value,"onUpdate:modelValue":n[1]||(n[1]=o=>t.value=o),color:e(g).Primary,type:e(d).Text,placeholder:"Enter rate"},null,8,["modelValue","color","type"]),l(e(i),{label:"%"})]),_:1}),l(e(x),{for:"largeField",label:"Large field"},{default:a(()=>[l(e(u),null,{default:a(()=>[l(e(i),{size:e(r).Large,for:"largeField",label:"USD"},null,8,["size"]),l(e(s),{id:"largeField",modelValue:t.value,"onUpdate:modelValue":n[2]||(n[2]=o=>t.value=o),size:e(r).Large,type:e(d).Text,placeholder:"Enter amount"},null,8,["modelValue","size","type"])]),_:1})]),_:1}),l(e(x),{for:"largeDisabledField",label:"Disabled field"},{default:a(()=>[l(e(u),{disabled:!0},{default:a(()=>[l(e(i),{disabled:!0,size:e(r).Large,for:"largeDisabledField",label:"USD"},null,8,["size"]),l(e(s),{id:"largeDisabledField",modelValue:t.value,"onUpdate:modelValue":n[3]||(n[3]=o=>t.value=o),disabled:!0,size:e(r).Large,type:e(d).Text,placeholder:"Enter amount"},null,8,["modelValue","size","type"])]),_:1})]),_:1})]),_:1},8,["gap"]),l(V,{"model-value":N})]),_:1},8,["gap"])]),_:1}),l(e(_),null,{default:a(()=>[n[10]||(n[10]=p("h2",{class:"neon-h3"},"Field Group external style examples",-1)),l(e(m),{gap:e(f).Large},{default:a(()=>[l(e(m),{gap:e(f).Medium},{default:a(()=>[l(e(u),{"indicator-style":e(b).External},{default:a(()=>[l(e(i),{size:e(r).Small,label:"Salary"},null,8,["size"]),l(e(s),{modelValue:t.value,"onUpdate:modelValue":n[4]||(n[4]=o=>t.value=o),color:e(g).Primary,size:e(r).Small,type:e(d).Text,placeholder:"Enter amount"},null,8,["modelValue","color","size","type"]),l(e(P),{modelValue:z.value,"onUpdate:modelValue":n[5]||(n[5]=o=>z.value=o),color:e(g).Primary,options:L.value,size:e(r).Small,placeholder:"Currency"},null,8,["modelValue","color","options","size"])]),_:1},8,["indicator-style"]),l(e(u),{"indicator-style":e(b).External},{default:a(()=>[l(e(s),{modelValue:t.value,"onUpdate:modelValue":n[6]||(n[6]=o=>t.value=o),color:e(g).Primary,type:e(d).Text,placeholder:"Enter rate"},null,8,["modelValue","color","type"]),l(e(i),{label:"%"})]),_:1},8,["indicator-style"]),l(e(u),{"indicator-style":e(b).External},{default:a(()=>[l(e(i),{size:e(r).Large,label:"$"},null,8,["size"]),l(e(s),{modelValue:t.value,"onUpdate:modelValue":n[7]||(n[7]=o=>t.value=o),size:e(r).Large,type:e(d).Text,placeholder:"Enter amount"},null,8,["modelValue","size","type"]),l(e(Z),{color:e(A).LowContrast,size:e(X).Large,label:"Submit"},null,8,["color","size"])]),_:1},8,["indicator-style"])]),_:1},8,["gap"]),l(V,{"model-value":S})]),_:1},8,["gap"])]),_:1})]),_:1})]),_:1},8,["headline","model"])):B("",!0)}})})),O=v((()=>{})),W,j=v((()=>{E(),E(),O(),W=D}));j();export{W as default};
