import{Bn as t,Fn as a,Gt as m,In as H,K as s,Kt as d,Ln as K,Mn as T,Nt as r,On as G,Pt as O,Un as W,Vn as X,Wn as Y,Xn as i,Yn as u,Zn as l,fn as v,kn as Z,pn as z,t as _,tr as A,zn as j}from"../index.js";import{n as q,t as p}from"./Editor-Eocvtj6K.js";import{n as J,t as Q}from"./ComponentDocumentation-BvhmfJwF.js";var x,B,E,S,D,w=A((()=>{T(),_(),Z(),J(),q(),x=`<neon-filter-list v-model="smallModel"
                  :items="items"
                  size="s"
/>
<neon-filter-list v-model="mediumModel"
                  :items="items"
/>
<neon-filter-list v-model="largeModel"
                  :items="items"
                  size="l"
/>`,B=`<neon-filter-list v-model="highContrastModel"
                  :items="items"
                  color="high-contrast"
/>
<neon-filter-list v-model="accentModel"
                  :items="items"
                  color="accent"
/>
<neon-filter-list v-model="brandModel"
                  :items="items"
                  color="brand"
/>
<neon-filter-list v-model="primaryModel"
                  :items="items"
                  color="primary"
/>`,E=`<neon-filter-list v-model="singleModel"
                  :items="items"
                  :multiple="false"
/>
<neon-filter-list v-model="multipleModel"
                  :items="items"
/>`,S=`<neon-filter-list v-model="unlimitedModel"
                  :display-count="0"
                  :items="longItemList"
/>
<neon-filter-list v-model="customLimitModel"
                  :display-count="5"
                  :items="longItemList"
                  color="brand"
/>`,D=X({__name:"FilterList",setup(h){const y=i(null),P=i("A list of items to filter by"),n=i([{key:"key1",label:"Item 1",count:5837},{key:"key2",label:"Item 2",count:433},{key:"key3",label:"Item 3",count:327},{key:"key4",label:"Disabled item",count:100,disabled:!0}]),f=i([{key:"key1",label:"Item 1",count:5837},{key:"key2",label:"Item 2",count:433},{key:"key3",label:"Item 3",count:327},{key:"key4",label:"Item 4",count:100},{key:"key5",label:"Item 5",count:5837},{key:"key6",label:"Item 6",count:433},{key:"key7",label:"Item 7",count:327},{key:"key8",label:"Item 8",count:100}]),g=i([n.value[0].key]),k=i([n.value[0].key]),V=i([n.value[0].key]),M=i([n.value[0].key]),L=i([n.value[0].key]),b=i([n.value[0].key]),I=i([n.value[0].key]),C=i([n.value[0].key]),N=i([n.value[0].key]),U=i([n.value[0].key]),F=i([n.value[0].key]);return W(()=>y.value=G.getComponentConfig("NeonFilterList")),(c,e)=>y.value?(Y(),H(Q,{key:0,headline:P.value,model:y.value},{default:u(()=>[t(l(O),null,{default:u(()=>[t(l(r),null,{default:u(()=>[...e[11]||(e[11]=[a("p",null,[a("strong",null,"NeonFilterList"),j(" is an alternative component to a select where the values are displayed in a visible list to the user. This component is particularly useful for presenting filters to the user and also provides the option of displaying the item counts with each list item. ")],-1)])]),_:1}),t(l(r),null,{default:u(()=>[e[15]||(e[15]=a("h2",{class:"neon-h3"},"Filter list sizes",-1)),t(l(m),{gap:l(d).Large},{default:u(()=>[t(l(m),{gap:l(d).Medium},{default:u(()=>[e[12]||(e[12]=a("h4",null,"Small",-1)),t(l(s),{modelValue:g.value,"onUpdate:modelValue":e[0]||(e[0]=o=>g.value=o),items:n.value,size:l(z).Small},null,8,["modelValue","items","size"]),e[13]||(e[13]=a("h4",null,"Medium",-1)),t(l(s),{modelValue:k.value,"onUpdate:modelValue":e[1]||(e[1]=o=>k.value=o),items:n.value},null,8,["modelValue","items"]),e[14]||(e[14]=a("h4",null,"Large",-1)),t(l(s),{modelValue:V.value,"onUpdate:modelValue":e[2]||(e[2]=o=>V.value=o),items:n.value,size:l(z).Large},null,8,["modelValue","items","size"])]),_:1},8,["gap"]),t(p,{"model-value":x})]),_:1},8,["gap"])]),_:1}),t(l(r),null,{default:u(()=>[e[20]||(e[20]=a("h2",{class:"neon-h3"},"Filter list colors",-1)),t(l(m),{gap:l(d).Large},{default:u(()=>[t(l(m),{gap:l(d).Medium},{default:u(()=>[e[16]||(e[16]=a("h4",null,"High Contrast",-1)),t(l(s),{modelValue:M.value,"onUpdate:modelValue":e[3]||(e[3]=o=>M.value=o),color:l(v).HighContrast,items:n.value},null,8,["modelValue","color","items"]),e[17]||(e[17]=a("h4",null,"Accent",-1)),t(l(s),{modelValue:L.value,"onUpdate:modelValue":e[4]||(e[4]=o=>L.value=o),color:l(v).Accent,items:n.value},null,8,["modelValue","color","items"]),e[18]||(e[18]=a("h4",null,"Brand",-1)),t(l(s),{modelValue:b.value,"onUpdate:modelValue":e[5]||(e[5]=o=>b.value=o),color:l(v).Brand,items:n.value},null,8,["modelValue","color","items"]),e[19]||(e[19]=a("h4",null,"Primary",-1)),t(l(s),{modelValue:I.value,"onUpdate:modelValue":e[6]||(e[6]=o=>I.value=o),color:l(v).Primary,items:n.value},null,8,["modelValue","color","items"])]),_:1},8,["gap"]),t(p,{"model-value":B})]),_:1},8,["gap"])]),_:1}),t(l(r),null,{default:u(()=>[e[23]||(e[23]=a("h2",{class:"neon-h3"},"Filter list selection type",-1)),t(l(m),{gap:l(d).Large},{default:u(()=>[t(l(m),{gap:l(d).Medium},{default:u(()=>[e[21]||(e[21]=a("h4",null,"Single select",-1)),t(l(s),{modelValue:C.value,"onUpdate:modelValue":e[7]||(e[7]=o=>C.value=o),items:n.value,multiple:!1},null,8,["modelValue","items"]),e[22]||(e[22]=a("h4",null,"Multi select",-1)),t(l(s),{modelValue:N.value,"onUpdate:modelValue":e[8]||(e[8]=o=>N.value=o),items:n.value},null,8,["modelValue","items"])]),_:1},8,["gap"]),t(p,{"model-value":E})]),_:1},8,["gap"])]),_:1}),t(l(r),null,{default:u(()=>[e[26]||(e[26]=a("h2",{class:"neon-h3"},"Limit items displayed",-1)),t(l(m),{gap:l(d).Large},{default:u(()=>[t(l(m),{gap:l(d).Medium},{default:u(()=>[e[24]||(e[24]=a("h4",null,"Unlimited (default)",-1)),t(l(s),{modelValue:F.value,"onUpdate:modelValue":e[9]||(e[9]=o=>F.value=o),"display-count":0,items:f.value},null,8,["modelValue","items"]),e[25]||(e[25]=a("h4",null,"Limited",-1)),t(l(s),{modelValue:U.value,"onUpdate:modelValue":e[10]||(e[10]=o=>U.value=o),color:l(v).Brand,"display-count":5,items:f.value},null,8,["modelValue","color","items"])]),_:1},8,["gap"]),t(p,{"model-value":S})]),_:1},8,["gap"])]),_:1})]),_:1})]),_:1},8,["headline","model"])):K("",!0)}})})),R,$=A((()=>{w(),w(),R=D}));$();export{R as default};
