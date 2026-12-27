import{$n as m,Bn as l,Fn as i,Gt as a,In as ae,Kt as d,Ln as p,Mn as de,Nt as r,On as se,Pt as ie,Rn as y,Un as ue,Vn as ge,Vt as me,Wn as v,Xn as s,Yn as n,Zn as e,bt as u,fn as x,kn as pe,pn as C,t as re,tr as le,xt as c,zn as z}from"../index.js";import{n as ve,t as f}from"./Editor-Eocvtj6K.js";import{n as ye,t as fe}from"./ComponentDocumentation-BvhmfJwF.js";var E,$,A,F,q,G,H,K,P,X,Y,Z,j,J,Q,h,oe,ee=le((()=>{de(),re(),ye(),ve(),pe(),E={key:0},$={key:1,class:"neon-color-text-tertiary"},A={key:0},F={key:1,class:"neon-color-text-tertiary"},q={key:0},G={key:1,class:"neon-color-text-tertiary"},H={key:0},K={key:1,class:"neon-color-text-tertiary"},P=`<neon-toggle v-model="selected1" :model="model" name="toggle-1" size="s" />
<neon-toggle v-model="selected2" :model="model" name="toggle-2" size="m" />
<neon-toggle v-model="selected3" :model="model" name="toggle-3" size="l" />`,X=`<neon-toggle v-model="selected4" :model="model" name="toggle-4" />
<neon-toggle v-model="selected5" :model="model" color="info" name="toggle-5" />
<neon-toggle v-model="selected6" :model="model" color="success" name="toggle-6" />`,Y='<neon-toggle v-model="selected7" :model="iconModel" name="toggle-7" />',Z=`<neon-toggle v-model="selected8"
             :model="model"
             color="success"
             name="toggle-8"
             orientation="horizontal"
             toggle-style="radio-buttons" />
<neon-toggle v-model="selected9" :model="model" name="toggle-9" toggle-style="radio-buttons" />`,j=`<neon-toggle v-model="selected10"
             :model="modelWithDescriptions"
             name="toggle-10"
             toggle-style="radio-buttons"
>
  <template #option="{ option, index }">
    <neon-stack gap="s">
      <span v-if="option.label">{{ option.label }}</span>
      <span v-if="option.description" class="neon-color-text-tertiary">
        {{ option.description }}
      </span>
    </neon-stack>
  </template>
</neon-toggle>`,J=`<neon-toggle v-model="selected10"
             :model="modelWithDescriptions"
             name="toggle-10"
             toggle-style="radio-buttons"
>
  <template #option="{ option, index }">
    <neon-stack gap="s">
      <span v-if="option.label">{{ option.label }}</span>
      <span v-if="option.description" className="neon-color-text-tertiary">
        {{ option.description }}
      </span>
    </neon-stack>
  </template>
  <template #additionalContent="{ option, index }">
    <p>Option key = {{ option.key }}</p>
    <p>Index = {{ index }}</p>
  </template>
</neon-toggle>`,Q=`<neon-toggle v-model="selected11"
             :model="modelCard"
             name="toggle-11"
             toggle-style="card"
>
  <template #option="{ option, index }">
    <neon-stack gap="s">
      <span v-if="option.label">{{ option.label }}</span>
      <span v-if="option.description" class="neon-color-text-tertiary">
        {{ option.description }}
      </span>
    </neon-stack>
  </template>
</neon-toggle>`,h=`<neon-toggle v-model="selected12"
             :model="modelCard"
             name="toggle-12"
             toggle-style="table"
>
  <template #option="{ option, index }">
    <neon-inline gap="l">
      <span v-if="option.label">{{ option.label }}</span>
      <span v-if="option.description" class="neon-color-text-tertiary">
        {{ option.description }}
      </span>
    </neon-inline>
  </template>
</neon-toggle>`,oe=ge({__name:"Toggle",setup(ke){const V=s(null),te=s("For selecting one of several items"),g=s([{key:"key-1",label:"Label 1",icon:"chevron-left"},{key:"key-2",label:"Label 2",disabled:!0},{key:"key-3",label:"Label 3"},{key:"key-4",label:"Label 4",disabled:!0}]),N=s(g.value.map((_,o)=>({..._,description:`description ${o}`,disabled:!1}))),T=s(g.value.map((_,o)=>({..._,description:`description ${o}`,disabled:!1}))),ne=s([{key:"left",icon:"align-left"},{key:"centered",icon:"align-center"},{key:"right",icon:"align-right"}]),B=s("key-2"),L=s("key-2"),M=s("key-2"),U=s("key-2"),S=s("key-2"),R=s("key-2"),D=s("left"),I=s("key-2"),W=s("key-2"),k=s("key-2"),w=s("key-1"),O=s("key-1");return ue(()=>V.value=se.getComponentConfig("NeonToggle")),(_,o)=>V.value?(v(),ae(fe,{key:0,headline:te.value,model:V.value},{default:n(()=>[l(e(ie),null,{default:n(()=>[l(e(r),null,{default:n(()=>[...o[13]||(o[13]=[i("p",null,[z(" A toggle component for selecting one value from a range of options. This is equivalent to a radio button group. It can be styled as a "),i("em",null,"Toggle"),z(" or as "),i("em",null,"Radio"),z(" buttons. ")],-1)])]),_:1}),l(e(r),null,{default:n(()=>[o[14]||(o[14]=i("h2",{class:"neon-h3"},"Toggle sizes",-1)),l(e(a),{gap:e(d).Large},{default:n(()=>[l(e(a),{gap:e(d).Medium},{default:n(()=>[l(e(u),{modelValue:B.value,"onUpdate:modelValue":o[0]||(o[0]=t=>B.value=t),model:g.value,size:e(C).Small,name:"toggle-1"},null,8,["modelValue","model","size"]),l(e(u),{modelValue:L.value,"onUpdate:modelValue":o[1]||(o[1]=t=>L.value=t),model:g.value,size:e(C).Medium,name:"toggle-2"},null,8,["modelValue","model","size"]),l(e(u),{modelValue:M.value,"onUpdate:modelValue":o[2]||(o[2]=t=>M.value=t),model:g.value,size:e(C).Large,name:"toggle-3"},null,8,["modelValue","model","size"])]),_:1},8,["gap"]),l(f,{"model-value":P})]),_:1},8,["gap"])]),_:1}),l(e(r),null,{default:n(()=>[o[15]||(o[15]=i("h2",{class:"neon-h3"},"Toggle colors",-1)),l(e(a),{gap:e(d).Large},{default:n(()=>[l(e(a),{gap:e(d).Medium},{default:n(()=>[l(e(u),{modelValue:U.value,"onUpdate:modelValue":o[3]||(o[3]=t=>U.value=t),model:g.value,name:"toggle-4"},null,8,["modelValue","model"]),l(e(u),{modelValue:S.value,"onUpdate:modelValue":o[4]||(o[4]=t=>S.value=t),color:e(x).Info,model:g.value,name:"toggle-5"},null,8,["modelValue","color","model"]),l(e(u),{modelValue:R.value,"onUpdate:modelValue":o[5]||(o[5]=t=>R.value=t),color:e(x).Success,model:g.value,name:"toggle-6"},null,8,["modelValue","color","model"])]),_:1},8,["gap"]),l(f,{"model-value":X})]),_:1},8,["gap"])]),_:1}),l(e(r),null,{default:n(()=>[o[16]||(o[16]=i("h2",{class:"neon-h3"},"Toggle with icons",-1)),l(e(a),{gap:e(d).Large},{default:n(()=>[l(e(u),{modelValue:D.value,"onUpdate:modelValue":o[6]||(o[6]=t=>D.value=t),model:ne.value,name:"toggle-7"},null,8,["modelValue","model"]),l(f,{"model-value":Y})]),_:1},8,["gap"])]),_:1}),l(e(r),null,{default:n(()=>[o[17]||(o[17]=i("h2",{class:"neon-h3"},"Radio buttons",-1)),l(e(a),{gap:e(d).Large},{default:n(()=>[l(e(a),{gap:e(d).Medium},{default:n(()=>[l(e(u),{modelValue:I.value,"onUpdate:modelValue":o[7]||(o[7]=t=>I.value=t),color:e(x).Success,model:g.value,orientation:e(me).Horizontal,"toggle-style":e(c).RadioButtons,name:"toggle-8"},null,8,["modelValue","color","model","orientation","toggle-style"]),l(e(u),{modelValue:W.value,"onUpdate:modelValue":o[8]||(o[8]=t=>W.value=t),model:g.value,"toggle-style":e(c).RadioButtons,name:"toggle-9"},null,8,["modelValue","model","toggle-style"])]),_:1},8,["gap"]),l(f,{"model-value":Z})]),_:1},8,["gap"])]),_:1}),l(e(r),null,{default:n(()=>[o[18]||(o[18]=i("h2",{class:"neon-h3"},"Radio buttons overriding label with slot",-1)),l(e(a),{gap:e(d).Large},{default:n(()=>[l(e(a),{gap:e(d).Medium},{default:n(()=>[l(e(u),{modelValue:k.value,"onUpdate:modelValue":o[9]||(o[9]=t=>k.value=t),model:N.value,"toggle-style":e(c).RadioButtons,name:"toggle-10"},{option:n(({option:t,index:b})=>[l(e(a),{gap:e(d).Small},{default:n(()=>[t.label?(v(),y("span",E,m(t.label),1)):p("",!0),t.description?(v(),y("span",$,m(t.description),1)):p("",!0)]),_:2},1032,["gap"])]),_:1},8,["modelValue","model","toggle-style"])]),_:1},8,["gap"]),l(f,{"model-value":j})]),_:1},8,["gap"])]),_:1}),l(e(r),null,{default:n(()=>[o[19]||(o[19]=i("h2",{class:"neon-h3"},"Radio buttons with additional content slot",-1)),l(e(a),{gap:e(d).Large},{default:n(()=>[l(e(a),{gap:e(d).Medium},{default:n(()=>[l(e(u),{modelValue:k.value,"onUpdate:modelValue":o[10]||(o[10]=t=>k.value=t),model:N.value,"toggle-style":e(c).RadioButtons,name:"toggle-10"},{option:n(({option:t,index:b})=>[l(e(a),{gap:e(d).Small},{default:n(()=>[t.label?(v(),y("span",A,m(t.label),1)):p("",!0),t.description?(v(),y("span",F,m(t.description),1)):p("",!0)]),_:2},1032,["gap"])]),additionalContent:n(({option:t,index:b})=>[i("p",null,"Option key = "+m(t.key),1),i("p",null,"Index = "+m(b),1)]),_:1},8,["modelValue","model","toggle-style"])]),_:1},8,["gap"]),l(f,{"model-value":J})]),_:1},8,["gap"])]),_:1}),l(e(r),null,{default:n(()=>[o[20]||(o[20]=i("h2",{class:"neon-h3"},"Card style radio buttons",-1)),l(e(a),{gap:e(d).Large},{default:n(()=>[l(e(a),{gap:e(d).Medium},{default:n(()=>[l(e(u),{modelValue:w.value,"onUpdate:modelValue":o[11]||(o[11]=t=>w.value=t),model:T.value,"toggle-style":e(c).Card,name:"toggle-11"},{option:n(({option:t,index:b})=>[l(e(a),{gap:e(d).Small},{default:n(()=>[t.label?(v(),y("span",q,m(t.label),1)):p("",!0),t.description?(v(),y("span",G,m(t.description),1)):p("",!0)]),_:2},1032,["gap"])]),_:1},8,["modelValue","model","toggle-style"])]),_:1},8,["gap"]),l(f,{"model-value":Q})]),_:1},8,["gap"])]),_:1}),l(e(r),null,{default:n(()=>[o[21]||(o[21]=i("h2",{class:"neon-h3"},"Table style single select",-1)),l(e(a),{gap:e(d).Large},{default:n(()=>[l(e(a),null,{default:n(()=>[l(e(u),{modelValue:O.value,"onUpdate:modelValue":o[12]||(o[12]=t=>O.value=t),model:T.value,"toggle-style":e(c).Table,name:"toggle-12"},{option:n(({option:t,index:b})=>[l(e(a),{gap:e(d).Small},{default:n(()=>[t.label?(v(),y("span",H,m(t.label),1)):p("",!0),t.description?(v(),y("span",K,m(t.description),1)):p("",!0)]),_:2},1032,["gap"])]),_:1},8,["modelValue","model","toggle-style"])]),_:1}),l(f,{"model-value":h})]),_:1},8,["gap"])]),_:1})]),_:1})]),_:1},8,["headline","model"])):p("",!0)}})})),ce,be=le((()=>{ee(),ee(),ce=oe}));be();export{ce as default};
