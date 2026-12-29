/* Paysage : relief réel du Mexique en WebGL2, éclairé par un soleil rasant.
   Altitudes : pvlib (NASA/NOAA). Couleurs : NASA Blue Marble et Natural Earth, domaine public. */
const BO=[-134,4,-70,42],KX=.915;
const VS=`#version 300 es
precision highp float;layout(location=0)in vec2 a;uniform sampler2D H;uniform mat4 M;uniform float ex;out vec2 u;out vec3 w;
void main(){u=a;float h=texture(H,a).r;w=vec3(${(BO[0]).toFixed(1)}+a.x*${(BO[2]-BO[0]).toFixed(1)},${(BO[3]).toFixed(1)}-a.y*${(BO[3]-BO[1]).toFixed(1)},h*ex);w.x=(w.x+102.)*${KX};w.y-=23.5;gl_Position=M*vec4(w,1.);}`;
const FS=`#version 300 es
precision highp float;in vec2 u;in vec3 w;uniform sampler2D H,C;uniform vec3 eye,sun;uniform vec4 foc;uniform float ex,lev;uniform int pas;out vec4 o;
const vec2 T=vec2(1./768.,1./456.);
float ha(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ha(i),ha(i+vec2(1,0)),f.x),mix(ha(i+vec2(0,1)),ha(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return no(p)*.5+no(p*2.03)*.25+no(p*4.1)*.125+no(p*8.3)*.0625;}
void main(){
 vec2 th=texture(H,u).rg;float h=th.r,mx=th.g;vec3 c=texture(C,u).rgb;
 float terre=smoothstep(.02,.1,c.r-c.b*.72+.04);
 vec2 e=T*.9;float dx=(texture(H,u+vec2(e.x,0)).r-texture(H,u-vec2(e.x,0)).r)*ex,dy=(texture(H,u-vec2(0,e.y)).r-texture(H,u+vec2(0,e.y)).r)*ex;
 vec2 q=w.xy*9.;float n0=fb(q),nx=fb(q+vec2(.12,0)),ny=fb(q+vec2(0,.12));float ru=(.25+h*1.5)*terre;
 vec3 N=normalize(vec3(-dx/(2.*e.x*64.*${KX})-(nx-n0)*ru*2.2,-dy/(2.*e.y*38.)-(ny-n0)*ru*2.2,1.));
 float om=1.;vec2 su=vec2(sun.x/(64.*${KX}),-sun.y/38.);float sl=length(sun.xy);
 for(int i=1;i<=pas;i++){float t=float(i)*float(i)*.011+.05;float r=(h*ex+t*sun.z/sl*1.)-texture(H,u+su/sl*t).r*ex;om=min(om,1.+r*14./t*.35);if(om<=0.)break;}
 om=smoothstep(0.,1.,clamp(om,0.,1.));
 vec3 V=normalize(eye-w);float d=distance(eye.xy,w.xy);
 float nl=max(dot(N,sun),0.)*om;
 vec3 sc=mix(vec3(1.,.42,.2),vec3(1.25,.80,.50),lev);
 float g=dot(c,vec3(.3,.55,.15));vec3 al=mix(vec3(g),c,.45)*mix(vec3(1.30,.84,.62),vec3(.98,.90,.70),smoothstep(.0,.10,c.g-c.r+.03));al=al*al*1.5+al*.18;
 vec3 L=al*(sc*nl*3.05*(.25+.75*lev)+vec3(.20,.17,.30)*(.55+.45*N.z)*(.4+.6*lev));
 L+=al*vec3(.9,.45,.25)*pow(1.-max(dot(N,V),0.),3.)*.35*lev;
 /* pays voisins en retrait */
 vec3 ho=vec3(dot(L,vec3(.33)))*vec3(.62,.50,.60);L=mix(ho*.55+vec3(.035,.022,.045),L,mx);
 /* mer */
 float gs=dot(c,vec3(.2,.5,.3));vec3 S=mix(vec3(.018,.020,.040),vec3(.135,.20,.22),smoothstep(.08,.46,gs))*(.35+.65*lev);vec3 rn=normalize(vec3((fb(w.xy*3.5)-.45)*.22,(fb(w.xy*3.5+7.)-.45)*.22,1.));
 vec3 R=reflect(-V,rn);float fr=pow(1.-max(dot(rn,V),0.),3.);
 S+=mix(vec3(.30,.16,.20),vec3(.95,.55,.40),lev)*fr*.62;S+=sc*pow(max(dot(R,sun),0.),26.)*.55*lev;
 vec3 K=mix(S,L,terre);
 if(foc.w>0.){float r=distance(w.xy,foc.xy);K+=vec3(1.,.72,.42)*exp(-r*r/foc.z)*foc.w*terre*.55*(.4+al);}
 /* brume : le lointain rejoint le ciel */
 vec3 br=mix(vec3(.20,.12,.17),vec3(.60,.345,.275),lev);
 float f=smoothstep(4.5,13.5,w.y+abs(w.x)*.10);f=max(f,smoothstep(24.,34.,abs(w.x)));K=mix(K,br,f*.96);
 K=K/(K+.62)*1.42;K=pow(max(K,0.),vec3(.88));K+=(ha(gl_FragCoord.xy)-.5)*.022;
 float al2=(1.-smoothstep(10.5,16.5,w.y+abs(w.x)*.10))*smoothstep(-19.4,-16.5,w.y);o=vec4(K*al2,al2);}`;
