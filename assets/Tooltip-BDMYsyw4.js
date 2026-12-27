import{Bn as p,Dn as j,Fn as o,Gt as i,In as C,Kt as u,Ln as B,Mn as H,Nt as m,On as S,Pt as P,Un as L,Vn as w,Wn as z,Xn as g,Yn as n,Zn as e,dt as r,in as M,kn as x,ln as V,o as a,s as d,t as D,tr as b,un as R,zn as l}from"../index.js";import{n as U,t as v}from"./Editor-Eocvtj6K.js";import{n as E,t as I}from"./ComponentDocumentation-BvhmfJwF.js";var f,k,y,T=b((()=>{H(),D(),x(),E(),U(),f=`<div>
  <p>Hover over
  <neon-tooltip>
    <template #target>
      <strong>me</strong>
    </template>
    <template #content>
      <span>Tooltip content</span>
    </template>
  </neon-tooltip> to see the tooltip style.</p>
  <p>Hover over
  <neon-tooltip tooltip-style="popover">
    <template #target>
      <strong>me</strong>
    </template>
    <template #content>
      <span class="neon-h6" role="heading" aria-level="6">Popover content</span>
      <p>Spicy jalapeno bacon ipsum dolor amet biltong porchetta cupim sausage pork loin. Ham porchetta brisket,
      kielbasa ham hock sirloin ground round strip steak jowl jerky short ribs pork loin frankfurter.</p>
    </template>
  </neon-tooltip> to see the popover style.</p>
  <br />
  <neon-tooltip tooltip-style="popover" outline-style="border">
    <template #target>
      <neon-button size="s" label="Hover me" />
    </template>
    <template #content>
      <span class="neon-h6" role="heading" aria-level="6">Popover content</span>
      <p>Spicy jalapeno bacon ipsum dolor amet biltong porchetta cupim sausage pork loin. Ham porchetta brisket,
      kielbasa ham hock sirloin ground round strip steak jowl jerky short ribs pork loin frankfurter.</p>
    </template>
  </neon-tooltip>
</div>`,k=`<div>
  <!-- top -->
  <p>Tooltip placement
  <neon-tooltip>
    <template #target>
      <strong>top</strong>
    </template>
    <template #content>
      <span>Tooltip content</span>
    </template>
  </neon-tooltip>.</p>
  <!-- left -->
  <p>Tooltip placement
  <neon-tooltip placement="left">
    <template #target>
      <strong>left</strong>
    </template>
    <template #content>
      <span>Tooltip content</span>
    </template>
  </neon-tooltip>.</p>
  <!-- bottom -->
  <p>Tooltip placement
  <neon-tooltip placement="bottom">
    <template #target>
      <strong>bottom</strong>
    </template>
    <template #content>
      <span>Tooltip content</span>
    </template>
  </neon-tooltip>.</p>
  <!-- right -->
  <p>Tooltip placement
  <neon-tooltip placement="right">
    <template #target>
      <strong>right</strong>
    </template>
    <template #content>
      <span>Tooltip content</span>
    </template>
  </neon-tooltip>.</p>
</div>`,y=w({__name:"Tooltip",setup(G){const s=g(null),N=g("Contextual information popups");return L(()=>s.value=S.getComponentConfig("NeonTooltip")),(K,t)=>s.value?(z(),C(I,{key:0,headline:N.value,model:s.value},{default:n(()=>[p(e(P),null,{default:n(()=>[p(e(m),null,{default:n(()=>[p(e(i),{gap:e(u).Large},{default:n(()=>[...t[0]||(t[0]=[o("p",null,[l(" Use "),o("strong",null,"NeonTooltip"),l(" to display tooltips or popovers. It is recommended that tooltip content should be kept to a single line. Use the popover style for larger content. ")],-1),o("p",null,[l("To use "),o("strong",null,"NeonTooltip"),l(" provide the "),o("em",null,"target"),l(" and "),o("em",null,"content"),l(" slots.")],-1)])]),_:1},8,["gap"])]),_:1}),p(e(m),null,{default:n(()=>[t[11]||(t[11]=o("h2",{class:"neon-h3"},"Tooltip styles",-1)),p(e(i),{gap:e(u).Large},{default:n(()=>[o("div",null,[o("p",null,[t[3]||(t[3]=l(" Hover over ",-1)),p(e(a),{placement:e(r).Top},{target:n(()=>[...t[1]||(t[1]=[o("strong",null,"me",-1)])]),content:n(()=>[...t[2]||(t[2]=[o("span",null,"Tooltip content",-1)])]),_:1},8,["placement"]),t[4]||(t[4]=l(" to see the tooltip style. ",-1))]),o("p",null,[t[7]||(t[7]=l(" Hover over ",-1)),p(e(a),{placement:e(r).Right,"tooltip-style":e(d).Popover},{target:n(()=>[...t[5]||(t[5]=[o("strong",null,"me",-1)])]),content:n(()=>[...t[6]||(t[6]=[o("span",{"aria-level":"6",class:"neon-h6",role:"heading"},"Popover content",-1),o("p",null," Spicy jalapeno bacon ipsum dolor amet biltong porchetta cupim sausage pork loin. Ham porchetta brisket, kielbasa ham hock sirloin ground round strip steak jowl jerky short ribs pork loin frankfurter. ",-1)])]),_:1},8,["placement","tooltip-style"]),t[8]||(t[8]=l(" to see the popover style. ",-1))]),t[10]||(t[10]=o("br",null,null,-1)),p(e(a),{"outline-style":e(j).Border,placement:e(r).Right,"tooltip-style":e(d).Popover},{target:n(()=>[p(e(M),{color:e(V).LowContrast,size:e(R).Small,label:"Hover me"},null,8,["color","size"])]),content:n(()=>[...t[9]||(t[9]=[o("span",{"aria-level":"6",class:"neon-h6",role:"heading"},"Popover content",-1),o("p",null," Spicy jalapeno bacon ipsum dolor amet biltong porchetta cupim sausage pork loin. Ham porchetta brisket, kielbasa ham hock sirloin ground round strip steak jowl jerky short ribs pork loin frankfurter. ",-1)])]),_:1},8,["outline-style","placement","tooltip-style"])]),p(v,{"model-value":f})]),_:1},8,["gap"])]),_:1}),p(e(m),null,{default:n(()=>[t[28]||(t[28]=o("h2",{class:"neon-h3"},"Tooltip placement",-1)),p(e(i),{gap:e(u).Large},{default:n(()=>[o("div",null,[o("p",null,[t[14]||(t[14]=l(" Tooltip placement ",-1)),p(e(a),null,{target:n(()=>[...t[12]||(t[12]=[o("strong",null,"top",-1)])]),content:n(()=>[...t[13]||(t[13]=[o("span",null,"Tooltip content",-1)])]),_:1}),t[15]||(t[15]=l(" . ",-1))]),o("p",null,[t[18]||(t[18]=l(" Tooltip placement ",-1)),p(e(a),{placement:e(r).Left},{target:n(()=>[...t[16]||(t[16]=[o("strong",null,"left",-1)])]),content:n(()=>[...t[17]||(t[17]=[o("span",null,"Tooltip content",-1)])]),_:1},8,["placement"]),t[19]||(t[19]=l(" . ",-1))]),o("p",null,[t[22]||(t[22]=l(" Tooltip placement ",-1)),p(e(a),{placement:e(r).Bottom},{target:n(()=>[...t[20]||(t[20]=[o("strong",null,"bottom",-1)])]),content:n(()=>[...t[21]||(t[21]=[o("span",null,"Tooltip content",-1)])]),_:1},8,["placement"]),t[23]||(t[23]=l(" . ",-1))]),o("p",null,[t[26]||(t[26]=l(" Tooltip placement ",-1)),p(e(a),{placement:e(r).Right},{target:n(()=>[...t[24]||(t[24]=[o("strong",null,"right",-1)])]),content:n(()=>[...t[25]||(t[25]=[o("span",null,"Tooltip content",-1)])]),_:1},8,["placement"]),t[27]||(t[27]=l(" . ",-1))])]),p(v,{"model-value":k})]),_:1},8,["gap"])]),_:1})]),_:1})]),_:1},8,["headline","model"])):B("",!0)}})})),O,F=b((()=>{T(),T(),O=y}));F();export{O as default};
