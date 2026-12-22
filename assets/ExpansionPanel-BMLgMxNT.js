import{n as y,t as N}from"./NeonCardBody-wkjXwSMo.js";import{A as C,Ct as u,D as f,Jt as a,O as l,b as w,fr as s,ht as E,lt as h,t as U,v as d,y as z,yn as p}from"./_plugin-vue_export-helper-Dl-1MJI-.js";import{t as M}from"./NeonStack-DDf5iFl_.js";import{t as P}from"./ComponentDocumentation-D4S2I8FG.js";import{t as T}from"./Editor-Bq_VCZji.js";import{_ as I,c as S}from"../index.js";var D=C({name:"ExpansionPanel",components:{NeonCard:y,NeonCardBody:N,NeonExpansionPanel:S,NeonStack:M,ComponentDocumentation:P,Editor:T},setup(){const e=p(null),n=p("Expandable/collapsible container for content"),V=p(!1),g=p(!1),c=p(!1),k=p(!1),m=p(!1),t=p(!1),i=p(!1),r=p(!1),x=p(!1),b=`Spicy jalapeno bacon ipsum dolor amet biltong porchetta cupim sausage pork loin. Ham porchetta
brisket, kielbasa ham hock sirloin ground round strip steak jowl jerky short ribs pork loin frankfurter.`,o=`<neon-expansion-panel v-model="expanded1"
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
</neon-expansion-panel>`,v=`<neon-expansion-panel v-model="expanded4"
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
`;return h(()=>e.value=I.getComponentConfig("NeonExpansionPanel")),{menuModel:e,headline:n,sizesTemplate:o,moreTemplate:v,content:b,expanded1:V,expanded2:g,expanded3:c,expanded4:k,expanded6:m,expanded7:t,expanded8:i,expanded9:r,expanded10:x}}});function B(e,n,V,g,c,k){const m=u("neon-card-body"),t=u("neon-expansion-panel"),i=u("neon-stack"),r=u("editor"),x=u("neon-card"),b=u("component-documentation");return e.menuModel?(E(),z(b,{key:0,headline:e.headline,model:e.menuModel},{default:a(()=>[l(x,null,{default:a(()=>[l(m,null,{default:a(()=>[...n[11]||(n[11]=[d("p",null,[f(" The "),d("strong",null,"NeonExpansionPanel"),f(" is used to show and hide content that may be less important or too large to display on screen all the time. It can also be used to expand lists of items, e.g. "),d("em",null,"Show more"),f(". "),d("strong",null,"NeonExpansionPanel"),f(" consists of a button which, when clicked, toggles the open/closed state of the expansion panel and a slot for the content to display on expansion. ")],-1)])]),_:1}),l(m,null,{default:a(()=>[n[12]||(n[12]=d("h2",{class:"neon-h3"},"Expansion panel sizes",-1)),l(i,{gap:"l"},{default:a(()=>[l(i,{class:"example-expansion-panel",gap:"l"},{default:a(()=>[l(t,{modelValue:e.expanded1,"onUpdate:modelValue":n[0]||(n[0]=o=>e.expanded1=o),label:"Small",size:"s"},{default:a(()=>[d("p",null,s(e.content),1)]),_:1},8,["modelValue"]),l(t,{modelValue:e.expanded2,"onUpdate:modelValue":n[1]||(n[1]=o=>e.expanded2=o),label:"Medium",size:"m"},{default:a(()=>[d("p",null,s(e.content),1)]),_:1},8,["modelValue"]),l(t,{modelValue:e.expanded3,"onUpdate:modelValue":n[2]||(n[2]=o=>e.expanded3=o),label:"Large",size:"l"},{default:a(()=>[d("p",null,s(e.content),1)]),_:1},8,["modelValue"])]),_:1}),l(r,{modelValue:e.sizesTemplate,"onUpdate:modelValue":n[3]||(n[3]=o=>e.sizesTemplate=o)},null,8,["modelValue"])]),_:1})]),_:1}),l(m,null,{default:a(()=>[n[13]||(n[13]=d("h2",{class:"neon-h3"},"More styles",-1)),l(i,{gap:"l"},{default:a(()=>[l(i,{class:"example-expansion-panel",gap:"l"},{default:a(()=>[l(t,{modelValue:e.expanded4,"onUpdate:modelValue":n[4]||(n[4]=o=>e.expanded4=o),icon:"contrast",label:"With icon"},{default:a(()=>[d("p",null,s(e.content),1)]),_:1},8,["modelValue"]),l(t,{modelValue:e.expanded6,"onUpdate:modelValue":n[5]||(n[5]=o=>e.expanded6=o),"full-width":!0,label:"Full width"},{default:a(()=>[d("p",null,s(e.content),1)]),_:1},8,["modelValue"]),l(t,{modelValue:e.expanded7,"onUpdate:modelValue":n[6]||(n[6]=o=>e.expanded7=o),disabled:!0,label:"Disabled"},{default:a(()=>[d("p",null,s(e.content),1)]),_:1},8,["modelValue"]),l(t,{modelValue:e.expanded8,"onUpdate:modelValue":n[7]||(n[7]=o=>e.expanded8=o),label:"From bottom",position:"bottom"},{default:a(()=>[d("p",null,s(e.content),1)]),_:1},8,["modelValue"]),l(t,{modelValue:e.expanded9,"onUpdate:modelValue":n[8]||(n[8]=o=>e.expanded9=o),"indicator-position":"left",label:"Indicator Left"},{default:a(()=>[d("p",null,s(e.content),1)]),_:1},8,["modelValue"]),l(t,{modelValue:e.expanded10,"onUpdate:modelValue":n[9]||(n[9]=o=>e.expanded10=o),"full-width":""},{header:a(({expanded:o})=>[d("p",null,s(o?"I am expanded":"I am not expanded"),1)]),default:a(()=>[d("p",null,s(e.content),1)]),_:1},8,["modelValue"])]),_:1}),l(r,{modelValue:e.moreTemplate,"onUpdate:modelValue":n[10]||(n[10]=o=>e.moreTemplate=o)},null,8,["modelValue"])]),_:1})]),_:1})]),_:1})]),_:1},8,["headline","model"])):w("",!0)}var H=U(D,[["render",B]]);export{H as default};
