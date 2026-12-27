import{Bn as s,Fn as a,Ft as L,Gt as d,Ht as r,In as V,Kt as i,Ln as $,Mn as U,Nt as f,On as W,Pn as u,Pt as b,Un as F,Ut as H,Vn as P,Wn as R,Xn as _,Yn as o,Zn as e,in as c,jt as z,kn as Y,ln as g,t as j,tr as v,vn as A,zn as l}from"../index.js";import{n as G,t}from"./Editor-Eocvtj6K.js";import{n as K,t as O}from"./ComponentDocumentation-BvhmfJwF.js";var k,B,N=v((()=>{U(),j(),K(),Y(),G(),k=`<neon-button color="info" label="Info" @click="infoMessage()" />
<neon-button color="success" label="Success" @click="successMessage()" />
<neon-button color="warn" label="Warning" @click="warnMessage()" />
<neon-button color="error" label="Error" @click="errorMessage()" />`,B=P({__name:"Banner",setup(J){const p=_(null),y=_("Display sticky notifications at the top of the page"),D=()=>{r.info({key:"test-info",message:"<strong>Account verification pending.</strong> You haven’t started the onboarding or it’s in progress",action:{label:"Dismiss",callback:()=>{console.log("Dismiss clicked")}}})},C=()=>{r.success({message:"<strong>Success!</strong> This is an example of a success message.",action:{label:"Dismiss",callback:()=>{console.log("Dismiss clicked")}}})},M=()=>{r.warn({message:"<strong>Caution!</strong> This is an example of a warning message.",action:{label:"Dismiss",callback:()=>{console.log("Dismiss clicked")}}})},S=()=>{r.error({message:"<strong>Error!</strong> This is an example of an error message.",action:{label:"Dismiss",callback:()=>{console.log("Dismiss clicked")}}})},x=()=>{r.remove("test-info")},h=u(()=>`NeonBannerService.info({
  message: '<strong>Information:</strong> This is an example of an info message.',
  action: {
    label: 'Dismiss',
    callback: () => {
      console.log('Dismiss clicked');
    },
  },
});`),E=u(()=>`NeonBannerService.success({
  message: '<strong>Success!</strong> This is an example of a success message.',
  action: {
    label: 'Dismiss',
    callback: () => {
      console.log('Dismiss clicked');
    },
  },
});`),T=u(()=>`NeonBannerService.warn({
  message: '<strong>Caution!</strong> This is an example of a warning message.',
  action: {
    label: 'Dismiss',
    callback: () => {
      console.log('Dismiss clicked');
    },
  },
});`),w=u(()=>`NeonBannerService.error({
  message: '<strong>Error!</strong> This is an example of an error message.',
  action: {
    label: 'Dismiss',
    callback: () => {
      console.log('Dismiss clicked');
    },
  },
});`),I=u(()=>"NeonBannerService.remove('test-key');");return F(()=>p.value=W.getComponentConfig("NeonBanner")),(Q,n)=>p.value?(R(),V(O,{key:0,headline:y.value,model:p.value},{default:o(()=>[s(e(b),null,{default:o(()=>[s(e(z),null,{default:o(()=>[...n[5]||(n[5]=[a("h2",{class:"neon-h3"},"Different types of banner message",-1)])]),_:1}),s(e(f),null,{default:o(()=>[s(e(H),{breakpoint:e(L).MobileLarge,gap:e(i).Large},{default:o(()=>[s(e(c),{color:e(g).Info,label:"Info",onClick:n[0]||(n[0]=m=>D())},null,8,["color"]),s(e(c),{color:e(g).Success,label:"Success",onClick:n[1]||(n[1]=m=>C())},null,8,["color"]),s(e(c),{color:e(g).Warn,label:"Warning",onClick:n[2]||(n[2]=m=>M())},null,8,["color"]),s(e(c),{color:e(g).Error,label:"Error",onClick:n[3]||(n[3]=m=>S())},null,8,["color"]),s(e(c),{color:e(g).HighContrast,label:"Remove info",onClick:n[4]||(n[4]=m=>x())},null,8,["color"])]),_:1},8,["breakpoint","gap"])]),_:1}),s(e(f),null,{default:o(()=>[s(t,{"model-value":k})]),_:1})]),_:1})]),description:o(()=>[s(e(b),null,{default:o(()=>[s(e(f),null,{default:o(()=>[s(e(d),{gap:e(i).Large},{default:o(()=>[s(e(d),{gap:e(i).Small},{default:o(()=>[n[6]||(n[6]=a("p",null,[l(" The "),a("strong",null,"NeonBanner"),l(" component can be used to display sticky notifications at the top of the page. The "),a("strong",null,"NeonBanner"),l(" component is included inside "),a("strong",null,"NeonPage"),l(" by default. To use outside of this include the "),a("strong",null,"NeonBanner"),l(" component at the top level of an application template. ")],-1)),s(t,{language:"html","model-value":"<neon-banner></neon-banner>"})]),_:1},8,["gap"]),s(e(d),{gap:e(i).Small},{default:o(()=>[...n[7]||(n[7]=[a("h2",{class:"neon-h3"},"Displaying banner messages",-1),a("p",null,[l("Use the following static methods on "),a("strong",null,"NeonBannerService"),l(" to display banner messages:")],-1)])]),_:1},8,["gap"]),s(t,{"model-value":h.value,language:"typescript"},null,8,["model-value"]),s(t,{"model-value":E.value,language:"typescript"},null,8,["model-value"]),s(t,{"model-value":T.value,language:"typescript"},null,8,["model-value"]),s(t,{"model-value":w.value,language:"typescript"},null,8,["model-value"]),a("p",null,[n[9]||(n[9]=l(" For a full range of banner message options see ",-1)),s(e(A),{href:"/model/NeonBannerMessage"},{default:o(()=>[...n[8]||(n[8]=[l("NeonBannerMessage",-1)])]),_:1})]),n[11]||(n[11]=a("h2",{class:"neon-h3"},"Removing banners",-1)),s(e(d),{gap:e(i).Small},{default:o(()=>[...n[10]||(n[10]=[a("p",null,[l(" Use the following static method on "),a("strong",null,"NeonBannerService"),l(" to remove a banner style messages: ")],-1)])]),_:1},8,["gap"]),s(t,{"model-value":I.value,language:"typescript"},null,8,["model-value"])]),_:1},8,["gap"])]),_:1})]),_:1})]),_:1},8,["headline","model"])):$("",!0)}})})),X=v((()=>{})),Z,q=v((()=>{N(),N(),X(),Z=B}));q();export{Z as default};
