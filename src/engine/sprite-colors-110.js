// Conservative palette transfer. No change to geometry or source atlas.
export const luma=([r,g,b])=>.299*r+.587*g+.114*b;
const clamp=(n,min=0,max=255)=>Math.max(min,Math.min(max,n));
const smooth=(a,b,n)=>{const t=clamp((n-a)/(b-a),0,1);return t*t*(3-2*t)};
export const midtoneWeight=n=>smooth(32,88,n)*(1-smooth(164,228,n));
const strengths=Object.freeze({skin:.38,hair:.52,robe:.46,background:.40,iris:.85});
export function remapPixel(px,from,to,region){
 if(!Object.hasOwn(strengths,region)||from.every((n,i)=>n===to[i]))return px.slice();
 const lum=luma(px),weight=midtoneWeight(lum);
 if(weight===0||lum<55&&Math.max(...px)-Math.min(...px)<15)return px.slice();
 const strength=strengths[region]*weight;
 // Transfer palette differences, not a flat replacement. Keep most original
 // luminance and avoid clipping channels independently, which shifts highlights.
 const delta=to.map((n,i)=>n-from[i]),dl=luma(delta);
 const lightness=region==='skin'?.72:region==='hair'?.65:.35;
 const shifted=delta.map(n=>(n-dl*.0-dl*(1-lightness))*strength);
 let scale=1;
 shifted.forEach((n,i)=>{if(n>0)scale=Math.min(scale,(255-px[i])/n);else if(n<0)scale=Math.min(scale,-px[i]/n)});
 return px.map((n,i)=>Math.round(clamp(n+shifted[i]*scale)));
}
