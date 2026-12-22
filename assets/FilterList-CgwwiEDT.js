import{n as C,t as U}from"./NeonCardBody-wkjXwSMo.js";import{A as E,Ct as p,D as F,Jt as m,O as t,b as z,ht as B,lt as D,t as S,v as n,y as $,yn as i}from"./_plugin-vue_export-helper-Dl-1MJI-.js";import{t as w}from"./NeonStack-DDf5iFl_.js";import{t as A}from"./NeonCardHeader-7ALve56N.js";import{t as H}from"./NeonFilterList-DOia4peZ.js";import{t as T}from"./ComponentDocumentation-D4S2I8FG.js";import{t as J}from"./Editor-Bq_VCZji.js";import{_ as O}from"../index.js";var P=E({name:"FilterList",components:{NeonCard:C,NeonCardBody:U,NeonCardHeader:A,NeonFilterList:H,NeonStack:w,ComponentDocumentation:T,Editor:J},setup(){const l=i(null),e=i("A list of items to filter by"),s=i([{key:"key1",label:"Item 1",count:5837},{key:"key2",label:"Item 2",count:433},{key:"key3",label:"Item 3",count:327},{key:"key4",label:"Disabled item",count:100,disabled:!0}]),M=i([{key:"key1",label:"Item 1",count:5837},{key:"key2",label:"Item 2",count:433},{key:"key3",label:"Item 3",count:327},{key:"key4",label:"Item 4",count:100},{key:"key5",label:"Item 5",count:5837},{key:"key6",label:"Item 6",count:433},{key:"key7",label:"Item 7",count:327},{key:"key8",label:"Item 8",count:100}]),V=i([s.value[0].key]),k=i([s.value[0].key]),u=i([s.value[0].key]),d=i([s.value[0].key]),a=i([s.value[0].key]),r=i([s.value[0].key]),y=i([s.value[0].key]),f=i([s.value[0].key]),o=i([s.value[0].key]),v=i([s.value[0].key]),g=i([s.value[0].key]),b=`<neon-filter-list v-model="smallModel"
                  :items="items"
                  size="s"
/>
<neon-filter-list v-model="mediumModel"
                  :items="items"
/>
<neon-filter-list v-model="largeModel"
                  :items="items"
                  size="l"
/>`,L=`<neon-filter-list v-model="accentModel"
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
/>`,I=`<neon-filter-list v-model="singleModel"
                  :items="items"
                  :multiple="false"
/>
<neon-filter-list v-model="multipleModel"
                  :items="items"
/>`,N=`<neon-filter-list v-model="unlimitedModel"
                  :display-count="0"
                  :items="longItemList"
/>
<neon-filter-list v-model="customLimitModel"
                  :display-count="5"
                  :items="longItemList"
                  color="brand"
/>`;return D(()=>l.value=O.getComponentConfig("NeonFilterList")),{menuModel:l,headline:e,items:s,longItemList:M,sizeExamples:b,colorExamples:L,typeExamples:I,limitExamples:N,smallModel:V,mediumModel:k,largeModel:u,accentModel:d,brandModel:a,primaryModel:r,singleModel:y,multipleModel:f,defaultLimitModel:o,customLimitModel:v,unlimitedModel:g}}});function j(l,e,s,M,V,k){const u=p("neon-card-body"),d=p("neon-filter-list"),a=p("neon-stack"),r=p("editor"),y=p("neon-card"),f=p("component-documentation");return l.menuModel?(B(),$(f,{key:0,headline:l.headline,model:l.menuModel},{default:m(()=>[t(y,null,{default:m(()=>[t(u,null,{default:m(()=>[...e[14]||(e[14]=[n("p",null,[n("strong",null,"NeonFilterList"),F(" is an alternative component to a select where the values are displayed in a visible list to the user. This component is particularly useful for presenting filters to the user and also provides the option of displaying the item counts with each list item. ")],-1)])]),_:1}),t(u,null,{default:m(()=>[e[18]||(e[18]=n("h2",{class:"neon-h3"},"Filter list sizes",-1)),t(a,{gap:"l"},{default:m(()=>[t(a,{gap:"m"},{default:m(()=>[e[15]||(e[15]=n("h4",null,"Small",-1)),t(d,{modelValue:l.smallModel,"onUpdate:modelValue":e[0]||(e[0]=o=>l.smallModel=o),items:l.items,size:"s"},null,8,["modelValue","items"]),e[16]||(e[16]=n("h4",null,"Medium",-1)),t(d,{modelValue:l.mediumModel,"onUpdate:modelValue":e[1]||(e[1]=o=>l.mediumModel=o),items:l.items},null,8,["modelValue","items"]),e[17]||(e[17]=n("h4",null,"Large",-1)),t(d,{modelValue:l.largeModel,"onUpdate:modelValue":e[2]||(e[2]=o=>l.largeModel=o),items:l.items,size:"l"},null,8,["modelValue","items"])]),_:1}),t(r,{modelValue:l.sizeExamples,"onUpdate:modelValue":e[3]||(e[3]=o=>l.sizeExamples=o)},null,8,["modelValue"])]),_:1})]),_:1}),t(u,null,{default:m(()=>[e[22]||(e[22]=n("h2",{class:"neon-h3"},"Filter list colors",-1)),t(a,{gap:"l"},{default:m(()=>[t(a,{gap:"m"},{default:m(()=>[e[19]||(e[19]=n("h4",null,"Accent",-1)),t(d,{modelValue:l.accentModel,"onUpdate:modelValue":e[4]||(e[4]=o=>l.accentModel=o),items:l.items,color:"accent"},null,8,["modelValue","items"]),e[20]||(e[20]=n("h4",null,"Brand",-1)),t(d,{modelValue:l.brandModel,"onUpdate:modelValue":e[5]||(e[5]=o=>l.brandModel=o),items:l.items,color:"brand"},null,8,["modelValue","items"]),e[21]||(e[21]=n("h4",null,"Primary",-1)),t(d,{modelValue:l.primaryModel,"onUpdate:modelValue":e[6]||(e[6]=o=>l.primaryModel=o),items:l.items,color:"primary"},null,8,["modelValue","items"])]),_:1}),t(r,{modelValue:l.colorExamples,"onUpdate:modelValue":e[7]||(e[7]=o=>l.colorExamples=o)},null,8,["modelValue"])]),_:1})]),_:1}),t(u,null,{default:m(()=>[e[25]||(e[25]=n("h2",{class:"neon-h3"},"Filter list selection type",-1)),t(a,{gap:"l"},{default:m(()=>[t(a,{gap:"m"},{default:m(()=>[e[23]||(e[23]=n("h4",null,"Single select",-1)),t(d,{modelValue:l.singleModel,"onUpdate:modelValue":e[8]||(e[8]=o=>l.singleModel=o),items:l.items,multiple:!1},null,8,["modelValue","items"]),e[24]||(e[24]=n("h4",null,"Multi select",-1)),t(d,{modelValue:l.multipleModel,"onUpdate:modelValue":e[9]||(e[9]=o=>l.multipleModel=o),items:l.items},null,8,["modelValue","items"])]),_:1}),t(r,{modelValue:l.typeExamples,"onUpdate:modelValue":e[10]||(e[10]=o=>l.typeExamples=o)},null,8,["modelValue"])]),_:1})]),_:1}),t(u,null,{default:m(()=>[e[28]||(e[28]=n("h2",{class:"neon-h3"},"Limit items displayed",-1)),t(a,{gap:"l"},{default:m(()=>[t(a,{gap:"m"},{default:m(()=>[e[26]||(e[26]=n("h4",null,"Unlimited (default)",-1)),t(d,{modelValue:l.unlimitedModel,"onUpdate:modelValue":e[11]||(e[11]=o=>l.unlimitedModel=o),"display-count":0,items:l.longItemList},null,8,["modelValue","items"]),e[27]||(e[27]=n("h4",null,"Limited",-1)),t(d,{modelValue:l.customLimitModel,"onUpdate:modelValue":e[12]||(e[12]=o=>l.customLimitModel=o),"display-count":5,items:l.longItemList,color:"brand"},null,8,["modelValue","items"])]),_:1}),t(r,{modelValue:l.limitExamples,"onUpdate:modelValue":e[13]||(e[13]=o=>l.limitExamples=o)},null,8,["modelValue"])]),_:1})]),_:1})]),_:1})]),_:1},8,["headline","model"])):z("",!0)}var Z=S(P,[["render",j]]);export{Z as default};
