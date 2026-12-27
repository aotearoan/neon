import{Bn as a,Fn as o,Gt as n,In as C,Kt as l,Ln as S,Mn as P,Nt as b,On as M,Pt as k,R as r,Un as T,Ut as s,Vn as B,Wn as V,Xn as v,Yn as i,Zn as e,kn as z,t as O,tr as f,z as m,zn as _}from"../index.js";import{n as U,t as c}from"./Editor-Eocvtj6K.js";import{n as E,t as $}from"./ComponentDocumentation-BvhmfJwF.js";var L,w,j,I,N,y=f((()=>{P(),O(),U(),z(),E(),L=`<neon-image-loader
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
/>`,w=`<neon-image-loader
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
/>`,j=`<neon-image-loader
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
/>`,I=`<neon-image-loader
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
/>`,N=B({__name:"ImageLoader",setup(G){const p=v(null),x=v("Manage async image loading");T(()=>p.value=M.getComponentConfig("NeonImageLoader"));const u="/neon/",g=`${u}images/image-carousel/pic-01.png`,d=`${u}images/image-carousel/pic-03.png`,h=`${u}images/image-carousel/pic-01.jpg`;return(K,t)=>p.value?(V(),C($,{key:0,headline:x.value,model:p.value,class:"image-loader"},{default:i(()=>[a(e(k),null,{default:i(()=>[a(e(b),null,{default:i(()=>[...t[0]||(t[0]=[o("p",null,[_(" NeonImageLoader is a component for rendering loading & error states for an image while asynchronously loading the image in the background. "),o("br"),_(" Usage: define "),o("em",null,"max-width"),_(" CSS property on the NeonImageLoader component to control the size of the rendered image in relation to the provided width & height used for calculating the aspect ratio. To use the object-fit property also define a CSS height property and therefore the width/height component properties are not required. ")],-1)])]),_:1}),a(e(b),null,{default:i(()=>[a(e(n),{gap:e(l).Large},{default:i(()=>[t[10]||(t[10]=o("h2",{class:"neon-h3"},"Neon Image Loader examples",-1)),a(e(n),{gap:e(l).Small},{default:i(()=>[t[1]||(t[1]=o("h3",{class:"neon-h3"},"Portrait",-1)),a(e(s),{gap:e(l).Large,class:"image-loader__images"},{default:i(()=>[a(e(r),{delay:3e3,height:800,src:g,width:523,alt:"Portrait image with aspect ratio",class:"image-loader__image"}),a(e(r),{delay:3e3,src:g,alt:"Portrait image without aspect ratio",class:"image-loader__image"})]),_:1},8,["gap"]),t[2]||(t[2]=o("br",null,null,-1)),a(c,{"model-value":L})]),_:1},8,["gap"]),a(e(n),{gap:e(l).Small},{default:i(()=>[t[3]||(t[3]=o("h3",{class:"neon-h3"},"Landscape",-1)),a(e(s),{gap:e(l).Large,class:"image-loader__images"},{default:i(()=>[a(e(r),{delay:3e3,height:502,src:d,width:750,alt:"Landscape image with aspect ratio",class:"image-loader__image"}),a(e(r),{delay:3e3,src:d,alt:"Landscape image without aspect ratio",class:"image-loader__image"})]),_:1},8,["gap"]),t[4]||(t[4]=o("br",null,null,-1)),a(c,{"model-value":w})]),_:1},8,["gap"]),a(e(n),{gap:e(l).Small},{default:i(()=>[t[5]||(t[5]=o("h3",{class:"neon-h3"},"Error state",-1)),a(e(s),{gap:e(l).Large,class:"image-loader__images"},{default:i(()=>[a(e(r),{delay:3e3,height:502,src:h,width:750,alt:"Landscape image with aspect ratio",class:"image-loader__image"}),a(e(r),{delay:3e3,src:h,alt:"Landscape image without aspect ratio",class:"image-loader__image"})]),_:1},8,["gap"])]),_:1},8,["gap"]),a(e(n),{gap:e(l).Small},{default:i(()=>[t[6]||(t[6]=o("h3",{class:"neon-h3"},"Object fit contain",-1)),a(e(s),{gap:e(l).Large,class:"image-loader__images"},{default:i(()=>[a(e(r),{delay:3e3,"object-fit":e(m).Contain,src:g,alt:"Portrait image with objet fit contain",class:"image-loader__image-fixed"},null,8,["object-fit"]),a(e(r),{delay:3e3,"object-fit":e(m).Contain,src:d,alt:"Landscape image with objet fit contain",class:"image-loader__image-fixed"},null,8,["object-fit"])]),_:1},8,["gap"]),t[7]||(t[7]=o("br",null,null,-1)),a(c,{"model-value":j})]),_:1},8,["gap"]),a(e(n),{gap:e(l).Small},{default:i(()=>[t[8]||(t[8]=o("h3",{class:"neon-h3"},"Object fit cover",-1)),a(e(s),{gap:e(l).Large,class:"image-loader__images"},{default:i(()=>[a(e(r),{delay:3e3,"object-fit":e(m).Cover,src:g,alt:"Portrait image with objet fit cover",class:"image-loader__image-fixed"},null,8,["object-fit"]),a(e(r),{delay:3e3,"object-fit":e(m).Cover,src:d,alt:"Landscape image with objet fit cover",class:"image-loader__image-fixed"},null,8,["object-fit"])]),_:1},8,["gap"]),t[9]||(t[9]=o("br",null,null,-1)),a(c,{"model-value":I})]),_:1},8,["gap"])]),_:1},8,["gap"])]),_:1})]),_:1})]),_:1},8,["headline","model"])):S("",!0)}})})),D=f((()=>{})),F,q=f((()=>{y(),y(),D(),F=N}));q();export{F as default};
