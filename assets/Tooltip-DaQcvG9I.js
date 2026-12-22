import{n as T,t as y}from"./NeonCardBody-wkjXwSMo.js";import{A as N,Ct as a,D as n,Jt as e,O as l,b as C,ht as j,lt as H,t as V,v as o,y as B,yn as f}from"./_plugin-vue_export-helper-Dl-1MJI-.js";import{t as w}from"./NeonButton-DMhVmvZ1.js";import{t as S}from"./NeonStack-DDf5iFl_.js";import{t as M}from"./ComponentDocumentation-D4S2I8FG.js";import{t as P}from"./NeonTooltip-r8B2vV2E.js";import{t as U}from"./Editor-Bq_VCZji.js";import{_ as $}from"../index.js";var D=N({name:"Tooltip",components:{NeonTooltip:P,NeonButton:w,NeonCard:T,NeonCardBody:y,NeonStack:S,ComponentDocumentation:M,Editor:U},setup(){const p=f(null),t=f("Contextual information popups"),u=`<div>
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
</div>`,d=`<div>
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
</div>`;return H(()=>p.value=$.getComponentConfig("NeonTooltip")),{menuModel:p,headline:t,styleTemplate:u,placementTemplate:d}}});function z(p,t,u,d,E,c){const s=a("neon-stack"),i=a("neon-card-body"),r=a("neon-tooltip"),k=a("neon-button"),g=a("editor"),v=a("neon-card"),b=a("component-documentation");return p.menuModel?(j(),B(b,{key:0,headline:p.headline,model:p.menuModel},{default:e(()=>[l(v,null,{default:e(()=>[l(i,null,{default:e(()=>[l(s,{gap:"l"},{default:e(()=>[...t[2]||(t[2]=[o("p",null,[n(" Use "),o("strong",null,"NeonTooltip"),n(" to display tooltips or popovers. It is recommended that tooltip content should be kept to a single line. Use the popover style for larger content. ")],-1),o("p",null,[n("To use "),o("strong",null,"NeonTooltip"),n(" provide the "),o("em",null,"target"),n(" and "),o("em",null,"content"),n(" slots.")],-1)])]),_:1})]),_:1}),l(i,null,{default:e(()=>[t[13]||(t[13]=o("h2",{class:"neon-h3"},"Tooltip styles",-1)),l(s,{gap:"l"},{default:e(()=>[o("div",null,[o("p",null,[t[5]||(t[5]=n(" Hover over ",-1)),l(r,{placement:"top"},{target:e(()=>[...t[3]||(t[3]=[o("strong",null,"me",-1)])]),content:e(()=>[...t[4]||(t[4]=[o("span",null,"Tooltip content",-1)])]),_:1}),t[6]||(t[6]=n(" to see the tooltip style. ",-1))]),o("p",null,[t[9]||(t[9]=n(" Hover over ",-1)),l(r,{placement:"right","tooltip-style":"popover"},{target:e(()=>[...t[7]||(t[7]=[o("strong",null,"me",-1)])]),content:e(()=>[...t[8]||(t[8]=[o("span",{"aria-level":"6",class:"neon-h6",role:"heading"},"Popover content",-1),o("p",null," Spicy jalapeno bacon ipsum dolor amet biltong porchetta cupim sausage pork loin. Ham porchetta brisket, kielbasa ham hock sirloin ground round strip steak jowl jerky short ribs pork loin frankfurter. ",-1)])]),_:1}),t[10]||(t[10]=n(" to see the popover style. ",-1))]),t[12]||(t[12]=o("br",null,null,-1)),l(r,{"outline-style":"border",placement:"right","tooltip-style":"popover"},{target:e(()=>[l(k,{color:"low-contrast",label:"Hover me",size:"s"})]),content:e(()=>[...t[11]||(t[11]=[o("span",{"aria-level":"6",class:"neon-h6",role:"heading"},"Popover content",-1),o("p",null," Spicy jalapeno bacon ipsum dolor amet biltong porchetta cupim sausage pork loin. Ham porchetta brisket, kielbasa ham hock sirloin ground round strip steak jowl jerky short ribs pork loin frankfurter. ",-1)])]),_:1})]),l(g,{modelValue:p.styleTemplate,"onUpdate:modelValue":t[0]||(t[0]=m=>p.styleTemplate=m)},null,8,["modelValue"])]),_:1})]),_:1}),l(i,null,{default:e(()=>[t[30]||(t[30]=o("h2",{class:"neon-h3"},"Tooltip placement",-1)),l(s,{gap:"l"},{default:e(()=>[o("div",null,[o("p",null,[t[16]||(t[16]=n(" Tooltip placement ",-1)),l(r,null,{target:e(()=>[...t[14]||(t[14]=[o("strong",null,"top",-1)])]),content:e(()=>[...t[15]||(t[15]=[o("span",null,"Tooltip content",-1)])]),_:1}),t[17]||(t[17]=n(" . ",-1))]),o("p",null,[t[20]||(t[20]=n(" Tooltip placement ",-1)),l(r,{placement:"left"},{target:e(()=>[...t[18]||(t[18]=[o("strong",null,"left",-1)])]),content:e(()=>[...t[19]||(t[19]=[o("span",null,"Tooltip content",-1)])]),_:1}),t[21]||(t[21]=n(" . ",-1))]),o("p",null,[t[24]||(t[24]=n(" Tooltip placement ",-1)),l(r,{placement:"bottom"},{target:e(()=>[...t[22]||(t[22]=[o("strong",null,"bottom",-1)])]),content:e(()=>[...t[23]||(t[23]=[o("span",null,"Tooltip content",-1)])]),_:1}),t[25]||(t[25]=n(" . ",-1))]),o("p",null,[t[28]||(t[28]=n(" Tooltip placement ",-1)),l(r,{placement:"right"},{target:e(()=>[...t[26]||(t[26]=[o("strong",null,"right",-1)])]),content:e(()=>[...t[27]||(t[27]=[o("span",null,"Tooltip content",-1)])]),_:1}),t[29]||(t[29]=n(" . ",-1))])]),l(g,{modelValue:p.placementTemplate,"onUpdate:modelValue":t[1]||(t[1]=m=>p.placementTemplate=m)},null,8,["modelValue"])]),_:1})]),_:1})]),_:1})]),_:1},8,["headline","model"])):C("",!0)}var L=V(D,[["render",z]]);export{L as default};
