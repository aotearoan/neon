import{n as v,t as w}from"./NeonCardBody-wkjXwSMo.js";import{A as V,Ct as t,Jt as n,O as o,b as _,ht as C,lt as P,t as z,v as s,y as N,yn as d}from"./_plugin-vue_export-helper-Dl-1MJI-.js";import{n as S}from"./NeonTabs-CL9WS41C.js";import{t as x}from"./NeonCardHeader-7ALve56N.js";import{t as A}from"./ComponentDocumentation-D4S2I8FG.js";import{t as T}from"./NeonToggleChip-CN3Z-aYj.js";import{t as B}from"./Editor-Bq_VCZji.js";import{_ as j,f as R}from"../index.js";var U=V({name:"Swiper",components:{NeonCard:v,NeonCardBody:w,NeonCardHeader:x,NeonInline:R,NeonSwiper:S,NeonToggleChip:T,ComponentDocumentation:A,Editor:B},setup(){const l=d(null),e=d("Handle horizontally overflowing content"),p=d(!1),m=d(!1),u=d(!1),f=d(!1),i=d(!1),c=`<neon-inline gap="s" breakpoint="">
  <span>Status:</span>
  <neon-swiper>
    <neon-inline gap="s" breakpoint="">
      <neon-toggle-chip v-model="filterAccepted"
                        color="primary"
                        label="Accepted"
                        size="s"
                        :show-check="false"
      />
      <neon-toggle-chip v-model="filterPending"
                        color="primary"
                        label="Pending"
                        size="s"
                        :show-check="false"
      />
      <neon-toggle-chip v-model="filterRejected"
                        color="primary"
                        label="Rejected"
                        size="s"
                        :show-check="false"
      />
      <neon-toggle-chip v-model="filterPaid"
                        color="primary"
                        label="Paid"
                        size="s"
                        :show-check="false"
      />
      <neon-toggle-chip v-model="filterCancelled"
                        color="primary"
                        label="Cancelled"
                        size="s"
                        :show-check="false"
      />
    </neon-inline>
  </neon-swiper>
</neon-inline>`,r=`<neon-swiper orientation="vertical">
  <p>I'm baby lo-fi small batch mlkshk before they sold out ennui single-origin coffee pitchfork asymmetrical.
    Vice fingerstache put a bird on it keytar. Brunch pour-over umami edison bulb next level seitan scenester.
    Lo-fi vaporware subway tile locavore austin gatekeep, sustainable vape mustache selvage iPhone yuccie master
    cleanse everyday carry hashtag. Affogato hexagon enamel pin organic readymade.</p>
  <p>Tilde chartreuse direct trade, hella brunch etsy deep v. Letterpress meh ugh readymade single-origin
    coffee. Etsy wolf air plant swag yes plz man braid praxis skateboard narwhal salvia hot chicken bicycle
    rights messenger bag four loko. Hammock pinterest hot chicken, kombucha disrupt cold-pressed mlkshk
    try-hard. Kitsch pug pork belly hella Brooklyn, hot chicken shaman squid craft beer slow-carb health goth.
    Pug taxidermy lumbersexual man bun mustache jianbing single-origin coffee fanny pack glossier lomo marxism
    mixtape.</p>
  <p>Tumblr flexitarian listicle organic. Tbh echo park scenester, biodiesel tumeric activated charcoal
    blackbird spyplane af iPhone tonx ascot typewriter. Scenester subway tile prism chillwave cupping cred
    pinterest vibecession salvia next level vegan hell of shabby chic. Tattooed tilde semiotics roof party.
    Small batch ethical intelligentsia kombucha microdosing iPhone pinterest grailed butcher.</p>
</neon-swiper>`;return P(()=>l.value=j.getComponentConfig("NeonSwiper")),{menuModel:l,headline:e,template:c,templateVertical:r,filterAccepted:p,filterPending:m,filterRejected:u,filterPaid:f,filterCancelled:i}}});function H(l,e,p,m,u,f){const i=t("neon-card-body"),c=t("neon-card-header"),r=t("neon-toggle-chip"),h=t("neon-inline"),g=t("neon-swiper"),b=t("editor"),y=t("neon-card"),k=t("component-documentation");return l.menuModel?(C(),N(k,{key:0,headline:l.headline,model:l.menuModel},{default:n(()=>[o(y,null,{default:n(()=>[o(i,null,{default:n(()=>[...e[7]||(e[7]=[s("p",null," Automatically handle horizontally overflowing content by placing it in a NeonSwiper component allowing for smooth horizontal scrolling with all input devices. Resize your screen to test it out. ",-1)])]),_:1}),o(c,null,{default:n(()=>[...e[8]||(e[8]=[s("h2",{class:"neon-h3"},"Horizontal example",-1)])]),_:1}),o(i,null,{default:n(()=>[o(h,{breakpoint:"",gap:"s"},{default:n(()=>[e[9]||(e[9]=s("span",null,"Status:",-1)),o(g,null,{default:n(()=>[o(h,{breakpoint:"",gap:"s"},{default:n(()=>[o(r,{modelValue:l.filterAccepted,"onUpdate:modelValue":e[0]||(e[0]=a=>l.filterAccepted=a),"show-check":!1,color:"primary",label:"Accepted",size:"s"},null,8,["modelValue"]),o(r,{modelValue:l.filterPending,"onUpdate:modelValue":e[1]||(e[1]=a=>l.filterPending=a),"show-check":!1,color:"primary",label:"Pending",size:"s"},null,8,["modelValue"]),o(r,{modelValue:l.filterRejected,"onUpdate:modelValue":e[2]||(e[2]=a=>l.filterRejected=a),"show-check":!1,color:"primary",label:"Rejected",size:"s"},null,8,["modelValue"]),o(r,{modelValue:l.filterPaid,"onUpdate:modelValue":e[3]||(e[3]=a=>l.filterPaid=a),"show-check":!1,color:"primary",label:"Paid",size:"s"},null,8,["modelValue"]),o(r,{modelValue:l.filterCancelled,"onUpdate:modelValue":e[4]||(e[4]=a=>l.filterCancelled=a),"show-check":!1,color:"primary",label:"Cancelled",size:"s"},null,8,["modelValue"])]),_:1})]),_:1})]),_:1})]),_:1}),o(i,null,{default:n(()=>[o(b,{modelValue:l.template,"onUpdate:modelValue":e[5]||(e[5]=a=>l.template=a)},null,8,["modelValue"])]),_:1}),o(c,null,{default:n(()=>[...e[10]||(e[10]=[s("h2",{class:"neon-h3"},"Vertical example",-1)])]),_:1}),o(i,null,{default:n(()=>[o(g,{class:"vertical-swiper-example",orientation:"vertical"},{default:n(()=>[...e[11]||(e[11]=[s("p",null," I'm baby lo-fi small batch mlkshk before they sold out ennui single-origin coffee pitchfork asymmetrical. Vice fingerstache put a bird on it keytar. Brunch pour-over umami edison bulb next level seitan scenester. Lo-fi vaporware subway tile locavore austin gatekeep, sustainable vape mustache selvage iPhone yuccie master cleanse everyday carry hashtag. Affogato hexagon enamel pin organic readymade. ",-1),s("p",null," Tilde chartreuse direct trade, hella brunch etsy deep v. Letterpress meh ugh readymade single-origin coffee. Etsy wolf air plant swag yes plz man braid praxis skateboard narwhal salvia hot chicken bicycle rights messenger bag four loko. Hammock pinterest hot chicken, kombucha disrupt cold-pressed mlkshk try-hard. Kitsch pug pork belly hella Brooklyn, hot chicken shaman squid craft beer slow-carb health goth. Pug taxidermy lumbersexual man bun mustache jianbing single-origin coffee fanny pack glossier lomo marxism mixtape. ",-1),s("p",null," Tumblr flexitarian listicle organic. Tbh echo park scenester, biodiesel tumeric activated charcoal blackbird spyplane af iPhone tonx ascot typewriter. Scenester subway tile prism chillwave cupping cred pinterest vibecession salvia next level vegan hell of shabby chic. Tattooed tilde semiotics roof party. Small batch ethical intelligentsia kombucha microdosing iPhone pinterest grailed butcher. ",-1)])]),_:1})]),_:1}),o(i,null,{default:n(()=>[o(b,{modelValue:l.templateVertical,"onUpdate:modelValue":e[6]||(e[6]=a=>l.templateVertical=a)},null,8,["modelValue"])]),_:1})]),_:1})]),_:1},8,["headline","model"])):_("",!0)}var J=z(U,[["render",H]]);export{J as default};
