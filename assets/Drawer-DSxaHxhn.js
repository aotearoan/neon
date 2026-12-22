import{n as y,t as C}from"./NeonCardBody-wkjXwSMo.js";import{A as D,Ct as s,Jt as t,O as o,b as _,ht as N,lt as L,t as T,v as i,y as B,yn as u}from"./_plugin-vue_export-helper-Dl-1MJI-.js";import{t as F}from"./NeonButton-DMhVmvZ1.js";import{t as $}from"./NeonStack-DDf5iFl_.js";import{t as M}from"./NeonForm-Ddv2a8H6.js";import{t as R}from"./ComponentDocumentation-D4S2I8FG.js";import{t as H}from"./Editor-Bq_VCZji.js";import{_ as S,f as I,l as V,p as E}from"../index.js";var j=D({name:"Drawer",components:{NeonButton:F,NeonDrawer:V,NeonCard:y,NeonCardBody:C,NeonForm:M,NeonStack:$,NeonInline:I,NeonInput:E,ComponentDocumentation:R,Editor:H},setup(){const n=u(null),e=u("Slide-out panel for content"),b=u(!1),g=r=>{b.value=r},v=u(!1),h=r=>{v.value=r},m=u(!1),a=r=>{m.value=r},p=u(!1),d=r=>{p.value=r},f=u(!1),c=r=>{f.value=r},k=`<h6>Drawer content goes here</h6>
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
</p>`,w=`<!-- Left (CloseIcon - true) -->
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
  </neon-form>`;return L(()=>n.value=S.getComponentConfig("NeonDrawer")),{menuModel:n,headline:e,openLeft:b,openRight:v,openTop:m,openBottom:p,openFormDrawer:f,contents:k,template:w,onOpenLeft:g,onOpenRight:h,onOpenTop:a,onOpenBottom:d,onOpenFormDrawer:c}}}),A=["innerHTML"],G=["innerHTML"],J=["innerHTML"],P=["innerHTML"];function U(n,e,b,g,v,h){const m=s("neon-card-body"),a=s("neon-button"),p=s("neon-drawer"),d=s("neon-input"),f=s("neon-stack"),c=s("neon-inline"),k=s("neon-form"),w=s("editor"),r=s("neon-card"),O=s("component-documentation");return n.menuModel?(N(),B(O,{key:0,headline:n.headline,model:n.menuModel},{default:t(()=>[o(r,null,{default:t(()=>[o(m,null,{default:t(()=>[...e[13]||(e[13]=[i("p",null," A drawer is a slide out panel for representing data which may be secondary or not fit on the main screen. Examples are a responsive navigation menu, more details of a selected item on the page. Drawers can be opened from top, bottom, left or right and an overlay covers the screen to focus more attention on the drawer contents. ",-1)])]),_:1}),o(m,null,{default:t(()=>[e[16]||(e[16]=i("h2",{class:"neon-h3"},"Drawer examples",-1)),o(f,{gap:"l"},{default:t(()=>[o(c,{gap:"m"},{default:t(()=>[o(a,{color:"low-contrast",label:"Open left",onClick:e[0]||(e[0]=l=>n.onOpenLeft(!0))}),o(p,{open:n.openLeft,"close-icon":"",position:"left",onClose:e[1]||(e[1]=l=>n.onOpenLeft(!1))},{default:t(()=>[i("div",{innerHTML:n.contents},null,8,A)]),_:1},8,["open"]),o(a,{color:"low-contrast",label:"Open right",onClick:e[2]||(e[2]=l=>n.onOpenRight(!0))}),o(p,{open:n.openRight,position:"right",onClose:e[3]||(e[3]=l=>n.onOpenRight(!1))},{default:t(()=>[i("div",{innerHTML:n.contents},null,8,G)]),_:1},8,["open"]),o(a,{color:"low-contrast",label:"Open top",onClick:e[4]||(e[4]=l=>n.onOpenTop(!0))}),o(p,{open:n.openTop,overlay:!1,position:"top",onClose:e[5]||(e[5]=l=>n.onOpenTop(!1))},{default:t(()=>[i("div",{innerHTML:n.contents},null,8,J)]),_:1},8,["open"]),o(a,{color:"low-contrast",label:"Open bottom",onClick:e[6]||(e[6]=l=>n.onOpenBottom(!0))}),o(p,{dismissible:!1,open:n.openBottom,position:"bottom"},{default:t(()=>[i("div",{innerHTML:n.contents},null,8,P),e[14]||(e[14]=i("br",null,null,-1)),o(a,{color:"low-contrast",label:"Close",style:{"align-self":"flex-end"},onClick:e[7]||(e[7]=l=>n.onOpenBottom(!1))})]),_:1},8,["open"]),o(a,{color:"low-contrast",label:"Open drawer with form",onClick:e[8]||(e[8]=l=>n.onOpenFormDrawer(!0))}),o(p,{open:n.openFormDrawer,"close-icon":"",position:"right",onClose:e[11]||(e[11]=l=>n.onOpenFormDrawer(!1))},{default:t(()=>[o(k,{"button-position-type":"sticky","full-height":"",gap:"m",onSubmitted:e[10]||(e[10]=l=>n.onOpenFormDrawer(!1))},{content:t(()=>[o(f,{gap:"m"},{default:t(()=>[e[15]||(e[15]=i("h6",null,"Registration",-1)),o(d,{placeholder:"First name"}),o(d,{placeholder:"Last name"}),o(d,{placeholder:"Email"})]),_:1})]),actions:t(()=>[o(c,{gap:"m"},{default:t(()=>[o(a,{color:"low-contrast",label:"Cancel",onClick:e[9]||(e[9]=l=>n.onOpenFormDrawer(!1))}),o(a,{"button-type":"submit",label:"Save"})]),_:1})]),_:1})]),_:1},8,["open"])]),_:1}),o(w,{modelValue:n.template,"onUpdate:modelValue":e[12]||(e[12]=l=>n.template=l)},null,8,["modelValue"])]),_:1})]),_:1})]),_:1})]),_:1},8,["headline","model"])):_("",!0)}var x=T(j,[["render",U]]);export{x as default};