async function Relief(cv,uH,uC){
 const gl=cv.getContext('webgl2',{antialias:true,premultipliedAlpha:true,powerPreference:'high-performance'});if(!gl)throw Error('webgl2');
 const img=u=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src=u});
 const[iH,iC]=await Promise.all([img(uH),img(uC)]);
 const k=document.createElement('canvas');k.width=iH.width;k.height=iH.height;const x=k.getContext('2d',{willReadFrequently:true,colorSpace:'srgb'});x.drawImage(iH,0,0);const px=x.getImageData(0,0,k.width,k.height).data;
 const F=new Float32Array(k.width*k.height*2);for(let i=0;i<F.length/2;i++){F[i*2]=(px[i*4]*256+px[i*4+1])/65535;F[i*2+1]=px[i*4+2]/255}
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
 const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));gl.useProgram(p);
 const U={};for(const n of['H','C','M','ex','eye','sun','foc','lev','pas'])U[n]=gl.getUniformLocation(p,n);
 const tex=(n,f)=>{gl.activeTexture(gl.TEXTURE0+n);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());f();for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_MIN_FILTER,n?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);if(n)gl.generateMipmap(gl.TEXTURE_2D)};
 tex(0,()=>gl.texImage2D(gl.TEXTURE_2D,0,gl.RG16F,k.width,k.height,0,gl.RG,gl.FLOAT,F));tex(1,()=>gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,iC));gl.uniform1i(U.H,0);gl.uniform1i(U.C,1);
 const leger=innerWidth<820,nx=leger?340:560,ny=leger?206:340,va=new Float32Array((nx+1)*(ny+1)*2),id=new Uint32Array(nx*ny*6);let q=0;for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){va[q++]=i/nx;va[q++]=j/ny}q=0;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+nx+1;id.set([a,b,a+1,a+1,b,b+1],q);q+=6}
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,va,gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,id,gl.STATIC_DRAW);gl.enable(gl.DEPTH_TEST);
 const EX=1.75;let M,W=1,H=1;
 const alt=(X,Y)=>{const i=Math.round((X/KX-102-BO[0])/(BO[2]-BO[0])*k.width),j=Math.round((BO[3]-Y-23.5)/(BO[3]-BO[1])*k.height);return(F[(j*k.width+i)*2]||0)*EX};
 return{xy:(lon,lat)=>[(lon+102)*KX,lat-23.5],alt,
  /* cam : x,y visés ; d distance ; p inclinaison ; r rotation ; f champ */
  rendre(c,s,q=1){const dpr=Math.min(devicePixelRatio||1,innerWidth<820?1.8:1.5)*q;const w=cv.clientWidth,h=cv.clientHeight;if(!w)return;if(cv.width!==Math.round(w*dpr)||cv.height!==Math.round(h*dpr)){cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr)}W=w;H=h;
   const cp=Math.cos(c.p),sp=Math.sin(c.p),cr=Math.cos(c.r),sr=Math.sin(c.r);const f=[sr*cp,cr*cp,-sp],r=[cr,-sr,0],u=[r[1]*f[2]-r[2]*f[1],r[2]*f[0]-r[0]*f[2],r[0]*f[1]-r[1]*f[0]];const E=[c.x-f[0]*c.d,c.y-f[1]*c.d,-f[2]*c.d];
   const t=1/Math.tan(c.f/2),as=W/H,n=.5,fa=200,dt=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];const vw=[r,u,f].map(a=>[...a,-dt(a,E)]);const ox=c.ox||0,oy=c.oy||0;
   const row=[vw[0].map((v,i)=>v*t/as+vw[2][i]*ox),vw[1].map((v,i)=>v*t+vw[2][i]*oy),vw[2].map((v,i)=>v*(fa+n)/(fa-n)+(i===3?-2*fa*n/(fa-n):0)),vw[2]];M=row;
   const m=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++)m[j*4+i]=row[i][j];
   gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   gl.uniformMatrix4fv(U.M,false,m);gl.uniform1f(U.ex,EX);gl.uniform3f(U.eye,...E);const a=s.a,b=s.h;gl.uniform3f(U.sun,Math.cos(a)*Math.cos(b),Math.sin(a)*Math.cos(b),Math.sin(b));gl.uniform1f(U.lev,s.l);gl.uniform4f(U.foc,...(s.foc||[0,0,1,0]));gl.uniform1i(U.pas,innerWidth<820?14:26);
   gl.drawElements(gl.TRIANGLES,id.length,gl.UNSIGNED_INT,0)},
  ecran(X,Y,Z){const q=M.map(r=>r[0]*X+r[1]*Y+r[2]*Z+r[3]);return[(q[0]/q[3]+1)/2*W,(1-q[1]/q[3])/2*H,q[3]]}}
}
