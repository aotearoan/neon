import{Bn as n,Fn as o,Gt as s,In as B,Kt as c,Ln as H,Mn as A,Mt as f,Nt as r,On as L,Pt as p,Un as M,Vn as S,Vt as T,Wn as V,Xn as m,Yn as a,Zn as e,in as d,jt as g,kn as x,ln as i,t as F,tr as v,un as h,zn as l}from"../index.js";import{n as j,t as b}from"./Editor-Eocvtj6K.js";import{n as P,t as E}from"./ComponentDocumentation-BvhmfJwF.js";var y,_,C,w,N=v((()=>{A(),x(),P(),F(),j(),y=["src"],_=`<neon-card>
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
</neon-card>`,C=`<neon-card orientation="horizontal">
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
</neon-card>`,w=S({__name:"Card",setup(O){const u=m(null),k=m("A component for content layout within a page"),z="/neon/";return M(()=>u.value=L.getComponentConfig("NeonCard")),(G,t)=>u.value?(V(),B(E,{key:0,headline:k.value,model:u.value},{default:a(()=>[n(e(p),null,{default:a(()=>[n(e(r),null,{default:a(()=>[n(e(s),{gap:e(c).Large},{default:a(()=>[...t[0]||(t[0]=[o("p",null,[o("strong",null,"NeonCard"),l(" is a key component for the layout of content within pages. Card consist of any number of "),o("strong",null,"NeonCardHeader"),l(", "),o("strong",null,"NeonCardBody"),l(" and "),o("strong",null,"NeonCardFooter"),l(" components. ")],-1),o("p",null,[l(" By default cards have a column layout, use the "),o("em",null,"orientation"),l(" property to define horizontal cards (row layout). Horizontal cards will revert to a column layout at a configurable responsive breakpoint. ")],-1),o("p",null,[l(" The "),o("strong",null,"NeonCardHeader"),l(" component is designed to be a container for titles as well as secondary actions related to the content displayed in the card. ")],-1),o("p",null,[l(" The "),o("strong",null,"NeonCardBody"),l(" component is used for displaying the main content of the card. By default, body sections have padding defined. Use the "),o("em",null,"full-width"),l(" attribute for displaying body content without any padding. This can be useful for display edge-to-edge images, etc.. in cards. ")],-1),o("p",null,[l(" The "),o("strong",null,"NeonCardFooter"),l(" is designed to be placed at the bottom of a card and contains the key actions related to the card content. ")],-1)])]),_:1},8,["gap"])]),_:1}),n(e(r),null,{default:a(()=>[t[5]||(t[5]=o("h2",{class:"neon-h3"},"Vertical card",-1)),n(e(s),{gap:e(c).Large},{default:a(()=>[n(e(p),null,{default:a(()=>[n(e(g),null,{default:a(()=>[...t[1]||(t[1]=[o("h4",null,"Card header",-1)])]),_:1}),n(e(r),null,{default:a(()=>[...t[2]||(t[2]=[o("p",null,"Card body",-1)])]),_:1}),n(e(r),null,{default:a(()=>[...t[3]||(t[3]=[o("p",null," Another card body. Cards can also have full width sections without an padding (this is useful for adding images, charts, etc). The following section is full width: ",-1)])]),_:1}),n(e(r),{"full-width":!0},{default:a(()=>[o("img",{src:e(z)+"images/taranaki.jpg",alt:"Naki"},null,8,y)]),_:1}),n(e(r),null,{default:a(()=>[...t[4]||(t[4]=[o("p",null,[l("Place card actions inside the "),o("strong",null,"NeonCardFooter"),l(" below:")],-1)])]),_:1}),n(e(f),null,{default:a(()=>[n(e(d),{color:e(i).LowContrast,label:"Cancel"},null,8,["color"]),n(e(d),{color:e(i).Primary,label:"Accept"},null,8,["color"])]),_:1})]),_:1}),n(b,{"model-value":_})]),_:1},8,["gap"])]),_:1}),n(e(r),null,{default:a(()=>[t[8]||(t[8]=o("h2",{class:"neon-h3"},"Horizontal card",-1)),n(e(s),{gap:e(c).Large},{default:a(()=>[n(e(p),{orientation:e(T).Horizontal},{default:a(()=>[n(e(g),null,{default:a(()=>[...t[6]||(t[6]=[o("h4",null,"Header",-1)])]),_:1}),n(e(r),null,{default:a(()=>[...t[7]||(t[7]=[o("p",null," Spicy jalapeno bacon ipsum dolor amet biltong porchetta cupim sausage pork loin. Ham porchetta brisket. ",-1)])]),_:1}),n(e(f),null,{default:a(()=>[n(e(d),{color:e(i).LowContrast,size:e(h).Small,label:"Cancel"},null,8,["color","size"]),n(e(d),{color:e(i).Primary,size:e(h).Small,label:"Accept"},null,8,["color","size"])]),_:1})]),_:1},8,["orientation"]),n(b,{"model-value":C})]),_:1},8,["gap"])]),_:1})]),_:1})]),_:1},8,["headline","model"])):H("",!0)}})})),U,D=v((()=>{N(),N(),U=w}));D();export{U as default};
