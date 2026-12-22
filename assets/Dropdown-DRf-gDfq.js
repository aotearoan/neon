import{n as z,t as I}from"./NeonCardBody-wkjXwSMo.js";import{A as M,Ct as i,D as f,Jt as e,O as n,b as W,ht as X,lt as $,t as H,v as t,y as A,yn as r}from"./_plugin-vue_export-helper-Dl-1MJI-.js";import{t as L}from"./NeonStack-DDf5iFl_.js";import{t as P}from"./NeonDropdown-CQfnCewS.js";import{t as J}from"./ComponentDocumentation-D4S2I8FG.js";import{t as j}from"./Editor-Bq_VCZji.js";import{_ as F,f as G}from"../index.js";var K=M({name:"Dropdown",components:{NeonCard:z,NeonCardBody:I,NeonDropdown:P,NeonStack:L,NeonInline:G,ComponentDocumentation:J,Editor:j},setup(){const l=r(null),o=r("Display content in a popup over the page"),y=r(!1),O=r(!1),V=r(!1),g=r(!1),u=r(!1),p=r(!1),a=r(!1),s=r(!1),m=r(!1),b=r(!1),w=r(!1),d=r(!1),D=r(!1),v=r(!1),E=r(!1),U=r(!1),N=`<neon-dropdown v-model="sOpen" label="Small" size="s">
  <neon-card-body>
    <p>Dropdown contents</p>
  </neon-card-body>
</neon-dropdown>
<neon-dropdown v-model="mOpen" label="Medium" size="m">
  <neon-card-body>
    <p>Dropdown contents</p>
  </neon-card-body>
</neon-dropdown>
<neon-dropdown v-model="lOpen" label="Large" size="l">
  <neon-card-body>
    <p>Dropdown contents</p>
  </neon-card-body>
</neon-dropdown>`,S=`<neon-dropdown v-model="solidButtonOpen"
               dropdown-style="solid"
               label="Solid"
>
  <neon-card-body>
    <p>Dropdown contents</p>
  </neon-card-body>
</neon-dropdown>
<neon-dropdown v-model="textOpen"
               dropdown-style="text"
               label="Text"
>
  <neon-card-body>
    <p>Dropdown contents</p>
  </neon-card-body>
</neon-dropdown>`,B=`<neon-dropdown v-model="badgeSquareOpen"
               dropdown-style="square-badge"
               label="XD"
>
  <neon-card-body>
    <p>Dropdown contents</p>
  </neon-card-body>
</neon-dropdown>
<neon-dropdown v-model="badgeCircularOpen"
               dropdown-style="circular-badge"
               label="XD"
>
  <neon-card-body>
    <p>Dropdown contents</p>
  </neon-card-body>
</neon-dropdown>`,C=`<neon-dropdown v-model="withIconOpen"
               icon="plus"
               label="With icon"
>
  <neon-card-body>
    <p>Dropdown contents</p>
  </neon-card-body>
</neon-dropdown>
<neon-dropdown v-model="iconOnlyOpen" icon="plus">
  <neon-card-body>
    <p>Dropdown contents</p>
  </neon-card-body>
</neon-dropdown>
<neon-dropdown v-model="badgeSquareOpen"
               dropdown-style="square-badge"
               icon="user"
>
  <neon-card-body>
    <p>Dropdown contents</p>
  </neon-card-body>
</neon-dropdown>
<neon-dropdown v-model="noIndicatorOpen"
               :indicator="false"
               label="No indicator"
>
  <neon-card-body>
    <p>Dropdown contents</p>
  </neon-card-body>
</neon-dropdown>`,q=`<neon-dropdown v-model="primaryOpen"
               color="primary"
               label="Primary"
>
  <neon-card-body>
    <p>Dropdown contents</p>
  </neon-card-body>
</neon-dropdown>
<neon-dropdown v-model="warnTextOpen"
               color="warn"
               dropdown-style="text"
               label="Warning"
>
  <neon-card-body>
    <p>Dropdown contents</p>
  </neon-card-body>
</neon-dropdown>`,T=`<neon-dropdown v-model="blOpen" label="Bottom left aligned">
  <neon-card-body>
    <p>Bacon ipsum dolor amet t-bone ribeye</p>
  </neon-card-body>
</neon-dropdown>
<neon-dropdown v-model="trOpen"
               label="Top right aligned"
               placement="top-right"
>
  <neon-card-body>
    <p>Bacon ipsum dolor amet t-bone ribeye</p>
  </neon-card-body>
</neon-dropdown>`,k=`<neon-dropdown v-model="hoverOpen"
               :open-on-hover="true"
               dropdown-style="text"
               label="Open on hover"
>
  <neon-card-body>
    <p>Bacon ipsum dolor amet t-bone ribeye</p>
  </neon-card-body>
</neon-dropdown>`;return $(()=>l.value=F.getComponentConfig("NeonDropdown")),{menuModel:l,headline:o,sizeExamples:N,colorExamples:q,iconExamples:C,buttonStyleExamples:S,badgeStyleExamples:B,positionExamples:T,openOnHoverExample:k,sOpen:y,mOpen:O,lOpen:V,disabledOpen:g,withIconOpen:u,iconOnlyOpen:p,noIndicatorOpen:a,textOpen:s,solidButtonOpen:m,primaryOpen:b,warnTextOpen:w,badgeSquareOpen:d,badgeCircularOpen:D,trOpen:v,blOpen:E,hoverOpen:U}}});function Q(l,o,y,O,V,g){const u=i("neon-stack"),p=i("neon-card-body"),a=i("neon-dropdown"),s=i("neon-inline"),m=i("editor"),b=i("neon-card"),w=i("component-documentation");return l.menuModel?(X(),A(w,{key:0,headline:l.headline,model:l.menuModel},{default:e(()=>[n(b,null,{default:e(()=>[n(p,null,{default:e(()=>[n(u,{gap:"l"},{default:e(()=>[...o[23]||(o[23]=[t("p",null," A general purpose dropdown component. This component consists of a button, to trigger the dropdown to open, and the dropdown content which is displayed above the page when the user clicks the button. ",-1),t("p",null," This can be useful for secondary (perhaps more complex) actions for which there is not enough space on the page or the action is asynchronous allowing the user to perform the action and continue what they were doing. Examples are providing links to copy and letting the user send feedback. ",-1),t("p",null,[t("strong",null,"NeonDropdown"),f(" is the basis for the "),t("strong",null,"NeonDropdownMenu"),f(" component and the "),t("strong",null,"NeonSelect"),f(" form component. ")],-1)])]),_:1})]),_:1}),n(p,null,{default:e(()=>[o[27]||(o[27]=t("h2",{class:"neon-h3"},"Dropdown sizes",-1)),n(u,{gap:"l"},{default:e(()=>[n(s,{gap:"l"},{default:e(()=>[n(a,{modelValue:l.sOpen,"onUpdate:modelValue":o[0]||(o[0]=d=>l.sOpen=d),label:"Small",size:"s"},{default:e(()=>[n(p,null,{default:e(()=>[...o[24]||(o[24]=[t("p",null,"Dropdown contents",-1)])]),_:1})]),_:1},8,["modelValue"]),n(a,{modelValue:l.mOpen,"onUpdate:modelValue":o[1]||(o[1]=d=>l.mOpen=d),label:"Medium",size:"m"},{default:e(()=>[n(p,null,{default:e(()=>[...o[25]||(o[25]=[t("p",null,"Dropdown contents",-1)])]),_:1})]),_:1},8,["modelValue"]),n(a,{modelValue:l.lOpen,"onUpdate:modelValue":o[2]||(o[2]=d=>l.lOpen=d),label:"Large",size:"l"},{default:e(()=>[n(p,null,{default:e(()=>[...o[26]||(o[26]=[t("p",null,"Dropdown contents",-1)])]),_:1})]),_:1},8,["modelValue"])]),_:1}),n(m,{modelValue:l.sizeExamples,"onUpdate:modelValue":o[3]||(o[3]=d=>l.sizeExamples=d)},null,8,["modelValue"])]),_:1})]),_:1}),n(p,null,{default:e(()=>[o[30]||(o[30]=t("h2",{class:"neon-h3"},"Dropdown colors",-1)),n(u,{gap:"l"},{default:e(()=>[n(s,{gap:"l"},{default:e(()=>[n(a,{modelValue:l.primaryOpen,"onUpdate:modelValue":o[4]||(o[4]=d=>l.primaryOpen=d),color:"primary",label:"Primary"},{default:e(()=>[n(p,null,{default:e(()=>[...o[28]||(o[28]=[t("p",null,"Dropdown contents",-1)])]),_:1})]),_:1},8,["modelValue"]),n(a,{modelValue:l.warnTextOpen,"onUpdate:modelValue":o[5]||(o[5]=d=>l.warnTextOpen=d),color:"warn","dropdown-style":"text",label:"Warning"},{default:e(()=>[n(p,null,{default:e(()=>[...o[29]||(o[29]=[t("p",null,"Dropdown contents",-1)])]),_:1})]),_:1},8,["modelValue"])]),_:1}),n(m,{modelValue:l.colorExamples,"onUpdate:modelValue":o[6]||(o[6]=d=>l.colorExamples=d)},null,8,["modelValue"])]),_:1})]),_:1}),n(p,null,{default:e(()=>[o[35]||(o[35]=t("h2",{class:"neon-h3"},"Dropdown with icons",-1)),n(u,{gap:"l"},{default:e(()=>[n(s,{gap:"l"},{default:e(()=>[n(a,{modelValue:l.withIconOpen,"onUpdate:modelValue":o[7]||(o[7]=d=>l.withIconOpen=d),icon:"plus",label:"With icon"},{default:e(()=>[n(p,null,{default:e(()=>[...o[31]||(o[31]=[t("p",null,"Dropdown contents",-1)])]),_:1})]),_:1},8,["modelValue"]),n(a,{modelValue:l.iconOnlyOpen,"onUpdate:modelValue":o[8]||(o[8]=d=>l.iconOnlyOpen=d),icon:"plus"},{default:e(()=>[n(p,null,{default:e(()=>[...o[32]||(o[32]=[t("p",null,"Dropdown contents",-1)])]),_:1})]),_:1},8,["modelValue"]),n(a,{modelValue:l.badgeSquareOpen,"onUpdate:modelValue":o[9]||(o[9]=d=>l.badgeSquareOpen=d),"dropdown-style":"square-badge",icon:"user"},{default:e(()=>[n(p,null,{default:e(()=>[...o[33]||(o[33]=[t("p",null,"Dropdown contents",-1)])]),_:1})]),_:1},8,["modelValue"]),n(a,{modelValue:l.noIndicatorOpen,"onUpdate:modelValue":o[10]||(o[10]=d=>l.noIndicatorOpen=d),indicator:!1,label:"No indicator"},{default:e(()=>[n(p,null,{default:e(()=>[...o[34]||(o[34]=[t("p",null,"Dropdown contents",-1)])]),_:1})]),_:1},8,["modelValue"])]),_:1}),n(m,{modelValue:l.iconExamples,"onUpdate:modelValue":o[11]||(o[11]=d=>l.iconExamples=d)},null,8,["modelValue"])]),_:1})]),_:1}),n(p,null,{default:e(()=>[o[38]||(o[38]=t("h2",{class:"neon-h3"},"Dropdown button styles",-1)),n(u,{gap:"l"},{default:e(()=>[n(s,{gap:"l"},{default:e(()=>[n(a,{modelValue:l.solidButtonOpen,"onUpdate:modelValue":o[12]||(o[12]=d=>l.solidButtonOpen=d),"dropdown-style":"solid",label:"Solid"},{default:e(()=>[n(p,null,{default:e(()=>[...o[36]||(o[36]=[t("p",null,"Dropdown contents",-1)])]),_:1})]),_:1},8,["modelValue"]),n(a,{modelValue:l.textOpen,"onUpdate:modelValue":o[13]||(o[13]=d=>l.textOpen=d),"dropdown-style":"text",label:"Text"},{default:e(()=>[n(p,null,{default:e(()=>[...o[37]||(o[37]=[t("p",null,"Dropdown contents",-1)])]),_:1})]),_:1},8,["modelValue"])]),_:1}),n(m,{modelValue:l.buttonStyleExamples,"onUpdate:modelValue":o[14]||(o[14]=d=>l.buttonStyleExamples=d)},null,8,["modelValue"])]),_:1})]),_:1}),n(p,null,{default:e(()=>[o[41]||(o[41]=t("h2",{class:"neon-h3"},"Dropdown badge styles",-1)),n(u,{gap:"l"},{default:e(()=>[n(s,{gap:"l"},{default:e(()=>[n(a,{modelValue:l.badgeSquareOpen,"onUpdate:modelValue":o[15]||(o[15]=d=>l.badgeSquareOpen=d),"dropdown-style":"square-badge",label:"XD"},{default:e(()=>[n(p,null,{default:e(()=>[...o[39]||(o[39]=[t("p",null,"Dropdown contents",-1)])]),_:1})]),_:1},8,["modelValue"]),n(a,{modelValue:l.badgeCircularOpen,"onUpdate:modelValue":o[16]||(o[16]=d=>l.badgeCircularOpen=d),"dropdown-style":"circular-badge",label:"XD"},{default:e(()=>[n(p,null,{default:e(()=>[...o[40]||(o[40]=[t("p",null,"Dropdown contents",-1)])]),_:1})]),_:1},8,["modelValue"])]),_:1}),n(m,{modelValue:l.badgeStyleExamples,"onUpdate:modelValue":o[17]||(o[17]=d=>l.badgeStyleExamples=d)},null,8,["modelValue"])]),_:1})]),_:1}),n(p,null,{default:e(()=>[o[44]||(o[44]=t("h2",{class:"neon-h3"},"Dropdown positions",-1)),n(u,{gap:"l"},{default:e(()=>[n(s,{gap:"l"},{default:e(()=>[n(a,{modelValue:l.blOpen,"onUpdate:modelValue":o[18]||(o[18]=d=>l.blOpen=d),label:"Bottom left aligned"},{default:e(()=>[n(p,null,{default:e(()=>[...o[42]||(o[42]=[t("p",null,"Bacon ipsum dolor amet t-bone ribeye",-1)])]),_:1})]),_:1},8,["modelValue"]),n(a,{modelValue:l.trOpen,"onUpdate:modelValue":o[19]||(o[19]=d=>l.trOpen=d),label:"Top right aligned",placement:"top-right"},{default:e(()=>[n(p,null,{default:e(()=>[...o[43]||(o[43]=[t("p",null,"Bacon ipsum dolor amet t-bone ribeye",-1)])]),_:1})]),_:1},8,["modelValue"])]),_:1}),n(m,{modelValue:l.positionExamples,"onUpdate:modelValue":o[20]||(o[20]=d=>l.positionExamples=d)},null,8,["modelValue"])]),_:1})]),_:1}),n(p,null,{default:e(()=>[o[46]||(o[46]=t("h2",{class:"neon-h3"},"Dropdown open on hover",-1)),n(u,{gap:"l"},{default:e(()=>[n(s,{gap:"l"},{default:e(()=>[n(a,{modelValue:l.hoverOpen,"onUpdate:modelValue":o[21]||(o[21]=d=>l.hoverOpen=d),"open-on-hover":!0,"dropdown-style":"text",label:"Open on hover"},{default:e(()=>[n(p,null,{default:e(()=>[...o[45]||(o[45]=[t("p",null,"Bacon ipsum dolor amet t-bone ribeye",-1)])]),_:1})]),_:1},8,["modelValue"])]),_:1}),n(m,{modelValue:l.openOnHoverExample,"onUpdate:modelValue":o[22]||(o[22]=d=>l.openOnHoverExample=d)},null,8,["modelValue"])]),_:1})]),_:1})]),_:1})]),_:1},8,["headline","model"])):W("",!0)}var oo=H(K,[["render",Q]]);export{oo as default};
