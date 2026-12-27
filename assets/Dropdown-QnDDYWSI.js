import{Bn as n,Fn as a,Gt as s,In as H,Kt as u,Ln as K,Mn as R,Nt as t,On as Y,Pt as Z,Un as j,Ut as i,Vn as J,Wn as Q,Xn as p,Yn as l,Zn as o,ft as $,kn as h,ln as E,lt as r,pn as g,t as oo,tr as A,ut as m,zn as y}from"../index.js";import{n as eo,t as w}from"./Editor-Eocvtj6K.js";import{n as no,t as lo}from"./ComponentDocumentation-BvhmfJwF.js";var M,k,q,I,W,P,X,F,c=A((()=>{R(),oo(),no(),eo(),h(),M=`<neon-dropdown v-model="sOpen" label="Small" size="s">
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
</neon-dropdown>`,k=`<neon-dropdown v-model="solidButtonOpen"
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
</neon-dropdown>`,q=`<neon-dropdown v-model="badgeSquareOpen"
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
</neon-dropdown>`,I=`<neon-dropdown v-model="withIconOpen"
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
</neon-dropdown>`,W=`<neon-dropdown v-model="primaryOpen"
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
</neon-dropdown>`,P=`<neon-dropdown v-model="blOpen" label="Bottom left aligned">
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
</neon-dropdown>`,X=`<neon-dropdown v-model="hoverOpen"
               :open-on-hover="true"
               dropdown-style="text"
               label="Open on hover"
>
  <neon-card-body>
    <p>Bacon ipsum dolor amet t-bone ribeye</p>
  </neon-card-body>
</neon-dropdown>`,F=J({__name:"Dropdown",setup(po){const b=p(null),G=p("Display content in a popup over the page"),v=p(!1),V=p(!1),D=p(!1),O=p(!1),x=p(!1),N=p(!1),B=p(!1),L=p(!1),S=p(!1),U=p(!1),f=p(!1),_=p(!1),z=p(!1),C=p(!1),T=p(!1);return j(()=>b.value=Y.getComponentConfig("NeonDropdown")),(ro,e)=>b.value?(Q(),H(lo,{key:0,headline:G.value,model:b.value},{default:l(()=>[n(o(Z),null,{default:l(()=>[n(o(t),null,{default:l(()=>[n(o(s),{gap:o(u).Large},{default:l(()=>[...e[16]||(e[16]=[a("p",null," A general purpose dropdown component. This component consists of a button, to trigger the dropdown to open, and the dropdown content which is displayed above the page when the user clicks the button. ",-1),a("p",null," This can be useful for secondary (perhaps more complex) actions for which there is not enough space on the page or the action is asynchronous allowing the user to perform the action and continue what they were doing. Examples are providing links to copy and letting the user send feedback. ",-1),a("p",null,[a("strong",null,"NeonDropdown"),y(" is the basis for the "),a("strong",null,"NeonDropdownMenu"),y(" component and the "),a("strong",null,"NeonSelect"),y(" form component. ")],-1)])]),_:1},8,["gap"])]),_:1}),n(o(t),null,{default:l(()=>[e[20]||(e[20]=a("h2",{class:"neon-h3"},"Dropdown sizes",-1)),n(o(s),{gap:o(u).Large},{default:l(()=>[n(o(i),{gap:o(u).Large},{default:l(()=>[n(o(r),{modelValue:v.value,"onUpdate:modelValue":e[0]||(e[0]=d=>v.value=d),size:o(g).Small,label:"Small"},{default:l(()=>[n(o(t),null,{default:l(()=>[...e[17]||(e[17]=[a("p",null,"Dropdown contents",-1)])]),_:1})]),_:1},8,["modelValue","size"]),n(o(r),{modelValue:V.value,"onUpdate:modelValue":e[1]||(e[1]=d=>V.value=d),size:o(g).Medium,label:"Medium"},{default:l(()=>[n(o(t),null,{default:l(()=>[...e[18]||(e[18]=[a("p",null,"Dropdown contents",-1)])]),_:1})]),_:1},8,["modelValue","size"]),n(o(r),{modelValue:D.value,"onUpdate:modelValue":e[2]||(e[2]=d=>D.value=d),size:o(g).Large,label:"Large"},{default:l(()=>[n(o(t),null,{default:l(()=>[...e[19]||(e[19]=[a("p",null,"Dropdown contents",-1)])]),_:1})]),_:1},8,["modelValue","size"])]),_:1},8,["gap"]),n(w,{"model-value":M})]),_:1},8,["gap"])]),_:1}),n(o(t),null,{default:l(()=>[e[23]||(e[23]=a("h2",{class:"neon-h3"},"Dropdown colors",-1)),n(o(s),{gap:o(u).Large},{default:l(()=>[n(o(i),{gap:o(u).Large},{default:l(()=>[n(o(r),{modelValue:S.value,"onUpdate:modelValue":e[3]||(e[3]=d=>S.value=d),color:o(E).Primary,label:"Primary"},{default:l(()=>[n(o(t),null,{default:l(()=>[...e[21]||(e[21]=[a("p",null,"Dropdown contents",-1)])]),_:1})]),_:1},8,["modelValue","color"]),n(o(r),{modelValue:U.value,"onUpdate:modelValue":e[4]||(e[4]=d=>U.value=d),color:o(E).Warn,"dropdown-style":o(m).Text,label:"Warning"},{default:l(()=>[n(o(t),null,{default:l(()=>[...e[22]||(e[22]=[a("p",null,"Dropdown contents",-1)])]),_:1})]),_:1},8,["modelValue","color","dropdown-style"])]),_:1},8,["gap"]),n(w,{"model-value":W})]),_:1},8,["gap"])]),_:1}),n(o(t),null,{default:l(()=>[e[28]||(e[28]=a("h2",{class:"neon-h3"},"Dropdown with icons",-1)),n(o(s),{gap:o(u).Large},{default:l(()=>[n(o(i),{gap:o(u).Large},{default:l(()=>[n(o(r),{modelValue:O.value,"onUpdate:modelValue":e[5]||(e[5]=d=>O.value=d),icon:"plus",label:"With icon"},{default:l(()=>[n(o(t),null,{default:l(()=>[...e[24]||(e[24]=[a("p",null,"Dropdown contents",-1)])]),_:1})]),_:1},8,["modelValue"]),n(o(r),{modelValue:x.value,"onUpdate:modelValue":e[6]||(e[6]=d=>x.value=d),icon:"plus"},{default:l(()=>[n(o(t),null,{default:l(()=>[...e[25]||(e[25]=[a("p",null,"Dropdown contents",-1)])]),_:1})]),_:1},8,["modelValue"]),n(o(r),{modelValue:f.value,"onUpdate:modelValue":e[7]||(e[7]=d=>f.value=d),"dropdown-style":o(m).SquareBadge,icon:"user"},{default:l(()=>[n(o(t),null,{default:l(()=>[...e[26]||(e[26]=[a("p",null,"Dropdown contents",-1)])]),_:1})]),_:1},8,["modelValue","dropdown-style"]),n(o(r),{modelValue:N.value,"onUpdate:modelValue":e[8]||(e[8]=d=>N.value=d),indicator:!1,label:"No indicator"},{default:l(()=>[n(o(t),null,{default:l(()=>[...e[27]||(e[27]=[a("p",null,"Dropdown contents",-1)])]),_:1})]),_:1},8,["modelValue"])]),_:1},8,["gap"]),n(w,{"model-value":I})]),_:1},8,["gap"])]),_:1}),n(o(t),null,{default:l(()=>[e[31]||(e[31]=a("h2",{class:"neon-h3"},"Dropdown button styles",-1)),n(o(s),{gap:o(u).Large},{default:l(()=>[n(o(i),{gap:o(u).Large},{default:l(()=>[n(o(r),{modelValue:L.value,"onUpdate:modelValue":e[9]||(e[9]=d=>L.value=d),"dropdown-style":o(m).SolidButton,label:"Solid"},{default:l(()=>[n(o(t),null,{default:l(()=>[...e[29]||(e[29]=[a("p",null,"Dropdown contents",-1)])]),_:1})]),_:1},8,["modelValue","dropdown-style"]),n(o(r),{modelValue:B.value,"onUpdate:modelValue":e[10]||(e[10]=d=>B.value=d),"dropdown-style":o(m).Text,label:"Text"},{default:l(()=>[n(o(t),null,{default:l(()=>[...e[30]||(e[30]=[a("p",null,"Dropdown contents",-1)])]),_:1})]),_:1},8,["modelValue","dropdown-style"])]),_:1},8,["gap"]),n(w,{"model-value":k})]),_:1},8,["gap"])]),_:1}),n(o(t),null,{default:l(()=>[e[34]||(e[34]=a("h2",{class:"neon-h3"},"Dropdown badge styles",-1)),n(o(s),{gap:o(u).Large},{default:l(()=>[n(o(i),{gap:o(u).Large},{default:l(()=>[n(o(r),{modelValue:f.value,"onUpdate:modelValue":e[11]||(e[11]=d=>f.value=d),"dropdown-style":o(m).SquareBadge,label:"XD"},{default:l(()=>[n(o(t),null,{default:l(()=>[...e[32]||(e[32]=[a("p",null,"Dropdown contents",-1)])]),_:1})]),_:1},8,["modelValue","dropdown-style"]),n(o(r),{modelValue:_.value,"onUpdate:modelValue":e[12]||(e[12]=d=>_.value=d),"dropdown-style":o(m).CircularBadge,label:"XD"},{default:l(()=>[n(o(t),null,{default:l(()=>[...e[33]||(e[33]=[a("p",null,"Dropdown contents",-1)])]),_:1})]),_:1},8,["modelValue","dropdown-style"])]),_:1},8,["gap"]),n(w,{"model-value":q})]),_:1},8,["gap"])]),_:1}),n(o(t),null,{default:l(()=>[e[37]||(e[37]=a("h2",{class:"neon-h3"},"Dropdown positions",-1)),n(o(s),{gap:o(u).Large},{default:l(()=>[n(o(i),{gap:o(u).Large},{default:l(()=>[n(o(r),{modelValue:C.value,"onUpdate:modelValue":e[13]||(e[13]=d=>C.value=d),label:"Bottom left aligned"},{default:l(()=>[n(o(t),null,{default:l(()=>[...e[35]||(e[35]=[a("p",null,"Bacon ipsum dolor amet t-bone ribeye",-1)])]),_:1})]),_:1},8,["modelValue"]),n(o(r),{modelValue:z.value,"onUpdate:modelValue":e[14]||(e[14]=d=>z.value=d),placement:o($).TopRight,label:"Top right aligned"},{default:l(()=>[n(o(t),null,{default:l(()=>[...e[36]||(e[36]=[a("p",null,"Bacon ipsum dolor amet t-bone ribeye",-1)])]),_:1})]),_:1},8,["modelValue","placement"])]),_:1},8,["gap"]),n(w,{"model-value":P})]),_:1},8,["gap"])]),_:1}),n(o(t),null,{default:l(()=>[e[39]||(e[39]=a("h2",{class:"neon-h3"},"Dropdown open on hover",-1)),n(o(s),{gap:o(u).Large},{default:l(()=>[n(o(i),{gap:o(u).Large},{default:l(()=>[n(o(r),{modelValue:T.value,"onUpdate:modelValue":e[15]||(e[15]=d=>T.value=d),"dropdown-style":o(m).Text,"open-on-hover":!0,label:"Open on hover"},{default:l(()=>[n(o(t),null,{default:l(()=>[...e[38]||(e[38]=[a("p",null,"Bacon ipsum dolor amet t-bone ribeye",-1)])]),_:1})]),_:1},8,["modelValue","dropdown-style"])]),_:1},8,["gap"]),n(w,{"model-value":X})]),_:1},8,["gap"])]),_:1})]),_:1})]),_:1},8,["headline","model"])):K("",!0)}})})),ao,to=A((()=>{c(),c(),ao=F}));to();export{ao as default};
