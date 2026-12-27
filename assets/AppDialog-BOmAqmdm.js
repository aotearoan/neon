import{Bn as o,Fn as p,Gt as C,In as N,Kt as w,Ln as A,Mn as D,Nt as d,On as y,Pt as b,Un as B,Vn as M,Wn as k,Xn as i,Yn as t,Zn as n,at as q,in as h,kn as O,ln as c,t as x,tr as f}from"../index.js";import{n as V,t as j}from"./Editor-Eocvtj6K.js";import{n as I,t as L}from"./ComponentDocumentation-BvhmfJwF.js";var m,g,_=f((()=>{D(),x(),I(),V(),O(),m=`<neon-dialog
  :open="open"
  cancel-label="Reject"
  confirm-label="Accept"
  color="success"
  title="Incoming requests"
  question="Are you sure you want to accept incoming requests?"
  @cancel="toggleOpen(false)"
  @confirm="toggleOpen(false)">
</neon-dialog>`,g=M({__name:"AppDialog",setup(E){const a=i(null),v=i("Confirm user actions in a dialog window"),s=i(!1),l=u=>{s.value=u};return B(()=>a.value=y.getComponentConfig("NeonDialog")),(u,e)=>a.value?(k(),N(L,{key:0,headline:v.value,model:a.value},{default:t(()=>[o(n(b),null,{default:t(()=>[o(n(d),null,{default:t(()=>[...e[3]||(e[3]=[p("p",null," A dialog component for confirming simple actions. This will be rendered above the content of the main window and present just two options to the user, one to proceed with the action and the other to cancel it. ",-1)])]),_:1}),o(n(d),null,{default:t(()=>[e[4]||(e[4]=p("h2",{class:"neon-h3"},"Dialog example",-1)),o(n(C),{gap:n(w).Medium},{default:t(()=>[o(n(h),{color:n(c).LowContrast,label:"Open dialog",onClick:e[0]||(e[0]=r=>l(!0))},null,8,["color"]),o(n(q),{color:n(c).Success,open:s.value,"cancel-label":"Reject","confirm-label":"Accept",question:"Are you sure you want to accept incoming requests?",title:"Incoming requests",onCancel:e[1]||(e[1]=r=>l(!1)),onConfirm:e[2]||(e[2]=r=>l(!1))},null,8,["color","open"]),o(j,{"model-value":m})]),_:1},8,["gap"])]),_:1})]),_:1})]),_:1},8,["headline","model"])):A("",!0)}})})),S,$=f((()=>{_(),_(),S=g}));$();export{S as default};
