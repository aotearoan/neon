import{n as f,t as i}from"./NeonCardBody-wkjXwSMo.js";import{A as c,Ct as o,Jt as n,O as l,ht as b,t as h,v as e,y as N,yn as r}from"./_plugin-vue_export-helper-Dl-1MJI-.js";import{t as y}from"./NeonStack-DDf5iFl_.js";import{t as C}from"./NeonCardHeader-7ALve56N.js";import{t as V}from"./ComponentDocumentation-D4S2I8FG.js";import{t as v}from"./Editor-Bq_VCZji.js";import{d as T}from"../index.js";var g=c({name:"AppTable",components:{NeonCard:f,NeonCardBody:i,NeonCardHeader:C,NeonNote:T,NeonStack:y,ComponentDocumentation:V,Editor:v},setup(){return{menuModel:r(null),headline:r("CSS HTML table styling"),template:`<table>
  <thead>
    <tr>
      <th>header 1</th>
      <th>header 2</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Value 1</td>
      <td>Value 2</td>
    </tr>
    <tr>
      <td>Value 3</td>
      <td>Value 4</td>
    </tr>
  </tbody>
</table>`}}});function k(a,t,B,H,M,S){const u=o("neon-note"),s=o("editor"),d=o("neon-stack"),p=o("neon-card-body"),m=o("neon-card");return b(),N(d,{gap:"l"},{default:n(()=>[t[4]||(t[4]=e("h1",{class:"neon-h3"},"Table",-1)),l(u,{color:"warn"},{default:n(()=>[...t[1]||(t[1]=[e("span",null," For simple semantic HTML tables, Neon provides default styling, however this has limited support for responsiveness so please use carefully. ",-1)])]),_:1}),l(m,null,{default:n(()=>[l(p,null,{default:n(()=>[t[3]||(t[3]=e("h2",{class:"neon-h3"},"HTML Table style example",-1)),l(d,{gap:"l"},{default:n(()=>[t[2]||(t[2]=e("table",null,[e("thead",null,[e("tr",null,[e("th",null,"header 1"),e("th",null,"header 2")])]),e("tbody",null,[e("tr",null,[e("td",null,"Value 1"),e("td",null,"Value 2")]),e("tr",null,[e("td",null,"Value 3"),e("td",null,"Value 4")])])],-1)),l(s,{modelValue:a.template,"onUpdate:modelValue":t[0]||(t[0]=_=>a.template=_)},null,8,["modelValue"])]),_:1})]),_:1})]),_:1})]),_:1})}var F=h(g,[["render",k]]);export{F as default};
