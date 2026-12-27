import{$ as C,$n as p,Bn as l,Fn as t,Gt as u,In as S,Kt as m,Ln as I,Mn as B,Nt as f,On as D,Pt as F,Q as i,Un as T,Vn as j,Wn as W,Xn as d,Yn as o,Zn as e,kn as H,pn as v,sn as $,t as G,tr as _,zn as r}from"../index.js";import{n as K,t as P}from"./Editor-Eocvtj6K.js";import{n as O,t as Q}from"./ComponentDocumentation-BvhmfJwF.js";var s,h,w,M,L=_((()=>{B(),O(),K(),H(),G(),s=`Spicy jalapeno bacon ipsum dolor amet biltong porchetta cupim sausage pork loin. Ham porchetta
brisket, kielbasa ham hock sirloin ground round strip steak jowl jerky short ribs pork loin frankfurter.`,h=`<neon-expansion-panel v-model="expanded1"
                      label="Small"
                      size="s"
>
  <p>{{ content }}</p>
</neon-expansion-panel>
<neon-expansion-panel v-model="expanded2"
                      label="Medium"
                      size="m"
>
  <p>{{ content }}</p>
</neon-expansion-panel>
<neon-expansion-panel v-model="expanded3"
                      label="Large"
                      size="l"
>
  <p>{{ content }}</p>
</neon-expansion-panel>`,w=`<neon-expansion-panel v-model="expanded4"
                      icon="contrast"
                      label="With icon"
>
  <p>{{ content }}</p>
</neon-expansion-panel>
<neon-expansion-panel v-model="expanded6"
                      :full-width="true"
                      label="Full width"
>
  <p>{{ content }}</p>
</neon-expansion-panel>
<neon-expansion-panel v-model="expanded7"
                      :disabled="true"
                      label="Disabled"
>
  <p>{{ content }}</p>
</neon-expansion-panel>
<neon-expansion-panel v-model="expanded8"
                      label="From bottom"
                      position="bottom"
>
  <p>{{ content }}</p>
</neon-expansion-panel>
<neon-expansion-panel v-model="expanded9"
                      label="Indicator Left"
                      indicator-position="left"
>
  <p>{{ content }}</p>
</neon-expansion-panel>

<neon-expansion-panel v-model="expanded10" full-width>
  <template #header="{ expanded }">
    <p>{{ expanded ? 'I am expanded' : 'I am not expanded' }}</p>
  </template>
  <p>{{ content }}</p>
</neon-expansion-panel>
`,M=j({__name:"ExpansionPanel",setup(q){const x=d(null),U=d("Expandable/collapsible container for content"),b=d(!1),V=d(!1),g=d(!1),c=d(!1),N=d(!1),z=d(!1),k=d(!1),y=d(!1),E=d(!1);return T(()=>x.value=D.getComponentConfig("NeonExpansionPanel")),(A,n)=>x.value?(W(),S(Q,{key:0,headline:U.value,model:x.value},{default:o(()=>[l(e(F),null,{default:o(()=>[l(e(f),null,{default:o(()=>[...n[9]||(n[9]=[t("p",null,[r(" The "),t("strong",null,"NeonExpansionPanel"),r(" is used to show and hide content that may be less important or too large to display on screen all the time. It can also be used to expand lists of items, e.g. "),t("em",null,"Show more"),r(". "),t("strong",null,"NeonExpansionPanel"),r(" consists of a button which, when clicked, toggles the open/closed state of the expansion panel and a slot for the content to display on expansion. ")],-1)])]),_:1}),l(e(f),null,{default:o(()=>[n[10]||(n[10]=t("h2",{class:"neon-h3"},"Expansion panel sizes",-1)),l(e(u),{gap:e(m).Large},{default:o(()=>[l(e(u),{gap:e(m).Large,class:"example-expansion-panel"},{default:o(()=>[l(e(i),{modelValue:b.value,"onUpdate:modelValue":n[0]||(n[0]=a=>b.value=a),size:e(v).Small,label:"Small"},{default:o(()=>[t("p",null,p(s))]),_:1},8,["modelValue","size"]),l(e(i),{modelValue:V.value,"onUpdate:modelValue":n[1]||(n[1]=a=>V.value=a),size:e(v).Medium,label:"Medium"},{default:o(()=>[t("p",null,p(s))]),_:1},8,["modelValue","size"]),l(e(i),{modelValue:g.value,"onUpdate:modelValue":n[2]||(n[2]=a=>g.value=a),size:e(v).Large,label:"Large"},{default:o(()=>[t("p",null,p(s))]),_:1},8,["modelValue","size"])]),_:1},8,["gap"]),l(P,{"model-value":h})]),_:1},8,["gap"])]),_:1}),l(e(f),null,{default:o(()=>[n[11]||(n[11]=t("h2",{class:"neon-h3"},"More styles",-1)),l(e(u),{gap:e(m).Large},{default:o(()=>[l(e(u),{gap:e(m).Large,class:"example-expansion-panel"},{default:o(()=>[l(e(i),{modelValue:c.value,"onUpdate:modelValue":n[3]||(n[3]=a=>c.value=a),icon:"contrast",label:"With icon"},{default:o(()=>[t("p",null,p(s))]),_:1},8,["modelValue"]),l(e(i),{modelValue:N.value,"onUpdate:modelValue":n[4]||(n[4]=a=>N.value=a),"full-width":!0,label:"Full width"},{default:o(()=>[t("p",null,p(s))]),_:1},8,["modelValue"]),l(e(i),{modelValue:z.value,"onUpdate:modelValue":n[5]||(n[5]=a=>z.value=a),disabled:!0,label:"Disabled"},{default:o(()=>[t("p",null,p(s))]),_:1},8,["modelValue"]),l(e(i),{modelValue:k.value,"onUpdate:modelValue":n[6]||(n[6]=a=>k.value=a),position:e(C).Bottom,label:"From bottom"},{default:o(()=>[t("p",null,p(s))]),_:1},8,["modelValue","position"]),l(e(i),{modelValue:y.value,"onUpdate:modelValue":n[7]||(n[7]=a=>y.value=a),"indicator-position":e($).Left,label:"Indicator Left"},{default:o(()=>[t("p",null,p(s))]),_:1},8,["modelValue","indicator-position"]),l(e(i),{modelValue:E.value,"onUpdate:modelValue":n[8]||(n[8]=a=>E.value=a),"full-width":""},{header:o(({expanded:a})=>[t("p",null,p(a?"I am expanded":"I am not expanded"),1)]),default:o(()=>[t("p",null,p(s))]),_:1},8,["modelValue"])]),_:1},8,["gap"]),l(P,{"model-value":w})]),_:1},8,["gap"])]),_:1})]),_:1})]),_:1},8,["headline","model"])):I("",!0)}})})),X=_((()=>{})),Y,Z=_((()=>{L(),L(),X(),Y=M}));Z();export{Y as default};
