import{d as T,n as V,t as $}from"./NeonCardBody-wkjXwSMo.js";import{A as N,Ct as i,D as h,Jt as t,O as o,_ as k,b as v,ht as I,lt as S,sr as E,t as w,ur as y,v as l,x as P,y as L,yn as _}from"./_plugin-vue_export-helper-Dl-1MJI-.js";import{t as R}from"./NeonStack-DDf5iFl_.js";import{t as B}from"./NeonCardHeader-7ALve56N.js";import{o as M}from"./CssVariablesService--28db80R.js";import{t as U}from"./ComponentDocumentation-D4S2I8FG.js";import{t as O}from"./Editor-Bq_VCZji.js";import{_ as D,f as z}from"../index.js";var b=(function(e){return e.COVER="cover",e.CONTAIN="contain",e.NONE="none",e})({}),q=N({name:"NeonImageLoader",components:{NeonIcon:T,NeonSkeletonLoader:M},props:{src:{type:String,required:!0},alt:{type:String,default:""},objectFit:{type:String,default:b.NONE},width:{type:Number,default:1},height:{type:Number,default:1},delay:{type:Number,default:0}},emits:["load","error"],setup:(e,{emit:a})=>{const m=_(!1),g=_(!1),u=async()=>{setTimeout(()=>{m.value=!0,a("load")},e.delay)},c=async()=>{setTimeout(()=>{g.value=!0,a("error")},e.delay)};return{loaded:m,error:g,aspectRatio:k(()=>e.width/e.height),imageLoaded:u,loadingError:c,NeonImageObjectFit:b}}}),A=["alt","src"];function H(e,a,m,g,u,c){const s=i("neon-icon"),n=i("neon-skeleton-loader");return I(),P("div",{class:E([[{"neon-image-loader--loaded":e.loaded,"neon-image-loader--error":e.error,"neon-image-loader--loading":!e.loaded&&!e.error},`neon-image-loader--${e.objectFit}`],"neon-image-loader"]),style:y(!e.loaded&&!e.error?{aspectRatio:e.aspectRatio}:{})},[l("img",{alt:e.alt,src:e.src,onError:a[0]||(a[0]=r=>e.loadingError()),onLoad:a[1]||(a[1]=r=>e.imageLoaded())},null,40,A),e.error?(I(),L(s,{key:0,alt:e.alt,disabled:!0,style:y({aspectRatio:e.aspectRatio}),name:"exclamation-circle"},null,8,["alt","style"])):v("",!0),o(n,{style:y({aspectRatio:e.aspectRatio})},null,8,["style"])],6)}var J=w(q,[["render",H]]),F=N({name:"ImageDevice",components:{NeonInline:z,NeonCard:V,NeonCardBody:$,NeonCardHeader:B,NeonImageLoader:J,NeonStack:R,ComponentDocumentation:U,Editor:O},setup(){const e=_(null),a=_("Manage async image loading"),m=`<neon-image-loader
  :src="portraitImage"
  alt="Portrait image with aspect ratio"
  :width="523"
  :height="800"
  class="image-loader__image"
/>
<neon-image-loader
  :src="portraitImage"
  alt="Portrait image without aspect ratio"
  class="image-loader__image"
/>`,g=`<neon-image-loader
  :src="landscapeImage"
  alt="Landscape image with aspect ratio"
  :width="750"
  :height="502"
  class="image-loader__image"
/>
<neon-image-loader
  :src="landscapeImage"
  alt="Landscape image without aspect ratio"
  class="image-loader__image"
/>`,u=`<neon-image-loader
  :src="portraitImage"
  alt="Portrait image with objet fit contain"
  object-fit="contain"
  class="image-loader__image-fixed"
/>
<neon-image-loader
  :src="landscapeImage"
  alt="Landscape image with objet fit contain"
  object-fit="contain"
  class="image-loader__image-fixed"
/>`,c=`<neon-image-loader
  :src="portraitImage"
  alt="Portrait image with objet fit cover"
  object-fit="cover"
  class="image-loader__image-fixed"
/>
<neon-image-loader
  :src="landscapeImage"
  alt="Landscape image with objet fit cover"
  object-fit="cover"
  class="image-loader__image-fixed"
/>`;S(()=>e.value=D.getComponentConfig("NeonImageLoader"));const s="/neon/",n=`${s}images/image-carousel/pic-01.png`,r=`${s}images/image-carousel/pic-03.png`;return{menuModel:e,headline:a,portraitTemplate:m,landscapeTemplate:g,errorImage:`${s}images/image-carousel/pic-01.jpg`,containTemplate:u,coverTemplate:c,portraitImage:n,landscapeImage:r}}});function G(e,a,m,g,u,c){const s=i("neon-card-body"),n=i("neon-image-loader"),r=i("neon-inline"),f=i("editor"),p=i("neon-stack"),j=i("neon-card"),C=i("component-documentation");return e.menuModel?(I(),L(C,{key:0,headline:e.headline,model:e.menuModel,class:"image-loader"},{default:t(()=>[o(j,null,{default:t(()=>[o(s,null,{default:t(()=>[...a[4]||(a[4]=[l("p",null,[h(" NeonImageLoader is a component for rendering loading & error states for an image while asynchronously loading the image in the background. "),l("br"),h(" Usage: define "),l("em",null,"max-width"),h(" CSS property on the NeonImageLoader component to control the size of the rendered image in relation to the provided width & height used for calculating the aspect ratio. To use the object-fit property also define a CSS height property and therefore the width/height component properties are not required. ")],-1)])]),_:1}),o(s,null,{default:t(()=>[o(p,{gap:"l"},{default:t(()=>[a[14]||(a[14]=l("h2",{class:"neon-h3"},"Neon Image Loader examples",-1)),o(p,{gap:"s"},{default:t(()=>[a[5]||(a[5]=l("h3",{class:"neon-h3"},"Portrait",-1)),o(r,{class:"image-loader__images",gap:"l"},{default:t(()=>[o(n,{delay:3e3,height:800,src:e.portraitImage,width:523,alt:"Portrait image with aspect ratio",class:"image-loader__image"},null,8,["src"]),o(n,{delay:3e3,src:e.portraitImage,alt:"Portrait image without aspect ratio",class:"image-loader__image"},null,8,["src"])]),_:1}),a[6]||(a[6]=l("br",null,null,-1)),o(f,{modelValue:e.portraitTemplate,"onUpdate:modelValue":a[0]||(a[0]=d=>e.portraitTemplate=d)},null,8,["modelValue"])]),_:1}),o(p,{gap:"s"},{default:t(()=>[a[7]||(a[7]=l("h3",{class:"neon-h3"},"Landscape",-1)),o(r,{class:"image-loader__images",gap:"l"},{default:t(()=>[o(n,{delay:3e3,height:502,src:e.landscapeImage,width:750,alt:"Landscape image with aspect ratio",class:"image-loader__image"},null,8,["src"]),o(n,{delay:3e3,src:e.landscapeImage,alt:"Landscape image without aspect ratio",class:"image-loader__image"},null,8,["src"])]),_:1}),a[8]||(a[8]=l("br",null,null,-1)),o(f,{modelValue:e.landscapeTemplate,"onUpdate:modelValue":a[1]||(a[1]=d=>e.landscapeTemplate=d)},null,8,["modelValue"])]),_:1}),o(p,{gap:"s"},{default:t(()=>[a[9]||(a[9]=l("h3",{class:"neon-h3"},"Error state",-1)),o(r,{class:"image-loader__images",gap:"l"},{default:t(()=>[o(n,{delay:3e3,height:502,src:e.errorImage,width:750,alt:"Landscape image with aspect ratio",class:"image-loader__image"},null,8,["src"]),o(n,{delay:3e3,src:e.errorImage,alt:"Landscape image without aspect ratio",class:"image-loader__image"},null,8,["src"])]),_:1})]),_:1}),o(p,{gap:"s"},{default:t(()=>[a[10]||(a[10]=l("h3",{class:"neon-h3"},"Object fit contain",-1)),o(r,{class:"image-loader__images",gap:"l"},{default:t(()=>[o(n,{delay:3e3,src:e.portraitImage,alt:"Portrait image with objet fit contain",class:"image-loader__image-fixed","object-fit":"contain"},null,8,["src"]),o(n,{delay:3e3,src:e.landscapeImage,alt:"Landscape image with objet fit contain",class:"image-loader__image-fixed","object-fit":"contain"},null,8,["src"])]),_:1}),a[11]||(a[11]=l("br",null,null,-1)),o(f,{modelValue:e.containTemplate,"onUpdate:modelValue":a[2]||(a[2]=d=>e.containTemplate=d)},null,8,["modelValue"])]),_:1}),o(p,{gap:"s"},{default:t(()=>[a[12]||(a[12]=l("h3",{class:"neon-h3"},"Object fit cover",-1)),o(r,{class:"image-loader__images",gap:"l"},{default:t(()=>[o(n,{delay:3e3,src:e.portraitImage,alt:"Portrait image with objet fit cover",class:"image-loader__image-fixed","object-fit":"cover"},null,8,["src"]),o(n,{delay:3e3,src:e.landscapeImage,alt:"Landscape image with objet fit cover",class:"image-loader__image-fixed","object-fit":"cover"},null,8,["src"])]),_:1}),a[13]||(a[13]=l("br",null,null,-1)),o(f,{modelValue:e.coverTemplate,"onUpdate:modelValue":a[3]||(a[3]=d=>e.coverTemplate=d)},null,8,["modelValue"])]),_:1})]),_:1})]),_:1})]),_:1})]),_:1},8,["headline","model"])):v("",!0)}var ae=w(F,[["render",G]]);export{ae as default};
