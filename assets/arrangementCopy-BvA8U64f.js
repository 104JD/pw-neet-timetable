const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./exportExcel-tKnoaHdf.js","./index-GQanmyRo.js","./index-Cbz2MQwn.css"])))=>i.map(i=>d[i]);
import{_ as T,s as x,v as W}from"./index-GQanmyRo.js";function b(r,e){const n=URL.createObjectURL(r),o=document.createElement("a");o.href=n,o.download=e,o.click(),URL.revokeObjectURL(n)}function $(r,e,n){const o=e.split(/\s+/),s=[];let a="";for(const c of o){const t=a?`${a} ${c}`:c;r.measureText(t).width<=n?a=t:(a&&s.push(a),a=c)}return a&&s.push(a),s.length?s:[""]}function y(r,e,n){const c=document.createElement("canvas"),t=c.getContext("2d");if(!t)throw new Error("Could not draw the arrangement copy.");t.font="700 16px Arial";const m=x.map(l=>{const d=n.filter(f=>f.slot===l),u=(d.length?d.map(f=>`${f.batch} · ${f.original} → ${f.substitute} · T${f.tier}${f.test?" test":""}`):["—"]).flatMap(f=>$(t,f,702));return Math.max(36,u.length*20+16)}),g=70+m.reduce((l,d)=>l+d,0)+16;c.width=900,c.height=g,t.fillStyle="#ffffff",t.fillRect(0,0,900,g),t.fillStyle="#1f1f1f",t.font="700 22px Arial",t.fillText(`Arrangement · ${e}`,16,36);let i=54;return t.font="700 14px Arial",t.fillStyle="#d0e0e3",t.fillRect(16,i,150,28),t.fillRect(166,i,718,28),t.strokeStyle="#000",t.strokeRect(16,i,150,28),t.strokeRect(166,i,718,28),t.fillStyle="#1f1f1f",t.fillText("Timings",24,i+19),t.fillText(e,174,i+19),i+=28,x.forEach((l,d)=>{const h=m[d];t.strokeRect(16,i,150,h),t.strokeRect(166,i,718,h),t.font="700 13px Arial",t.fillText(W(r,l),24,i+22);const u=n.filter(p=>p.slot===l),f=u.length?u.map(p=>`${p.batch} · ${p.original} → ${p.substitute} · T${p.tier}${p.test?" test":""}`):["—"];t.font="13px Arial";let w=i+20;for(const p of f)for(const j of $(t,p,702))t.fillText(j,174,w),w+=20;i+=h}),c}function R(r,e,n){return new Promise((o,s)=>{r.toBlob(a=>a?o(a):s(new Error("Could not create the arrangement file.")),e,n)})}function A(r,e,n){const o=new TextEncoder,s=[],a=[];let c=0;const t=l=>{const d=typeof l=="string"?o.encode(l):l;s.push(d),c+=d.length},m=()=>a.push(c);t(`%PDF-1.4
`),m(),t(`1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj
`),m(),t(`2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj
`),m(),t(`3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 ${e} ${n}] /Contents 4 0 R /Resources << /XObject << /Im0 5 0 R >> >> >> endobj
`);const g=`q ${e} 0 0 ${n} 0 0 cm /Im0 Do Q`;m(),t(`4 0 obj << /Length ${g.length} >> stream
${g}
endstream endobj
`),m(),t(`5 0 obj << /Type /XObject /Subtype /Image /Width ${e} /Height ${n} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${r.length} >> stream
`),t(r),t(`
endstream endobj
`);const i=c;return t(`xref
0 6
0000000000 65535 f 
${a.map(l=>`${String(l).padStart(10,"0")} 00000 n 
`).join("")}`),t(`trailer << /Size 6 /Root 1 0 R >>
startxref
${i}
%%EOF`),new Blob(s,{type:"application/pdf"})}async function S(r,e,n){const o=y(r,e,n),s=await R(o,"image/png");b(s,`PW-arrangement-${e.replace(/\s+/g,"-")}.png`)}async function v(r,e,n){const o=y(r,e,n),s=await R(o,"image/jpeg",.92),a=new Uint8Array(await s.arrayBuffer());b(A(a,o.width,o.height),`PW-arrangement-${e.replace(/\s+/g,"-")}.pdf`)}async function E(r,e,n){await(await T(()=>import("./exportExcel-tKnoaHdf.js"),__vite__mapDeps([0,1,2]),import.meta.url)).downloadArrangementExcel(e,r,n)}export{E as downloadArrangementExcel,S as downloadArrangementImage,v as downloadArrangementPdf,y as renderArrangementCanvas};
