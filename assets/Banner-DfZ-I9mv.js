import{n as D,o as E,t as M}from"./NeonCardBody-wkjXwSMo.js";import{A as w,Ct as i,D as t,Jt as a,O as n,_ as p,b as S,ht as T,lt as _,t as $,v as l,y as U,yn as B}from"./_plugin-vue_export-helper-Dl-1MJI-.js";import{t as x}from"./NeonVerticalPosition-B5tuOXxv.js";import{t as h}from"./NeonButton-DMhVmvZ1.js";import{t as I}from"./NeonStack-DDf5iFl_.js";import{t as A}from"./NeonCardHeader-7ALve56N.js";import{t as H}from"./ComponentDocumentation-D4S2I8FG.js";import{t as L}from"./Editor-Bq_VCZji.js";import{_ as P,f as R,u as c}from"../index.js";var W=w({name:"Banner",components:{NeonButton:h,NeonCard:D,NeonCardBody:M,NeonCardHeader:A,NeonLink:E,NeonStack:I,NeonInline:R,ComponentDocumentation:H,Editor:L},setup(){const o=B(null),e=B("Display sticky notifications at the top of the page"),k=()=>{c.info({key:"test-info",message:"<strong>Account verification pending.</strong> You haven’t started the onboarding or it’s in progress",action:{label:"Dismiss",callback:()=>{console.log("Dismiss clicked")}}})},v=()=>{c.success({message:"<strong>Success!</strong> This is an example of a success message.",action:{label:"Dismiss",callback:()=>{console.log("Dismiss clicked")}}})},N=()=>{c.warn({message:"<strong>Caution!</strong> This is an example of a warning message.",action:{label:"Dismiss",callback:()=>{console.log("Dismiss clicked")}}})},y=()=>{c.error({message:"<strong>Error!</strong> This is an example of an error message.",action:{label:"Dismiss",callback:()=>{console.log("Dismiss clicked")}}})},f=()=>{c.remove("test-info")},m=`<neon-button color="info" label="Info" @click="infoMessage()" />
<neon-button color="success" label="Success" @click="successMessage()" />
<neon-button color="warn" label="Warning" @click="warnMessage()" />
<neon-button color="error" label="Error" @click="errorMessage()" />`,b=p(()=>`NeonBannerService.info({
  message: '<strong>Information:</strong> This is an example of an info message.',
  action: {
    label: 'Dismiss',
    callback: () => {
      console.log('Dismiss clicked');
    },
  },
});`),d=p(()=>`NeonBannerService.success({
  message: '<strong>Success!</strong> This is an example of a success message.',
  action: {
    label: 'Dismiss',
    callback: () => {
      console.log('Dismiss clicked');
    },
  },
});`),r=p(()=>`NeonBannerService.warn({
  message: '<strong>Caution!</strong> This is an example of a warning message.',
  action: {
    label: 'Dismiss',
    callback: () => {
      console.log('Dismiss clicked');
    },
  },
});`),g=p(()=>`NeonBannerService.error({
  message: '<strong>Error!</strong> This is an example of an error message.',
  action: {
    label: 'Dismiss',
    callback: () => {
      console.log('Dismiss clicked');
    },
  },
});`),u=p(()=>"NeonBannerService.remove('test-key');");return _(()=>o.value=P.getComponentConfig("NeonBanner")),{menuModel:o,headline:e,infoExample:b,successExample:d,warnExample:r,errorExample:g,infoMessage:k,successMessage:v,warnMessage:N,errorMessage:y,removeMessage:f,removeExample:u,typesTemplate:m,NeonVerticalPosition:x}}});function F(o,e,k,v,N,y){const f=i("neon-card-header"),m=i("neon-button"),b=i("neon-inline"),d=i("neon-card-body"),r=i("editor"),g=i("neon-card"),u=i("neon-stack"),V=i("neon-link"),C=i("component-documentation");return o.menuModel?(T(),U(C,{key:0,headline:o.headline,model:o.menuModel},{default:a(()=>[n(g,null,{default:a(()=>[n(f,null,{default:a(()=>[...e[11]||(e[11]=[l("h2",{class:"neon-h3"},"Different types of banner message",-1)])]),_:1}),n(d,null,{default:a(()=>[n(b,{breakpoint:"mobile-large",gap:"l"},{default:a(()=>[n(m,{color:"info",label:"Info",onClick:e[0]||(e[0]=s=>o.infoMessage())}),n(m,{color:"success",label:"Success",onClick:e[1]||(e[1]=s=>o.successMessage())}),n(m,{color:"warn",label:"Warning",onClick:e[2]||(e[2]=s=>o.warnMessage())}),n(m,{color:"error",label:"Error",onClick:e[3]||(e[3]=s=>o.errorMessage())}),n(m,{color:"high-contrast",label:"Remove info",onClick:e[4]||(e[4]=s=>o.removeMessage())})]),_:1})]),_:1}),n(d,null,{default:a(()=>[n(r,{modelValue:o.typesTemplate,"onUpdate:modelValue":e[5]||(e[5]=s=>o.typesTemplate=s)},null,8,["modelValue"])]),_:1})]),_:1})]),description:a(()=>[n(g,null,{default:a(()=>[n(d,null,{default:a(()=>[n(u,{gap:"l"},{default:a(()=>[n(u,{gap:"s"},{default:a(()=>[e[12]||(e[12]=l("p",null,[t(" The "),l("strong",null,"NeonBanner"),t(" component can be used to display sticky notifications at the top of the page. The "),l("strong",null,"NeonBanner"),t(" component is included inside "),l("strong",null,"NeonPage"),t(" by default. To use outside of this include the "),l("strong",null,"NeonBanner"),t(" component at the top level of an application template. ")],-1)),n(r,{language:"html","model-value":"<neon-banner></neon-banner>"})]),_:1}),n(u,{gap:"s"},{default:a(()=>[...e[13]||(e[13]=[l("h2",{class:"neon-h3"},"Displaying banner messages",-1),l("p",null,[t("Use the following static methods on "),l("strong",null,"NeonBannerService"),t(" to display banner messages:")],-1)])]),_:1}),n(r,{modelValue:o.infoExample,"onUpdate:modelValue":e[6]||(e[6]=s=>o.infoExample=s),language:"typescript"},null,8,["modelValue"]),n(r,{modelValue:o.successExample,"onUpdate:modelValue":e[7]||(e[7]=s=>o.successExample=s),language:"typescript"},null,8,["modelValue"]),n(r,{modelValue:o.warnExample,"onUpdate:modelValue":e[8]||(e[8]=s=>o.warnExample=s),language:"typescript"},null,8,["modelValue"]),n(r,{modelValue:o.errorExample,"onUpdate:modelValue":e[9]||(e[9]=s=>o.errorExample=s),language:"typescript"},null,8,["modelValue"]),l("p",null,[e[15]||(e[15]=t(" For a full range of banner message options see ",-1)),n(V,{href:"/model/NeonBannerMessage"},{default:a(()=>[...e[14]||(e[14]=[t("NeonBannerMessage",-1)])]),_:1})]),e[17]||(e[17]=l("h2",{class:"neon-h3"},"Removing banners",-1)),n(u,{gap:"s"},{default:a(()=>[...e[16]||(e[16]=[l("p",null,[t(" Use the following static method on "),l("strong",null,"NeonBannerService"),t(" to remove a banner style messages: ")],-1)])]),_:1}),n(r,{modelValue:o.removeExample,"onUpdate:modelValue":e[10]||(e[10]=s=>o.removeExample=s),language:"typescript"},null,8,["modelValue"])]),_:1})]),_:1})]),_:1})]),_:1},8,["headline","model"])):S("",!0)}var X=$(W,[["render",F]]);export{X as default};
