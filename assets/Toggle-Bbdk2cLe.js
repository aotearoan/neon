import{n as F,r as J,t as G}from"./NeonCardBody-wkjXwSMo.js";import{A as H,Ct as y,D as B,Jt as n,O as t,b as r,fr as g,ht as p,lt as K,t as P,v as i,x as f,y as Q,yn as a}from"./_plugin-vue_export-helper-Dl-1MJI-.js";import{n as X}from"./NeonSwitch-wUbTP8W1.js";import{t as Y}from"./NeonStack-DDf5iFl_.js";import{t as Z}from"./NeonToggle-BHZ-uvG9.js";import{t as h}from"./ComponentDocumentation-D4S2I8FG.js";import{t as _}from"./Editor-Bq_VCZji.js";import{_ as x,f as ee}from"../index.js";var oe=H({name:"Toggle",components:{NeonCard:F,NeonCardBody:G,NeonInline:ee,NeonToggle:Z,NeonStack:Y,ComponentDocumentation:h,Editor:_},setup(){const l=a(null),o=a("For selecting one of several items"),b=a([{key:"key-1",label:"Label 1",icon:"chevron-left"},{key:"key-2",label:"Label 2",disabled:!0},{key:"key-3",label:"Label 3"},{key:"key-4",label:"Label 4",disabled:!0}]),U=a(b.value.map((v,C)=>({...v,description:`description ${C}`,disabled:!1}))),N=a(b.value.map((v,C)=>({...v,description:`description ${C}`,disabled:!1}))),z=a([{key:"left",icon:"align-left"},{key:"centered",icon:"align-center"},{key:"right",icon:"align-right"}]),m=a("key-2"),s=a("key-2"),d=a("key-2"),u=a("key-2"),c=a("key-2"),k=a("key-2"),e=a("left"),V=a("key-2"),T=a("key-2"),D=a("key-2"),W=a("key-1"),R=a("key-1"),I=a("centered"),M=a(Object.values(X)),S=a(Object.values(J)),$=`<neon-toggle v-model="selected1" :model="model" name="toggle-1" size="s" />
<neon-toggle v-model="selected2" :model="model" name="toggle-2" size="m" />
<neon-toggle v-model="selected3" :model="model" name="toggle-3" size="l" />`,A=`<neon-toggle v-model="selected4" :model="model" name="toggle-4" />
<neon-toggle v-model="selected5" :model="model" color="info" name="toggle-5" />
<neon-toggle v-model="selected6" :model="model" color="success" name="toggle-6" />`,O='<neon-toggle v-model="selected7" :model="iconModel" name="toggle-7" />',w=`<neon-toggle v-model="selected8"
             :model="model"
             color="success"
             name="toggle-8"
             orientation="horizontal"
             toggle-style="radio-buttons" />
<neon-toggle v-model="selected9" :model="model" name="toggle-9" toggle-style="radio-buttons" />`,L=`<neon-toggle v-model="selected10"
             :model="modelWithDescriptions"
             name="toggle-10"
             toggle-style="radio-buttons"
>
  <template #option="{ option, index }">
    <neon-stack gap="s">
      <span v-if="option.label">{{ option.label }}</span>
      <span v-if="option.description" class="neon-color-text-tertiary">
        {{ option.description }}
      </span>
    </neon-stack>
  </template>
</neon-toggle>`,E=`<neon-toggle v-model="selected10"
             :model="modelWithDescriptions"
             name="toggle-10"
             toggle-style="radio-buttons"
>
  <template #option="{ option, index }">
    <neon-stack gap="s">
      <span v-if="option.label">{{ option.label }}</span>
      <span v-if="option.description" className="neon-color-text-tertiary">
        {{ option.description }}
      </span>
    </neon-stack>
  </template>
  <template #additionalContent="{ option, index }">
    <p>Option key = {{ option.key }}</p>
    <p>Index = {{ index }}</p>
  </template>
</neon-toggle>`,j=`<neon-toggle v-model="selected11"
             :model="modelCard"
             name="toggle-11"
             toggle-style="card"
>
  <template #option="{ option, index }">
    <neon-stack gap="s">
      <span v-if="option.label">{{ option.label }}</span>
      <span v-if="option.description" class="neon-color-text-tertiary">
        {{ option.description }}
      </span>
    </neon-stack>
  </template>
</neon-toggle>`,q=`<neon-toggle v-model="selected12"
             :model="modelCard"
             name="toggle-12"
             toggle-style="table"
>
  <template #option="{ option, index }">
    <neon-inline gap="l">
      <span v-if="option.label">{{ option.label }}</span>
      <span v-if="option.description" class="neon-color-text-tertiary">
        {{ option.description }}
      </span>
    </neon-inline>
  </template>
</neon-toggle>`;return K(()=>l.value=x.getComponentConfig("NeonToggle")),{menuModel:l,headline:o,model:b,modelWithDescriptions:U,modelCard:N,iconModel:z,selected1:m,selected2:s,selected3:d,selected4:u,selected5:c,selected6:k,selected7:e,selected8:V,selected9:T,selected10:D,selected11:W,selected12:R,iconSelected:I,colors:M,sizes:S,toggleSizes:$,toggleColors:A,toggleIcons:O,radioButtons:w,radioButtonsWithDescriptions:L,radioButtonsWithAdditionalContent:E,cardRadioButtons:j,tableRadioButtons:q}}}),le={key:0},te={key:1,class:"neon-color-text-tertiary"},ne={key:0},de={key:1,class:"neon-color-text-tertiary"},ae={key:0},se={key:1,class:"neon-color-text-tertiary"},ie={key:0},me={key:1,class:"neon-color-text-tertiary"};function ue(l,o,b,U,N,z){const m=y("neon-card-body"),s=y("neon-toggle"),d=y("neon-stack"),u=y("editor"),c=y("neon-card"),k=y("component-documentation");return l.menuModel?(p(),Q(k,{key:0,headline:l.headline,model:l.menuModel},{default:n(()=>[t(c,null,{default:n(()=>[t(m,null,{default:n(()=>[...o[21]||(o[21]=[i("p",null,[B(" A toggle component for selecting one value from a range of options. This is equivalent to a radio button group. It can be styled as a "),i("em",null,"Toggle"),B(" or as "),i("em",null,"Radio"),B(" buttons. ")],-1)])]),_:1}),t(m,null,{default:n(()=>[o[22]||(o[22]=i("h2",{class:"neon-h3"},"Toggle sizes",-1)),t(d,{gap:"l"},{default:n(()=>[t(d,{gap:"m"},{default:n(()=>[t(s,{modelValue:l.selected1,"onUpdate:modelValue":o[0]||(o[0]=e=>l.selected1=e),model:l.model,name:"toggle-1",size:"s"},null,8,["modelValue","model"]),t(s,{modelValue:l.selected2,"onUpdate:modelValue":o[1]||(o[1]=e=>l.selected2=e),model:l.model,name:"toggle-2",size:"m"},null,8,["modelValue","model"]),t(s,{modelValue:l.selected3,"onUpdate:modelValue":o[2]||(o[2]=e=>l.selected3=e),model:l.model,name:"toggle-3",size:"l"},null,8,["modelValue","model"])]),_:1}),t(u,{modelValue:l.toggleSizes,"onUpdate:modelValue":o[3]||(o[3]=e=>l.toggleSizes=e)},null,8,["modelValue"])]),_:1})]),_:1}),t(m,null,{default:n(()=>[o[23]||(o[23]=i("h2",{class:"neon-h3"},"Toggle colors",-1)),t(d,{gap:"l"},{default:n(()=>[t(d,{gap:"m"},{default:n(()=>[t(s,{modelValue:l.selected4,"onUpdate:modelValue":o[4]||(o[4]=e=>l.selected4=e),model:l.model,name:"toggle-4"},null,8,["modelValue","model"]),t(s,{modelValue:l.selected5,"onUpdate:modelValue":o[5]||(o[5]=e=>l.selected5=e),model:l.model,color:"info",name:"toggle-5"},null,8,["modelValue","model"]),t(s,{modelValue:l.selected6,"onUpdate:modelValue":o[6]||(o[6]=e=>l.selected6=e),model:l.model,color:"success",name:"toggle-6"},null,8,["modelValue","model"])]),_:1}),t(u,{modelValue:l.toggleColors,"onUpdate:modelValue":o[7]||(o[7]=e=>l.toggleColors=e)},null,8,["modelValue"])]),_:1})]),_:1}),t(m,null,{default:n(()=>[o[24]||(o[24]=i("h2",{class:"neon-h3"},"Toggle with icons",-1)),t(d,{gap:"l"},{default:n(()=>[t(s,{modelValue:l.selected7,"onUpdate:modelValue":o[8]||(o[8]=e=>l.selected7=e),model:l.iconModel,name:"toggle-7"},null,8,["modelValue","model"]),t(u,{modelValue:l.toggleIcons,"onUpdate:modelValue":o[9]||(o[9]=e=>l.toggleIcons=e)},null,8,["modelValue"])]),_:1})]),_:1}),t(m,null,{default:n(()=>[o[25]||(o[25]=i("h2",{class:"neon-h3"},"Radio buttons",-1)),t(d,{gap:"l"},{default:n(()=>[t(d,{gap:"m"},{default:n(()=>[t(s,{modelValue:l.selected8,"onUpdate:modelValue":o[10]||(o[10]=e=>l.selected8=e),model:l.model,color:"success",name:"toggle-8",orientation:"horizontal","toggle-style":"radio-buttons"},null,8,["modelValue","model"]),t(s,{modelValue:l.selected9,"onUpdate:modelValue":o[11]||(o[11]=e=>l.selected9=e),model:l.model,name:"toggle-9","toggle-style":"radio-buttons"},null,8,["modelValue","model"])]),_:1}),t(u,{modelValue:l.radioButtons,"onUpdate:modelValue":o[12]||(o[12]=e=>l.radioButtons=e)},null,8,["modelValue"])]),_:1})]),_:1}),t(m,null,{default:n(()=>[o[26]||(o[26]=i("h2",{class:"neon-h3"},"Radio buttons overriding label with slot",-1)),t(d,{gap:"l"},{default:n(()=>[t(d,{gap:"m"},{default:n(()=>[t(s,{modelValue:l.selected10,"onUpdate:modelValue":o[13]||(o[13]=e=>l.selected10=e),model:l.modelWithDescriptions,name:"toggle-10","toggle-style":"radio-buttons"},{option:n(({option:e,index:V})=>[t(d,{gap:"s"},{default:n(()=>[e.label?(p(),f("span",le,g(e.label),1)):r("",!0),e.description?(p(),f("span",te,g(e.description),1)):r("",!0)]),_:2},1024)]),_:1},8,["modelValue","model"])]),_:1}),t(u,{modelValue:l.radioButtonsWithDescriptions,"onUpdate:modelValue":o[14]||(o[14]=e=>l.radioButtonsWithDescriptions=e)},null,8,["modelValue"])]),_:1})]),_:1}),t(m,null,{default:n(()=>[o[27]||(o[27]=i("h2",{class:"neon-h3"},"Radio buttons with additional content slot",-1)),t(d,{gap:"l"},{default:n(()=>[t(d,{gap:"m"},{default:n(()=>[t(s,{modelValue:l.selected10,"onUpdate:modelValue":o[15]||(o[15]=e=>l.selected10=e),model:l.modelWithDescriptions,name:"toggle-10","toggle-style":"radio-buttons"},{option:n(({option:e,index:V})=>[t(d,{gap:"s"},{default:n(()=>[e.label?(p(),f("span",ne,g(e.label),1)):r("",!0),e.description?(p(),f("span",de,g(e.description),1)):r("",!0)]),_:2},1024)]),additionalContent:n(({option:e,index:V})=>[i("p",null,"Option key = "+g(e.key),1),i("p",null,"Index = "+g(V),1)]),_:1},8,["modelValue","model"])]),_:1}),t(u,{modelValue:l.radioButtonsWithAdditionalContent,"onUpdate:modelValue":o[16]||(o[16]=e=>l.radioButtonsWithAdditionalContent=e)},null,8,["modelValue"])]),_:1})]),_:1}),t(m,null,{default:n(()=>[o[28]||(o[28]=i("h2",{class:"neon-h3"},"Card style radio buttons",-1)),t(d,{gap:"l"},{default:n(()=>[t(d,{gap:"m"},{default:n(()=>[t(s,{modelValue:l.selected11,"onUpdate:modelValue":o[17]||(o[17]=e=>l.selected11=e),model:l.modelCard,name:"toggle-11","toggle-style":"card"},{option:n(({option:e,index:V})=>[t(d,{gap:"s"},{default:n(()=>[e.label?(p(),f("span",ae,g(e.label),1)):r("",!0),e.description?(p(),f("span",se,g(e.description),1)):r("",!0)]),_:2},1024)]),_:1},8,["modelValue","model"])]),_:1}),t(u,{modelValue:l.cardRadioButtons,"onUpdate:modelValue":o[18]||(o[18]=e=>l.cardRadioButtons=e)},null,8,["modelValue"])]),_:1})]),_:1}),t(m,null,{default:n(()=>[o[29]||(o[29]=i("h2",{class:"neon-h3"},"Table style single select",-1)),t(d,{gap:"l"},{default:n(()=>[t(d,null,{default:n(()=>[t(s,{modelValue:l.selected12,"onUpdate:modelValue":o[19]||(o[19]=e=>l.selected12=e),model:l.modelCard,name:"toggle-12","toggle-style":"table"},{option:n(({option:e,index:V})=>[t(d,{gap:"s"},{default:n(()=>[e.label?(p(),f("span",ie,g(e.label),1)):r("",!0),e.description?(p(),f("span",me,g(e.description),1)):r("",!0)]),_:2},1024)]),_:1},8,["modelValue","model"])]),_:1}),t(u,{modelValue:l.tableRadioButtons,"onUpdate:modelValue":o[20]||(o[20]=e=>l.tableRadioButtons=e)},null,8,["modelValue"])]),_:1})]),_:1})]),_:1})]),_:1},8,["headline","model"])):r("",!0)}var ke=P(oe,[["render",ue]]);export{ke as default};
