import{n as v,t as k}from"./NeonCardBody-wkjXwSMo.js";import{A as b,Ct as t,Jt as a,O as o,b as _,ht as y,lt as g,t as h,v as e,y as C,yn as s}from"./_plugin-vue_export-helper-Dl-1MJI-.js";import{t as N}from"./NeonCardHeader-7ALve56N.js";import{t as w}from"./ComponentDocumentation-D4S2I8FG.js";import{t as I}from"./Editor-Bq_VCZji.js";import{_ as j,f as B}from"../index.js";var F=b({name:"Inline",components:{NeonCard:v,NeonCardBody:k,NeonCardHeader:N,NeonInline:B,ComponentDocumentation:w,Editor:I},setup(){const l=s(null),n=s("Display evenly spaced horizontal content"),u=`<neon-inline>
  <div>Spicy jalapeno bacon ipsum dolor</div>
  <div>Flank turkey cupim chuck pastrami</div>
  <div>Kielbasa salami flank cow, beef sausage biltong</div>
</neon-inline>

<neon-inline gap="l">
  <div>Spicy jalapeno bacon ipsum dolor</div>
  <div>Flank turkey cupim chuck pastrami</div>
  <div>Kielbasa salami flank cow, beef sausage biltong</div>
</neon-inline>

<neon-inline breakpoint="desktop">
  <div>Spicy jalapeno bacon ipsum dolor</div>
  <div>Flank turkey cupim chuck pastrami</div>
  <div>Kielbasa salami flank cow, beef sausage biltong</div>
</neon-inline>`;return g(()=>l.value=j.getComponentConfig("NeonInline")),{menuModel:l,headline:n,template:u}}});function K(l,n,u,S,V,M){const i=t("neon-card-body"),p=t("neon-card-header"),d=t("neon-inline"),r=t("editor"),m=t("neon-card"),c=t("component-documentation");return l.menuModel?(y(),C(c,{key:0,headline:l.headline,model:l.menuModel},{default:a(()=>[o(m,null,{default:a(()=>[o(i,null,{default:a(()=>[...n[1]||(n[1]=[e("p",null," A horizontal layout component. NeonInline provides a way of laying out it's contents with standard gaps at each breakpoint. A breakpoint can be provided at which point the layout switches to vertical. ",-1)])]),_:1}),o(p,null,{default:a(()=>[...n[2]||(n[2]=[e("h2",{class:"neon-h3"},"Inline examples",-1)])]),_:1}),o(i,null,{default:a(()=>[n[4]||(n[4]=e("h3",{class:"neon-h4"},"Default example (with default gap of 0)",-1)),o(d,null,{default:a(()=>[...n[3]||(n[3]=[e("div",null,"Spicy jalapeno bacon ipsum dolor",-1),e("div",null,"Flank turkey cupim chuck pastrami",-1),e("div",null,"Kielbasa salami flank cow, beef sausage biltong",-1)])]),_:1})]),_:1}),o(i,null,{default:a(()=>[n[6]||(n[6]=e("h3",{class:"neon-h4"},"With a large gap",-1)),o(d,{gap:"l"},{default:a(()=>[...n[5]||(n[5]=[e("div",null,"Spicy jalapeno bacon ipsum dolor",-1),e("div",null,"Flank turkey cupim chuck pastrami",-1),e("div",null,"Kielbasa salami flank cow, beef sausage biltong",-1)])]),_:1})]),_:1}),o(i,null,{default:a(()=>[n[8]||(n[8]=e("h3",{class:"neon-h4"},"Breakpoint + gap example",-1)),o(d,{breakpoint:"desktop",gap:"s"},{default:a(()=>[...n[7]||(n[7]=[e("div",null,"Spicy jalapeno bacon ipsum dolor",-1),e("div",null,"Flank turkey cupim chuck pastrami",-1),e("div",null,"Kielbasa salami flank cow, beef sausage biltong",-1)])]),_:1})]),_:1}),o(i,null,{default:a(()=>[o(r,{modelValue:l.template,"onUpdate:modelValue":n[0]||(n[0]=f=>l.template=f)},null,8,["modelValue"])]),_:1})]),_:1})]),_:1},8,["headline","model"])):_("",!0)}var H=h(F,[["render",K]]);export{H as default};
