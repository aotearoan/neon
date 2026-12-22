import{n as v,t as y}from"./NeonCardBody-wkjXwSMo.js";import{A as M,Ct as a,Jt as t,O as o,b as O,ht as B,lt as $,t as w,v as r,y as S,yn as s}from"./_plugin-vue_export-helper-Dl-1MJI-.js";import{t as V}from"./NeonButton-DMhVmvZ1.js";import{t as j}from"./NeonModal-CZwjtBXQ.js";import{t as A}from"./NeonStack-DDf5iFl_.js";import{t as D}from"./NeonCardFooter-BUkpC8C6.js";import{t as T}from"./NeonCardHeader-7ALve56N.js";import{t as z}from"./ComponentDocumentation-D4S2I8FG.js";import{t as E}from"./Editor-Bq_VCZji.js";import{_ as F,f as H}from"../index.js";var I=M({name:"Modal",components:{NeonButton:V,NeonModal:j,NeonCard:v,NeonCardBody:y,NeonCardFooter:D,NeonCardHeader:T,NeonStack:A,NeonInline:H,ComponentDocumentation:z,Editor:E},setup(){const n=s(null),e=s("Display modal content over the page"),d=s(!1),u=c=>{d.value=c},m=`<neon-button label="Open modal" @click="toggleOpen(true)"></neon-button>
  <neon-modal :open="open" @close="toggleOpen(false)">
    <neon-card size="m">
      <neon-card-header>
        <h3>Modal title</h3>
      </neon-card-header>
      <neon-card-body>
        <h6>Modal content goes here</h6>
        <p>
          Bacon ipsum dolor amet venison pig ball tip salami pork chop, drumstick tenderloin sirloin pork loin.
          Shoulder ham venison pork leberkas. Shankle pork loin pork belly turducken rump landjaeger pastrami
          tongue leberkas picanha t-bone alcatra fatback meatball. T-bone tenderloin landjaeger beef pork chop.
          Picanha ham hock t-bone, tenderloin flank frankfurter pig filet mignon bacon chuck.
        </p>
      </neon-card-body>
      <neon-card-footer>
        <neon-button label="Cancel" button-style="text" @click="toggleOpen(false)" />
        <neon-button label="Accept" color="primary" @click="toggleOpen(false)" />
      </neon-card-footer>
    </neon-card>
  </neon-modal>`;return $(()=>n.value=F.getComponentConfig("NeonModal")),{menuModel:n,headline:e,open:d,template:m,toggleOpen:u}}});function P(n,e,d,u,m,c){const p=a("neon-card-body"),i=a("neon-button"),b=a("neon-card-header"),k=a("neon-card-footer"),f=a("neon-card"),_=a("neon-modal"),g=a("neon-inline"),h=a("editor"),C=a("neon-stack"),N=a("component-documentation");return n.menuModel?(B(),S(N,{key:0,headline:n.headline,model:n.menuModel},{default:t(()=>[o(f,null,{default:t(()=>[o(p,null,{default:t(()=>[...e[5]||(e[5]=[r("p",null," A modal dialog component. This will be rendered above the content of the main window and can either be dismissed by the user or configured to require user interaction before dismissal. ",-1)])]),_:1}),o(p,null,{default:t(()=>[e[8]||(e[8]=r("h2",{class:"neon-h3"},"Modal example",-1)),o(C,{gap:"l"},{default:t(()=>[o(g,{gap:"l"},{default:t(()=>[o(i,{color:"low-contrast",label:"Open modal",onClick:e[0]||(e[0]=l=>n.toggleOpen(!0))}),o(_,{open:n.open,onClose:e[3]||(e[3]=l=>n.toggleOpen(!1))},{default:t(()=>[o(f,{size:"m"},{default:t(()=>[o(b,null,{default:t(()=>[...e[6]||(e[6]=[r("h3",null,"Modal title",-1)])]),_:1}),o(p,null,{default:t(()=>[...e[7]||(e[7]=[r("h6",null,"Modal content goes here",-1),r("p",null," Bacon ipsum dolor amet venison pig ball tip salami pork chop, drumstick tenderloin sirloin pork loin. Shoulder ham venison pork leberkas. Shankle pork loin pork belly turducken rump landjaeger pastrami tongue leberkas picanha t-bone alcatra fatback meatball. T-bone tenderloin landjaeger beef pork chop. Picanha ham hock t-bone, tenderloin flank frankfurter pig filet mignon bacon chuck. ",-1)])]),_:1}),o(k,null,{default:t(()=>[o(i,{"button-style":"text",color:"low-contrast",label:"Cancel",onClick:e[1]||(e[1]=l=>n.toggleOpen(!1))}),o(i,{color:"primary",label:"Accept",onClick:e[2]||(e[2]=l=>n.toggleOpen(!1))})]),_:1})]),_:1})]),_:1},8,["open"])]),_:1}),o(h,{modelValue:n.template,"onUpdate:modelValue":e[4]||(e[4]=l=>n.template=l)},null,8,["modelValue"])]),_:1})]),_:1})]),_:1})]),_:1},8,["headline","model"])):O("",!0)}var Y=w(I,[["render",P]]);export{Y as default};
