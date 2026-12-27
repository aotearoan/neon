import{Bn as o,Fn as r,Gt as D,In as S,Kt as u,Ln as x,Mn as E,Nt as N,On as H,Pt as I,U as P,Un as V,Ut as B,Vn as U,W as j,Wn as G,Xn as s,Yn as t,Zn as e,an as W,dt as d,in as i,it as m,kn as z,ln as p,t as A,tn as v,tr as F}from"../index.js";import{n as K,t as X}from"./Editor-Eocvtj6K.js";import{n as Y,t as Z}from"./ComponentDocumentation-BvhmfJwF.js";var f,T,$,M=F((()=>{E(),Y(),K(),z(),A(),f=`<h6>Drawer content goes here</h6>
<p>
  Bacon ipsum dolor amet venison pig ball tip salami pork chop, drumstick tenderloin sirloin pork loin.
  Shoulder ham venison pork leberkas. Shankle pork loin pork belly turducken rump landjaeger pastrami
  tongue leberkas picanha t-bone alcatra fatback meatball. T-bone tenderloin landjaeger beef pork chop.
  Picanha ham hock t-bone, tenderloin flank frankfurter pig filet mignon bacon chuck.
</p>
<p>
  Ribeye chicken t-bone burgdoggen kevin shank shankle. Turkey venison pastrami short loin shankle sausage
  prosciutto. Hamburger pancetta ribeye, ham ground round capicola shank beef. Flank shoulder strip steak
  rump venison short loin corned beef. Ground round turkey bresaola meatball pork loin, buffalo chuck pork
  ribeye kielbasa.
</p>`,T=`<!-- Left (CloseIcon - true) -->
<neon-button label="Open left" @click="onOpenLeft(true)"></neon-button>
<neon-drawer :open="openLeft" close-icon position="left" @close="onOpenLeft(false)">
  <div v-html="contents"></div>
</neon-drawer>

<!-- Right -->
<neon-button label="Open right" @click="onOpenRight(true)"></neon-button>
<neon-drawer :open="openRight" position="right" @close="onOpenRight(false)">
  <div v-html="contents"></div>
</neon-drawer>

<!-- Top (overlay = false) -->
<neon-button label="Open top" @click="onOpenTop(true)"></neon-button>
<neon-drawer :open="openTop" position="top" @close="onOpenTop(false)" :overlay="false">
  <div v-html="contents"></div>
</neon-drawer>

<!-- Bottom -->
<neon-button label="Open bottom" @click="onOpenBottom(true)"></neon-button>
<neon-drawer :dismissible="false" :open="openBottom" position="bottom">
  <div v-html="contents"></div>
  <br />
  <neon-button style="align-self: flex-end" label="Close" @click="onOpenBottom(false)" />
</neon-drawer>

<!-- Drawer with form - If you want to force the form to have the button on the bottom use "full-height" -->
<neon-button color="low-contrast" label="Open drawer with form" @click="onOpenFormDrawer(true)"></neon-button>
<neon-drawer :open="openFormDrawer" close-icon position="right" @close="onOpenFormDrawer(false)">
  <neon-form gap="m" button-position-type="sticky" full-height @submitted="onOpenFormDrawer(false)">
    <template #content>
      <neon-stack gap="m">
        <h6>Registration</h6>
        <neon-input placeholder="First name" />
        <neon-input placeholder="Last name" />
        <neon-input placeholder="Email" />
      </neon-stack>
    </template>
    <template #actions>
      <neon-inline gap="m">
        <neon-button color="low-contrast" label="Cancel" @click="onOpenFormDrawer(false)" />
        <neon-button button-type="submit" label="Save" />
      </neon-inline>
    </template>
  </neon-form>`,$=U({__name:"Drawer",setup(Q){const c=s(null),R=s("Slide-out panel for content"),g=s(!1),k=a=>{g.value=a},w=s(!1),h=a=>{w.value=a},C=s(!1),y=a=>{C.value=a},O=s(!1),_=a=>{O.value=a},L=s(!1),b=a=>{L.value=a};return V(()=>c.value=H.getComponentConfig("NeonDrawer")),(a,n)=>c.value?(G(),S(Z,{key:0,headline:R.value,model:c.value},{default:t(()=>[o(e(I),null,{default:t(()=>[o(e(N),null,{default:t(()=>[...n[12]||(n[12]=[r("p",null," A drawer is a slide out panel for representing data which may be secondary or not fit on the main screen. Examples are a responsive navigation menu, more details of a selected item on the page. Drawers can be opened from top, bottom, left or right and an overlay covers the screen to focus more attention on the drawer contents. ",-1)])]),_:1}),o(e(N),null,{default:t(()=>[n[15]||(n[15]=r("h2",{class:"neon-h3"},"Drawer examples",-1)),o(e(D),{gap:e(u).Large},{default:t(()=>[o(e(B),{gap:e(u).Medium},{default:t(()=>[o(e(i),{color:e(p).LowContrast,label:"Open left",onClick:n[0]||(n[0]=l=>k(!0))},null,8,["color"]),o(e(m),{open:g.value,position:e(d).Left,"close-icon":"",onClose:n[1]||(n[1]=l=>k(!1))},{default:t(()=>[r("div",{innerHTML:f})]),_:1},8,["open","position"]),o(e(i),{color:e(p).LowContrast,label:"Open right",onClick:n[2]||(n[2]=l=>h(!0))},null,8,["color"]),o(e(m),{open:w.value,position:e(d).Right,onClose:n[3]||(n[3]=l=>h(!1))},{default:t(()=>[r("div",{innerHTML:f})]),_:1},8,["open","position"]),o(e(i),{color:e(p).LowContrast,label:"Open top",onClick:n[4]||(n[4]=l=>y(!0))},null,8,["color"]),o(e(m),{open:C.value,overlay:!1,position:e(d).Top,onClose:n[5]||(n[5]=l=>y(!1))},{default:t(()=>[r("div",{innerHTML:f})]),_:1},8,["open","position"]),o(e(i),{color:e(p).LowContrast,label:"Open bottom",onClick:n[6]||(n[6]=l=>_(!0))},null,8,["color"]),o(e(m),{dismissible:!1,open:O.value,position:e(d).Bottom},{default:t(()=>[r("div",{innerHTML:f}),n[13]||(n[13]=r("br",null,null,-1)),o(e(i),{color:e(p).LowContrast,label:"Close",style:{"align-self":"flex-end"},onClick:n[7]||(n[7]=l=>_(!1))},null,8,["color"])]),_:1},8,["open","position"]),o(e(i),{color:e(p).LowContrast,label:"Open drawer with form",onClick:n[8]||(n[8]=l=>b(!0))},null,8,["color"]),o(e(m),{open:L.value,position:e(d).Right,"close-icon":"",onClose:n[11]||(n[11]=l=>b(!1))},{default:t(()=>[o(e(P),{"button-position-type":e(j).Sticky,gap:e(u).Medium,"full-height":"",onSubmitted:n[10]||(n[10]=l=>b(!1))},{content:t(()=>[o(e(D),{gap:e(u).Medium},{default:t(()=>[n[14]||(n[14]=r("h6",null,"Registration",-1)),o(e(v),{placeholder:"First name"}),o(e(v),{placeholder:"Last name"}),o(e(v),{placeholder:"Email"})]),_:1},8,["gap"])]),actions:t(()=>[o(e(B),{gap:e(u).Medium},{default:t(()=>[o(e(i),{color:e(p).LowContrast,label:"Cancel",onClick:n[9]||(n[9]=l=>b(!1))},null,8,["color"]),o(e(i),{"button-type":e(W).Submit,label:"Save"},null,8,["button-type"])]),_:1},8,["gap"])]),_:1},8,["button-position-type","gap"])]),_:1},8,["open","position"])]),_:1},8,["gap"]),o(X,{"model-value":T})]),_:1},8,["gap"])]),_:1})]),_:1})]),_:1},8,["headline","model"])):x("",!0)}})})),q,J=F((()=>{M(),M(),q=$}));J();export{q as default};
