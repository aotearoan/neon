import{n as C,t as N}from"./NeonCardBody-wkjXwSMo.js";import{A as w,Ct as d,D as a,Jt as t,O as e,b as v,ht as k,lt as z,t as B,v as n,y as V,yn as g}from"./_plugin-vue_export-helper-Dl-1MJI-.js";import{t as H}from"./NeonButton-DMhVmvZ1.js";import{t as A}from"./NeonStack-DDf5iFl_.js";import{t as E}from"./NeonCardFooter-BUkpC8C6.js";import{t as T}from"./NeonCardHeader-7ALve56N.js";import{t as F}from"./ComponentDocumentation-D4S2I8FG.js";import{t as U}from"./Editor-Bq_VCZji.js";import{_ as M}from"../index.js";var j=w({name:"Card",components:{NeonCard:C,NeonCardBody:N,NeonCardHeader:T,NeonCardFooter:E,NeonButton:H,NeonStack:A,ComponentDocumentation:F,Editor:U},setup(){const l=g(null),o=g("A component for content layout within a page"),p="/neon/",m=`<neon-card>
  <neon-card-header>
    <h4>Card header</h4>
  </neon-card-header>
  <neon-card-body>
    <p>Card body</p>
  </neon-card-body>
  <neon-card-body>
    <p>Another card body. Cards can also have full width sections without an padding (this is useful for adding images, charts, etc). The following section is full width:</p>
  </neon-card-body>
  <neon-card-body :full-width="true">
    <img :src="baseUrl + 'images/taranaki.jpg'" />
  </neon-card-body>
  <neon-card-body>
    <p>Place card actions inside the <strong>NeonCardFooter</strong> below:</p>
  </neon-card-body>
  <neon-card-footer>
    <neon-button label="Cancel" />
    <neon-button label="Accept" color="primary" />
  </neon-card-footer>
</neon-card>`,f=`<neon-card orientation="horizontal">
  <neon-card-header>
    <h4>Header</h4>
  </neon-card-header>
  <neon-card-body>
    <p>Spicy jalapeno bacon ipsum dolor amet biltong porchetta cupim sausage pork loin. Ham porchetta brisket.</p>
  </neon-card-body>
  <neon-card-footer>
    <neon-button size="s" label="Cancel" />
    <neon-button size="s" label="Accept" color="primary" />
  </neon-card-footer>
</neon-card>`;return z(()=>l.value=M.getComponentConfig("NeonCard")),{menuModel:l,headline:o,horizontalExample:f,verticalExample:m,baseUrl:p}}}),S=["src"];function $(l,o,p,m,f,x){const i=d("neon-stack"),r=d("neon-card-body"),h=d("neon-card-header"),s=d("neon-button"),b=d("neon-card-footer"),u=d("neon-card"),y=d("editor"),_=d("component-documentation");return l.menuModel?(k(),V(_,{key:0,headline:l.headline,model:l.menuModel},{default:t(()=>[e(u,null,{default:t(()=>[e(r,null,{default:t(()=>[e(i,{gap:"l"},{default:t(()=>[...o[2]||(o[2]=[n("p",null,[n("strong",null,"NeonCard"),a(" is a key component for the layout of content within pages. Card consist of any number of "),n("strong",null,"NeonCardHeader"),a(", "),n("strong",null,"NeonCardBody"),a(" and "),n("strong",null,"NeonCardFooter"),a(" components. ")],-1),n("p",null,[a(" By default cards have a column layout, use the "),n("em",null,"orientation"),a(" property to define horizontal cards (row layout). Horizontal cards will revert to a column layout at a configurable responsive breakpoint. ")],-1),n("p",null,[a(" The "),n("strong",null,"NeonCardHeader"),a(" component is designed to be a container for titles as well as secondary actions related to the content displayed in the card. ")],-1),n("p",null,[a(" The "),n("strong",null,"NeonCardBody"),a(" component is used for displaying the main content of the card. By default, body sections have padding defined. Use the "),n("em",null,"full-width"),a(" attribute for displaying body content without any padding. This can be useful for display edge-to-edge images, etc.. in cards. ")],-1),n("p",null,[a(" The "),n("strong",null,"NeonCardFooter"),a(" is designed to be placed at the bottom of a card and contains the key actions related to the card content. ")],-1)])]),_:1})]),_:1}),e(r,null,{default:t(()=>[o[7]||(o[7]=n("h2",{class:"neon-h3"},"Vertical card",-1)),e(i,{gap:"l"},{default:t(()=>[e(u,null,{default:t(()=>[e(h,null,{default:t(()=>[...o[3]||(o[3]=[n("h4",null,"Card header",-1)])]),_:1}),e(r,null,{default:t(()=>[...o[4]||(o[4]=[n("p",null,"Card body",-1)])]),_:1}),e(r,null,{default:t(()=>[...o[5]||(o[5]=[n("p",null," Another card body. Cards can also have full width sections without an padding (this is useful for adding images, charts, etc). The following section is full width: ",-1)])]),_:1}),e(r,{"full-width":!0},{default:t(()=>[n("img",{src:l.baseUrl+"images/taranaki.jpg"},null,8,S)]),_:1}),e(r,null,{default:t(()=>[...o[6]||(o[6]=[n("p",null,[a("Place card actions inside the "),n("strong",null,"NeonCardFooter"),a(" below:")],-1)])]),_:1}),e(b,null,{default:t(()=>[e(s,{color:"low-contrast",label:"Cancel"}),e(s,{color:"primary",label:"Accept"})]),_:1})]),_:1}),e(y,{modelValue:l.verticalExample,"onUpdate:modelValue":o[0]||(o[0]=c=>l.verticalExample=c)},null,8,["modelValue"])]),_:1})]),_:1}),e(r,null,{default:t(()=>[o[10]||(o[10]=n("h2",{class:"neon-h3"},"Horizontal card",-1)),e(i,{gap:"l"},{default:t(()=>[e(u,{orientation:"horizontal"},{default:t(()=>[e(h,null,{default:t(()=>[...o[8]||(o[8]=[n("h4",null,"Header",-1)])]),_:1}),e(r,null,{default:t(()=>[...o[9]||(o[9]=[n("p",null," Spicy jalapeno bacon ipsum dolor amet biltong porchetta cupim sausage pork loin. Ham porchetta brisket. ",-1)])]),_:1}),e(b,null,{default:t(()=>[e(s,{color:"low-contrast",label:"Cancel",size:"s"}),e(s,{color:"primary",label:"Accept",size:"s"})]),_:1})]),_:1}),e(y,{modelValue:l.horizontalExample,"onUpdate:modelValue":o[1]||(o[1]=c=>l.horizontalExample=c)},null,8,["modelValue"])]),_:1})]),_:1})]),_:1})]),_:1},8,["headline","model"])):v("",!0)}var Q=B(j,[["render",$]]);export{Q as default};
