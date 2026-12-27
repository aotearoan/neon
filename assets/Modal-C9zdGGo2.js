import{Bn as o,Fn as l,Gt as C,In as M,Kt as c,Ln as y,Mn as N,Mt as B,Nt as d,On as O,Pt as b,Un as S,Ut as w,Vn as x,Wn as L,Xn as u,Yn as a,Zn as e,cn as j,in as s,jt as z,kn as P,ln as p,ot as T,pn as V,t as $,tr as g}from"../index.js";import{n as A,t as D}from"./Editor-Eocvtj6K.js";import{n as E,t as F}from"./ComponentDocumentation-BvhmfJwF.js";var k,h,_=g((()=>{N(),$(),E(),P(),A(),k=`<neon-button label="Open modal" @click="toggleOpen(true)"></neon-button>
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
  </neon-modal>`,h=x({__name:"Modal",setup(q){const r=u(null),v=u("Display modal content over the page"),m=u(!1),t=f=>{m.value=f};return S(()=>r.value=O.getComponentConfig("NeonModal")),(f,n)=>r.value?(L(),M(F,{key:0,headline:v.value,model:r.value},{default:a(()=>[o(e(b),null,{default:a(()=>[o(e(d),null,{default:a(()=>[...n[4]||(n[4]=[l("p",null," A modal dialog component. This will be rendered above the content of the main window and can either be dismissed by the user or configured to require user interaction before dismissal. ",-1)])]),_:1}),o(e(d),null,{default:a(()=>[n[7]||(n[7]=l("h2",{class:"neon-h3"},"Modal example",-1)),o(e(C),{gap:e(c).Large},{default:a(()=>[o(e(w),{gap:e(c).Large},{default:a(()=>[o(e(s),{color:e(p).LowContrast,label:"Open modal",onClick:n[0]||(n[0]=i=>t(!0))},null,8,["color"]),o(e(T),{open:m.value,onClose:n[3]||(n[3]=i=>t(!1))},{default:a(()=>[o(e(b),{size:e(V).Medium},{default:a(()=>[o(e(z),null,{default:a(()=>[...n[5]||(n[5]=[l("h3",null,"Modal title",-1)])]),_:1}),o(e(d),null,{default:a(()=>[...n[6]||(n[6]=[l("h6",null,"Modal content goes here",-1),l("p",null," Bacon ipsum dolor amet venison pig ball tip salami pork chop, drumstick tenderloin sirloin pork loin. Shoulder ham venison pork leberkas. Shankle pork loin pork belly turducken rump landjaeger pastrami tongue leberkas picanha t-bone alcatra fatback meatball. T-bone tenderloin landjaeger beef pork chop. Picanha ham hock t-bone, tenderloin flank frankfurter pig filet mignon bacon chuck. ",-1)])]),_:1}),o(e(B),null,{default:a(()=>[o(e(s),{"button-style":e(j).Text,color:e(p).LowContrast,label:"Cancel",onClick:n[1]||(n[1]=i=>t(!1))},null,8,["button-style","color"]),o(e(s),{color:e(p).Primary,label:"Accept",onClick:n[2]||(n[2]=i=>t(!1))},null,8,["color"])]),_:1})]),_:1},8,["size"])]),_:1},8,["open"])]),_:1},8,["gap"]),o(D,{"model-value":k})]),_:1},8,["gap"])]),_:1})]),_:1})]),_:1},8,["headline","model"])):y("",!0)}})})),I,U=g((()=>{_(),_(),I=h}));U();export{I as default};
