/* GLSL for Nyxora. Every world is painted once into a texture by BAKE, then lit by PLANET. */

const NOISE = `
precision highp float;
vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
float gn(vec3 x){vec3 i=floor(x),f=fract(x),u=f*f*f*(f*(f*6.-15.)+10.);float s=0.;
  for(int n=0;n<8;n++){float k=float(n);vec3 o=vec3(mod(k,2.),mod(floor(k*.5),2.),floor(k*.25)),w=mix(1.-u,u,o);s+=w.x*w.y*w.z*dot(h33(i+o)*2.-1.,f-o);}return s;}
const mat3 RT=mat3(0.,.8,.6,-.8,.36,-.48,-.6,-.48,.64);
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<7;i++){s+=a*gn(p);p=RT*p*2.03+3.1;a*=.5;}return s;}
float fbm4(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*gn(p);p=RT*p*2.03+3.1;a*=.5;}return s;}
/* three noise values for the price of one, used to warp other patterns */
vec3 g3(vec3 x){vec3 i=floor(x),f=fract(x),u=f*f*f*(f*(f*6.-15.)+10.),s=vec3(0.);
  for(int n=0;n<8;n++){float k=float(n);vec3 o=vec3(mod(k,2.),mod(floor(k*.5),2.),floor(k*.25)),h=h33(i+o)*2.-1.,d=f-o,w=mix(1.-u,u,o);s+=w.x*w.y*w.z*vec3(dot(h,d),dot(h.yzx*vec3(1.,-1.,1.),d),dot(h.zxy*vec3(-1.,1.,1.),d));}return s;}
vec3 wv(vec3 p){float a=.5;vec3 s=vec3(0.);for(int i=0;i<5;i++){s+=a*g3(p);p=RT*p*2.03+3.1;a*=.5;}return s;}
float ridge(vec3 p){float a=.5,s=0.;for(int i=0;i<6;i++){float n=1.-abs(gn(p))*2.;s+=a*n*n;p=RT*p*2.07+1.7;a*=.5;}return s;}
`;

const RING = `
float hash1(float n){return fract(sin(n)*43758.5453);}
float n1(float x){float i=floor(x),f=fract(x);return mix(hash1(i),hash1(i+1.),f*f*(3.-2.*f));}
float bandr(float r,float a,float b,float e){return smoothstep(a-e,a+e,r)*(1.-smoothstep(b-e,b+e,r));}
float ringD(float r){
#ifdef URANUS
  return .5*bandr(r,1.995,2.012,.002)+.18*bandr(r,1.865,1.872,.002)+.18*bandr(r,1.785,1.79,.002)+.14*bandr(r,1.745,1.75,.002)+.12*bandr(r,1.64,1.644,.002);
#else
  float fine=.72+.28*n1(r*240.)*n1(r*70.+9.)+.12*n1(r*900.);
  float d=.24*bandr(r,1.239,1.526,.006)*(.5+n1(r*90.));
  d+=.95*bandr(r,1.526,1.951,.004)*mix(.75,1.,n1(r*46.));
  d+=.07*bandr(r,1.951,2.027,.004);
  d+=.68*bandr(r,2.027,2.269,.003)*(1.-bandr(r,2.214,2.221,.0012));
  return clamp(d*fine,0.,1.);
#endif
}`;

const SURF = {
rock: `
vec4 surf(vec3 p,float la,float lo){
  float h=craters(p,3.,2.15,4.,.6)+fbm(p*3.)*.02;
  return vec4(vec3(.72+fbm(p*2.)*.5+h*5.),h);
}`,
mercury: `
vec4 surf(vec3 p,float la,float lo){
  float cal=spot(p,30.,170.,17.);
  float h=craters(p,3.,2.07,5.,.65);
  h*=1.-cal*.65; h+=fbm(p*4.)*.012;
  float t=fbm(p*2.2+4.);
  vec3 c=mix(vec3(.40,.37,.35),vec3(.66,.61,.56),smoothstep(-.35,.4,t));
  c=mix(c,vec3(.74,.64,.52),cal*.55);
  c+=rays(p,4.,.13)*.20;
  c*=1.+h*9.; return vec4(c,h);
}`,
venus: `
vec4 surf(vec3 p,float la,float lo){
  vec3 q=p; q.x+=.35*sin(p.y*2.6);
  vec3 w=wv(q*vec3(1.2,2.6,1.2));
  float s=lo*.01745+abs(la)*.028;
  float y=.5+.5*sin(s*2.+w.x*3.);
  float t=fbm(q*vec3(1.6,5.2,1.6)+w*1.5)+(y-.5)*.28;
  vec3 c=mix(vec3(.66,.47,.24),vec3(.95,.86,.66),smoothstep(-.38,.36,t));
  c=mix(c,vec3(.98,.93,.80),smoothstep(55.,85.,abs(la))*.55);
  return vec4(c,t*.004);
}`,
venusRadar: `
vec4 surf(vec3 p,float la,float lo){
  vec3 w=p+.12*wv(p*3.);
  float land=spot(w,68.,0.,24.)+.8*spot(w,-7.,95.,22.)+.8*spot(w,-10.,135.,24.)+.7*spot(w,0.,198.,12.);
  float r=ridge(w*4.5); float n=fbm(w*3.);
  float h=land*.022+r*.012*(.4+land)+n*.02+spot(p,65.,3.,5.)*.03;
  float cr=ridge(w*9.+3.);
  vec3 c=mix(vec3(.30,.10,.03),vec3(.83,.42,.12),smoothstep(-.25,.5,n+land*.7));
  c=mix(c,vec3(1.,.78,.42),smoothstep(.55,.95,r*(.55+land*.6)+land*.25));
  c+=vec3(.18,.10,.03)*smoothstep(.72,.95,cr); c*=1.+craters(p,9.,2.,1.,.12)*14.;
  return vec4(c,h);
}`,
earth: `
uniform sampler2D mask;
float mk(vec3 p){p=normalize(p);return texture2D(mask,vec2(atan(-p.z,p.x)/6.283185+.5,asin(clamp(p.y,-1.,1.))/3.14159265+.5)).r;}
vec4 surf(vec3 p,float la,float lo){
  vec3 j=wv(p*26.);
  float land=smoothstep(.35,.65,mk(p+j*.012));
  float near=0.;for(int i=0;i<12;i++){float a=float(i)*.5236;vec3 e=normalize(vec3(p.z,0.,-p.x)+1e-4),n=cross(p,e);near+=mk(p+(e*cos(a)+n*sin(a))*(.025+.03*mod(float(i),2.)));}
  near/=12.;
  float al=abs(la),n=fbm(p*5.),d=fbm(p*14.+4.);
  float mt=1.1*spot(p,32.,85.,11.)+.7*spot(p,36.,75.,7.)+.8*(spot(p,-10.,-76.,7.)+spot(p,-22.,-67.,8.)+spot(p,-36.,-70.,6.)+spot(p,2.,-76.,5.))+.7*(spot(p,40.,-109.,9.)+spot(p,52.,-119.,8.))+.4*spot(p,46.,9.,4.)+.4*spot(p,9.,39.,6.);
  float dry=spot(p,23.,5.,17.)+spot(p,23.,25.,15.)+spot(p,22.,-8.,10.)+.95*spot(p,23.,46.,12.)+.9*spot(p,31.,58.,9.)+spot(p,-25.,131.,15.)+.8*spot(p,42.,104.,10.)+.9*spot(p,40.,84.,8.)+.8*spot(p,42.,62.,11.)+.8*spot(p,33.,-111.,8.)+.8*spot(p,-23.,18.,8.)+.6*spot(p,-45.,-69.,7.)+.6*spot(p,27.,71.,6.);
  dry=clamp(dry+n*.5,0.,1.);
  float wet=(spot(p,-4.,-62.,15.)+spot(p,0.,20.,13.)+spot(p,0.,112.,15.)+spot(p,18.,100.,10.))*(1.-dry);
  vec3 g=mix(vec3(.24,.30,.13),vec3(.35,.36,.18),smoothstep(-.2,.3,d));
  g=mix(g,vec3(.07,.20,.07),clamp(wet,0.,1.));
  g=mix(g,vec3(.12,.21,.13),smoothstep(46.,58.,al+n*8.)*.8);
  g=mix(g,vec3(.40,.38,.31),smoothstep(62.,72.,al+n*8.));
  g=mix(g,mix(vec3(.72,.55,.34),vec3(.82,.68,.47),smoothstep(-.2,.3,d)),smoothstep(.3,.75,dry)*(1.-smoothstep(52.,62.,al)));
  float r=ridge(p*13.);
  g=mix(g,vec3(.42,.34,.26),clamp(mt,0.,1.)*.65);
  float ice=smoothstep(66.,76.,al+n*10.)*(la<0.?1.:0.)+spot(p,73.,-41.,11.)*1.6+smoothstep(80.,86.,la+n*6.)+mt*smoothstep(.55,.85,r)*.9;
  g=mix(g,vec3(.93,.95,.97),clamp(ice,0.,1.));
  vec3 o=mix(vec3(.012,.045,.13),vec3(.03,.16,.29),smoothstep(.02,.55,near+n*.12));
  o=mix(o,vec3(.05,.30,.36),smoothstep(.42,.75,near)*(1.-smoothstep(25.,40.,al))*.6);
  o=mix(o,vec3(.86,.91,.95),smoothstep(79.,84.,la+n*9.)+smoothstep(69.,74.,-la+n*8.));
  float h=land*(.002+mt*r*.012+r*.0025+d*.002);
  return vec4(mix(o,g,land),h);
}`,
earthExtra: `
uniform sampler2D mask,city;
vec4 surf(vec3 p,float la,float lo){
  vec3 w=wv(p*2.);
  float z=.10*cos(la*.01745*6.)+.14*exp(-la*la/60.)-.10*exp(-pow((abs(la)-24.)/9.,2.))+.10*exp(-pow((abs(la)-55.)/13.,2.));
  float s=fbm(p*vec3(2.6,4.2,2.6)+w*2.3)+z;
  float f=fbm(p*9.+w*3.);
  float c=smoothstep(.02,.42,s+f*.35);
  vec2 uv=vec2(lo/360.+.5,la/180.+.5);
  float m=texture2D(mask,uv).r;
  float l=texture2D(city,uv).r*(.55+.9*max(0.,fbm(p*60.)+.35));
  return vec4(c,l*smoothstep(.2,.6,m),1.-smoothstep(.3,.6,m),0.);
}`,
moon: `
vec4 surf(vec3 p,float la,float lo){
  vec3 w=normalize(p+.17*wv(p*5.));
  float m=spot(w,33.,-16.,18.)+spot(w,27.,18.,11.)+spot(w,9.,31.,13.)+spot(w,17.,59.,7.5)+spot(w,18.,-56.,20.)+spot(w,2.,-42.,14.)+.9*spot(w,-20.,-16.,12.)+spot(w,-24.,-39.,8.)+.9*spot(w,-6.,52.,11.)+.9*spot(w,-15.,34.,6.5)+.7*spot(w,57.,-5.,8.)+.7*spot(w,57.,18.,7.)+.7*spot(w,13.,4.,5.);
  m=smoothstep(.42,.72,m);
  float h=craters(p,4.6,2.1,5.,.52);
  h*=1.-m*.93; h+=-m*.006+fbm(p*5.)*.008;
  vec3 c=mix(vec3(.69,.67,.65),vec3(.32,.315,.335),m);
  c*=1.+fbm(p*6.)*.25;
  c+=star(p,-43.3,-11.2,62.)*.34+star(p,9.6,-20.,24.)*.22+star(p,8.1,-38.,16.)*.2;
  h+=pit(p,-43.3,-11.2,2.6)*.02+pit(p,9.6,-20.1,2.6)*.02;
  c*=1.+h*9.; return vec4(c,h);
}`,
mars: `
vec4 surf(vec3 p,float la,float lo){
  vec3 w=normalize(p+.24*wv(p*4.2));
  float dk=1.1*spot(w,8.,69.,9.)+.7*spot(w,16.,68.,6.)+1.*spot(w,46.,-24.,14.)+.9*spot(w,-3.,-5.,7.)+.8*spot(w,-4.,15.,8.)+.8*spot(w,-24.,-38.,16.)+.8*spot(w,-28.,-75.,8.)+.9*spot(w,-32.,-150.,13.)+.9*spot(w,-30.,-172.,12.)+.9*spot(w,-20.,142.,14.)+.8*spot(w,-14.,118.,10.)+.7*spot(w,-18.,95.,9.)+.8*spot(w,-40.,25.,16.)+.5*spot(w,62.,130.,18.)+.4*spot(w,64.,30.,18.);
  float n=fbm(p*4.);
  dk=smoothstep(.25,.95,dk+n*.6);
  float he=spot(w,-42.,70.,17.);
  vec3 c=mix(vec3(.80,.46,.27),vec3(.68,.33,.18),smoothstep(-.3,.35,n));
  c=mix(c,vec3(.32,.19,.15),dk*.78);
  c=mix(c,vec3(.87,.60,.40),he*.55+.25*spot(w,20.,-105.,26.));
  float so=smoothstep(12.,-20.,la);
  float h=(craters(p,4.,2.15,4.,.55))*(.07+.58*so)+fbm(p*6.)*.012-he*.03;
  h+=shield(p,18.6,-133.8,7.)*.045+shield(p,11.9,-104.5,4.5)*.03+shield(p,1.5,-112.8,4.)*.027+shield(p,-8.4,-120.1,4.6)*.03;
  float vx=clamp((lo+97.)/58.,0.,1.),vl=-6.-8.*vx+4.*sin(vx*9.)*.5+fbm4(p*14.)*5.;
  float ex=max(0.,max(-97.-lo,lo+39.));
  float v=exp(-pow(length(vec2(la-vl,ex*.7))/(1.5+1.7*sin(vx*3.14)),2.));
  float v2=exp(-pow(length(vec2(la-vl-3.6,max(abs(lo+72.)-9.,0.)*.8))/1.3,2.));
  v=max(v,v2*.9); h-=v*.035; c=mix(c,vec3(.27,.12,.08),v*.72);
  c*=1.+h*7.;
  float cap=smoothstep(79.,82.5,la+n*7.+ridge(p*8.)*2.)+smoothstep(82.,85.,-la+n*8.+1.5);
  c=mix(c,vec3(.95,.93,.92),clamp(cap,0.,1.));
  return vec4(c,h+cap*.004);
}`,
jupiter: `
float bd(float l,float a,float b,float e){return smoothstep(a-e,a+e,l)*(1.-smoothstep(b-e,b+e,l));}
vec4 surf(vec3 p,float la,float lo){
  float dx=mod(lo+60.+180.,360.)-180.,dy=la+22.;
  vec2 g=vec2(dx/9.5,dy/5.6); float e=length(g);
  float l=la+dy*1.1*exp(-e*e*.45)*sign(1.)*.9;
  vec3 q=vec3(p.x,p.y*3.2,p.z);
  vec3 w=wv(q*3.);
  float t=fbm(q*vec3(4.,7.,4.)+w*2.6);
  float wake=exp(-pow((la+16.)/6.,2.))*smoothstep(60.,8.,dx+0.)*step(8.,dx);
  float tb=fbm(p*vec3(15.,26.,15.)+w*6.);
  l+=t*7.5+tb*(2.2+4.*wake);
  vec3 c=vec3(.90,.85,.77);
  c=mix(c,vec3(.62,.39,.25),bd(l,7.,17.,1.3)*.95);
  c=mix(c,vec3(.60,.41,.30),bd(l,-20.,-7.5,1.5)*.88);
  c=mix(c,vec3(.80,.70,.57),bd(l,-15.5,-12.5,1.)*.6);
  c=mix(c,vec3(.72,.55,.40),bd(l,24.,29.,1.4)*.7);
  c=mix(c,vec3(.70,.57,.45),bd(l,-37.,-31.,1.6)*.7);
  c=mix(c,vec3(.76,.66,.55),bd(l,-1.5,1.,1.)*.45);
  c=mix(c,vec3(.68,.60,.53),smoothstep(34.,46.,abs(l))*.8);
  c=mix(c,vec3(.52,.50,.52),smoothstep(56.,78.,abs(l))*.8);
  c*=1.+t*.34+tb*.22;
  c+=vec3(.12,.11,.10)*wake*smoothstep(.0,.35,tb);
  float a=atan(g.y,g.x)+(1.5-e)*3.2;
  float sw=fbm4(vec3(cos(a)*e*1.6,sin(a)*e*1.6,2.));
  c=mix(c,vec3(.93,.88,.80),smoothstep(1.75,1.15,e)*.8);
  c=mix(c,mix(vec3(.78,.36,.22),vec3(.66,.25,.15),smoothstep(.9,.1,e))*(1.+sw*.55),smoothstep(1.08,.86,e));
  for(int i=0;i<6;i++){float cx=float(i)*31.+20.+sin(float(i)*7.)*8.;vec2 o=vec2((mod(lo-cx+180.,360.)-180.)/2.8,(la+33.5+sin(float(i)*3.)*1.)/2.);float d=length(o);c=mix(c,vec3(.96,.93,.88),smoothstep(1.1,.6,d)*.8);}
  return vec4(c,(t+tb*.4)*.004);
}`,
saturn: `
vec4 surf(vec3 p,float la,float lo){
  vec3 q=vec3(p.x,p.y*4.,p.z);
  float t=fbm(q*2.6),f=fbm(q*vec3(5.,12.,5.));
  float l=la+t*3.;
  float b=.5+.22*sin(l*.36)+.16*sin(l*.83+1.)+.10*sin(l*1.9+2.);
  vec3 c=mix(vec3(.73,.60,.41),vec3(.95,.87,.69),b);
  c=mix(c,vec3(.98,.92,.77),exp(-l*l/70.)*.6);
  c=mix(c,vec3(.62,.57,.47),smoothstep(48.,72.,abs(l))*.6);
  float a=mod(lo,60.)-30.,hx=(90.-la)*cos(a*.01745)/ .866;
  if(la>0.){c=mix(c,vec3(.45,.45,.46),smoothstep(12.8,11.6,hx)*.75);c=mix(c,vec3(.82,.76,.62),exp(-pow((hx-13.4)/.6,2.))*.7);c=mix(c,vec3(.25,.24,.26),smoothstep(2.6,1.2,90.-la)*.8);}
  c*=1.+f*.10; return vec4(c,f*.001);
}`,
uranus: `
vec4 surf(vec3 p,float la,float lo){
  float t=fbm(vec3(p.x,p.y*5.,p.z)*2.);
  vec3 c=mix(vec3(.55,.78,.82),vec3(.68,.87,.89),.5+.5*sin(la*.12+t*2.)*.5);
  c=mix(c,vec3(.84,.94,.94),smoothstep(38.,70.,la+t*6.)*.6);
  c*=1.+t*.06; return vec4(c,0.);
}`,
neptune: `
vec4 surf(vec3 p,float la,float lo){
  vec3 q=vec3(p.x,p.y*4.,p.z);vec3 w=wv(q*2.);
  float t=fbm(q*3.+w*1.4);
  vec3 c=mix(vec3(.33,.53,.80),vec3(.50,.70,.90),smoothstep(-.35,.35,t+.25*sin(la*.14)));
  vec2 g=vec2((mod(lo-20.+180.,360.)-180.)/11.,(la+20.)/5.5);float e=length(g);
  c=mix(c,vec3(.20,.34,.60),smoothstep(1.2,.5,e)*.75);
  float ci=smoothstep(.10,.42,fbm(vec3(p.x,p.y*13.,p.z)*3.+w))*(exp(-pow((la+27.)/4.,2.))+.7*exp(-pow((la-24.)/5.,2.))+.8*exp(-pow((la+45.)/5.,2.)));
  c=mix(c,vec3(.95,.97,1.),clamp(ci,0.,1.)*.8);
  return vec4(c,ci*.002);
}`,
pluto: `
vec4 surf(vec3 p,float la,float lo){
  vec3 w=normalize(p+.17*wv(p*5.));
  float n=fbm(p*4.);
  float sp=smoothstep(.42,.55,spot(w,30.,170.,17.)+spot(w,12.,174.,15.)+.8*spot(w,-4.,179.,9.));
  float he=smoothstep(.42,.58,spot(w,28.,197.,17.)+spot(w,12.,191.,15.)+.7*spot(w,-4.,184.,8.));
  float dk=smoothstep(.30,.75,spot(w,-6.,150.,13.)+spot(w,-6.,128.,16.)+spot(w,-4.,104.,16.)+.8*spot(w,-8.,80.,14.)+.7*spot(w,-3.,215.,10.)+.7*spot(w,-3.,240.,11.)+.6*spot(w,-5.,280.,12.))*(1.-sp);
  vec3 c=mix(vec3(.52,.40,.30),vec3(.72,.60,.48),smoothstep(-.3,.35,n));
  c=mix(c,vec3(.70,.52,.34),smoothstep(55.,80.,la)*.6);
  c=mix(c,vec3(.27,.15,.11),dk*.85);
  c=mix(c,vec3(.93,.88,.81),he*.9); c=mix(c,vec3(.96,.92,.86),sp*.95);
  float cell=ridge(p*22.);
  float h=(craters(p,6.,2.24,3.,.42))*(1.-sp)*(1.-he*.6)*.8+ridge(p*10.)*.006*(1.-sp)-sp*.0022+sp*cell*.0010;
  c*=1.+h*8.; return vec4(c,h);
}`
};

const BAKE = k => NOISE + `
varying vec2 vUv;
vec3 ll(float la,float lo){la*=.0174533;lo*=.0174533;return vec3(cos(la)*cos(lo),sin(la),-cos(la)*sin(lo));}
float ang(vec3 p,float la,float lo){return acos(clamp(dot(normalize(p),ll(la,lo)),-1.,1.))*57.29578;}
float spot(vec3 p,float la,float lo,float r){float a=ang(p,la,lo)/r;return exp(-a*a);}
float pit(vec3 p,float la,float lo,float r){float d=ang(p,la,lo)/r;return (d<1.?max(d*d-1.,-.6):0.)+.4*exp(-pow((d-1.)*4.,2.));}
float shield(vec3 p,float la,float lo,float r){float d=ang(p,la,lo)/r;return max(1.-d,0.)*.75+.03*smoothstep(1.,.86,d)-.22*smoothstep(.15,.10,d);}
float star(vec3 p,float la,float lo,float r){float d=ang(p,la,lo)/r;vec3 c=ll(la,lo),e=normalize(vec3(c.z,0.,-c.x)),n=cross(c,e);float a=atan(dot(p,n),dot(p,e));
  float s=gn(vec3(cos(a)*7.,sin(a)*7.,d*1.2+la));return (smoothstep(.12,.5,s)*smoothstep(1.,.05,d)+smoothstep(.16,.03,d))*.9;}
float craters(vec3 p,float s,float grow,float sizes,float dens){
  float sum=0.;
  for(int o=0;o<5;o++){ if(float(o)>=sizes)break;
    vec3 q=p*s+s*1.7,id=floor(q);float h=0.;
    for(int n=0;n<27;n++){float m=float(n);vec3 c=id+vec3(mod(m,3.),mod(floor(m/3.),3.),floor(m/9.))-1.,r=h33(c+s*7.);
      if(r.x<dens){float z=r.y*r.y,R=.09+.38*z*z,d=length(q-c-.2-.6*h33(c+91.7))/R;
        h+=(max(d*d-1.,-.62)*.8*step(d,1.)+.32*exp(-(d-1.)*(d-1.)*20.)*step(d,1.7))*R;}}
    sum+=h/s*.42; s*=grow;
  }return sum;}
float rays(vec3 p,float s,float dens){
  vec3 q=p*s+s*1.7,id=floor(q);float h=0.;
  for(int n=0;n<27;n++){float m=float(n);
    vec3 c=id+vec3(mod(m,3.),mod(floor(m/3.),3.),floor(m/9.))-1.,r=h33(c+s*7.);
    if(r.x<dens){vec3 v=q-c-.2-.6*h33(c+91.7);float d=length(v);h+=smoothstep(.75,.0,d)*smoothstep(.0,.45,gn(normalize(v)*5.+c)+.15);}
  }return h;}
` + SURF[k] + `
void main(){float lo=(vUv.x-.5)*360.,la=(vUv.y-.5)*180.;vec4 s=surf(ll(la,lo),la,lo);
${k === 'earthExtra' ? 'gl_FragColor=vec4(s.rgb,1.);' : 'gl_FragColor=vec4(clamp(s.rgb,0.,1.),.5+s.a*8.);'}}`;

const QUAD_VS = `varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`;

const PLANET_VS = `
uniform float spin,obl;varying vec2 vUv;varying vec3 vO,vN,vW,vE,vNo,vAx;
void main(){
  vUv=uv;vO=normalize(position);mat3 M=mat3(modelMatrix);
  vN=M*(position/vec3(1.,obl*obl,1.));
  vec3 e=vec3(position.z,0.,-position.x);e/=max(length(e),1e-4);vE=M*e;vNo=M*cross(vO,e);
  float c=cos(spin),s=sin(spin);vAx=vec3(position.x*c+position.z*s,position.y,-position.x*s+position.z*c);
  vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;
}`;

const PLANET_FS = `
precision highp float;
uniform sampler2D map,map0,extra;uniform vec3 sun,atm,center,axis;uniform vec2 texel;
uniform float sparks,bump,mf,soft,atmS,earth,open,az0,ring,radius,time,ortho;
varying vec2 vUv;varying vec3 vO,vN,vW,vE,vNo,vAx;
` + RING + `
vec3 h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
/* close to the ground, a city is thousands of separate points of light */
float spark(vec3 p,float s,float keep){vec3 q=p*s,i=floor(q),r=h3(i);return step(1.-keep,r.x)*smoothstep(.34,.03,length(fract(q)-.5-(r-.5)*.5))*(.35+r.z);}
void main(){
  if(open>.01){float a=atan(-vAx.z,vAx.x)-az0;a=mod(a+3.14159265,6.2831853)-3.14159265;if(abs(a)<open*.5)discard;}
  vec4 t=mix(texture2D(map0,vUv),texture2D(map,vUv),mf);vec3 N=normalize(vN),gN=N;
  float cl=max(sqrt(max(0.,1.-vO.y*vO.y)),.08);
  float dx=texture2D(map,vUv+vec2(texel.x,0.)).a-texture2D(map,vUv-vec2(texel.x,0.)).a;
  float dy=texture2D(map,vUv+vec2(0.,texel.y)).a-texture2D(map,vUv-vec2(0.,texel.y)).a;
  dx=dx/8./(2.*texel.x*6.2831853*cl);dy=dy/8./(2.*texel.y*3.14159265);
  N=normalize(N-bump*mix(.55,1.,mf)*(dx*normalize(vE)+dy*normalize(vNo)));
  vec3 V=ortho>.5?vec3(0.,0.,1.):normalize(cameraPosition-vW);
  float g=dot(gN,sun),d=dot(N,sun);
  float li=mix(max(d,0.)*smoothstep(-.02,.12,g),clamp((d+soft)/(1.+soft),0.,1.)*smoothstep(-soft,.2,g),step(.001,soft));
  vec3 c=t.rgb;float ndv=max(dot(gN,V),0.);
  vec3 night=vec3(0.);
  if(earth>.5){
    vec4 x=texture2D(extra,vUv);float cl2=texture2D(extra,vUv+vec2(time*.0006,0.)).r;
    vec3 H=normalize(V+sun);float sp=pow(max(dot(gN,H),0.),320.)*x.b*(1.-cl2);
    c=mix(c,vec3(.97,.98,1.),cl2*.93)+vec3(1.,.93,.82)*sp*.30;
    night=vec3(1.,.50,.18)*x.g*2.2*smoothstep(.06,-.14,g)*(1.-cl2*.75);
    if(sparks>.5){float l=clamp(x.g*1.5,0.,1.),land=1.-x.b,w=spark(vO,230.,.20+.8*l)*(l*1.5+.035*land)+spark(vO,430.,.25+.75*l)*(l*1.3+.03*land)+spark(vO,820.,.5)*l*1.1;night=mix(vec3(1.,.50,.18),vec3(1.,.86,.62),l*.8)*(w*1.25+l*l*.10)*smoothstep(.04,-.10,g)*(1.-cl2*.7);}
  }
  float sh=1.;
  if(ring>.5){float k=dot(sun,axis),h=dot(vW-center,axis);float q=-h/k;if(q>0.){float r=length(vW-center+sun*q)/radius;sh=1.-.78*ringD(r);}}
  vec3 col=c*(li*1.08*sh)+c*vec3(.020,.015,.034)+night;
  float f=pow(1.-ndv,3.2);
  col+=atm*atmS*f*smoothstep(-.25,.55,g)*1.1;
  col+=mix(atm,vec3(1.),.6)*atmS*pow(1.-ndv,7.)*smoothstep(-.05,.65,g)*.75;
  col+=vec3(.20,.27,.36)*pow(1.-ndv,4.)*.16*smoothstep(.3,-.6,g);
  gl_FragColor=vec4(col,1.);
}`;

const HALO_VS = `varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const HALO_FS = `
precision highp float;uniform vec3 center,axis,atm,sun;uniform float radius,obl,atmS,k,open;varying vec3 vW;
void main(){vec3 d=normalize(vW-cameraPosition),o=center-cameraPosition;vec3 c=d*dot(o,d)-o;c+=axis*dot(c,axis)*(1./obl-1.);
  float b=length(c)/radius;float a=(exp(-max(b-1.,0.)*k)+.12*exp(-max(b-1.,0.)*9.))*smoothstep(1.22,1.02,b)*smoothstep(-.45,.6,dot(normalize(c),sun));a*=1.+1.6*pow(max(dot(d,sun),0.),14.);
  gl_FragColor=vec4(atm*a*atmS*(1.-.8*step(.01,open)),1.);}`;

const RING_VS = `varying vec3 vW;varying vec2 vP;void main(){vP=position.xy;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const RING_FS = `
precision highp float;uniform vec3 sun,center,axis;uniform float radius,fade,ortho;varying vec3 vW;varying vec2 vP;` + RING + `
void main(){float r=length(vP);float d=ringD(r);
#ifdef URANUS
  vec3 c=vec3(.62,.66,.70);
#else
  vec3 c=mix(vec3(.60,.50,.40),vec3(.93,.85,.72),smoothstep(1.3,1.8,r));c=mix(c,vec3(.78,.73,.66),smoothstep(1.97,2.05,r));c*=.82+.3*n1(r*120.);
#endif
  vec3 p=vW-center;float t=dot(p,sun);float q=length(p-sun*t)/radius;float s=t<0.?smoothstep(.93,1.02,q):1.;
  vec3 V=ortho>.5?vec3(0.,0.,1.):normalize(cameraPosition-vW);
  float side=dot(V,axis)*dot(sun,axis)>0.?1.:.42;
  gl_FragColor=vec4(c*(s*side+.03),d*fade);}`;

const SUN_FS = NOISE + `
uniform float time,open,az0,ortho;varying vec2 vUv;varying vec3 vO,vN,vW,vE,vNo,vAx;
float ang(vec3 p,float la,float lo){la*=.0174533;lo*=.0174533;return acos(clamp(dot(p,vec3(cos(la)*cos(lo),sin(la),-cos(la)*sin(lo))),-1.,1.))*57.29578;}
void main(){
  if(open>.01){float a=atan(-vAx.z,vAx.x)-az0;a=mod(a+3.14159265,6.2831853)-3.14159265;if(abs(a)<open*.5)discard;}
  vec3 V=ortho>.5?vec3(0.,0.,1.):normalize(cameraPosition-vW);float m=max(dot(normalize(vN),V),0.);
  vec3 w=wv(vO*4.+time*.02);
  float n=fbm4(vO*11.+w*2.4),gr=abs(gn(vO*52.+w*5.+time*.05));
  float t=.80+n*.62-gr*.32;
  float s=min(ang(vO+w*.02,18.,20.)/2.7,min(ang(vO+w*.02,16.,29.)/1.7,ang(vO+w*.02,-21.,-48.)/2.)); 
  t*=mix(.12,1.,smoothstep(.55,.7,s))*mix(.62,1.,smoothstep(.95,1.15,s));
  t*=mix(.42,1.,pow(m,.55));
  vec3 c=mix(vec3(.35,.04,.01),vec3(.96,.38,.07),smoothstep(.05,.42,t));c=mix(c,vec3(1.,.74,.32),smoothstep(.38,.68,t));c=mix(c,vec3(1.,.96,.82),smoothstep(.66,1.02,t));
  gl_FragColor=vec4(c*vec3(.94,.86,.78),1.);}`;
const CORONA_FS = NOISE + `
uniform float time,ink;varying vec2 vUv;
void main(){vec2 p=(vUv-.5)*8.;float r=length(p);vec3 d=vec3(p/max(r,.001),0.);
  float ry=.55+.9*fbm4(d*2.6+vec3(0.,0.,time*.03))+.35*gn(d*11.);
  float a=(r<1.?0.:1.)*(exp(-(r-1.)*5.5)*.95+exp(-(r-1.)*1.5)*.34*max(ry,0.));a*=smoothstep(4.,2.4,r);
  vec3 c=mix(vec3(.72,.30,.16),vec3(1.,.66,.34),exp(-(r-1.)*1.7));
  gl_FragColor=vec4(c*a,1.);}`;

const CUT_VS = `varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const CUT_FS = NOISE + `
uniform float lr[6];uniform vec3 lc[6];uniform int n,hi;uniform float shade,seed,time;varying vec2 vP;
void main(){float r=length(vP);vec3 c=lc[0];int id=0;float edge=1.,inR=0.,outR=1.;
  vec3 q=vec3(vP*5.,seed);float w=fbm4(q*1.4)*.012;
  for(int i=0;i<6;i++){if(i<n&&r+(i>0?w:0.)<lr[i]){c=lc[i];id=i;outR=lr[i];}if(i<n)edge=min(edge,abs(r+(i>0?w:0.)-lr[i]));}
  float f=fbm(q+fbm4(q*.7)*1.5),k=ridge(q*2.+seed);
  c*=.86+f*.55+k*.10; c*=mix(.62,1.,smoothstep(0.,.012,edge));
  c+=c*smoothstep(.10,0.,outR-r)*.12;
  if(hi>=0)c=id==hi?c*1.18:mix(c,vec3(dot(c,vec3(.33))),.55)*.42;
  gl_FragColor=vec4(c*shade,1.);}`;

const SKY_FS = NOISE + `
varying vec3 vO;
void main(){vec3 p=normalize(vO);vec3 ax=normalize(vec3(.35,.80,-.48));float b=dot(p,ax);
  vec3 w=wv(p*2.);
  float n=fbm(p*2.6+w*1.6),m=fbm4(p*5.+w*2.);
  float band=exp(-pow((b+n*.28)/.34,2.));
  vec3 c=vec3(.011,.012,.016);
  c+=vec3(.058,.062,.082)*band*(.7+n*1.3);
  c+=vec3(.24,.125,.075)*pow(clamp(band*(.35+n*1.4),0.,1.),2.6)*.62;
  c+=vec3(.012,.038,.056)*smoothstep(-.1,.5,fbm4(p*1.7+20.)+.12)*(1.-band*.6);
  c*=1.-.72*smoothstep(.05,.36,m)*band;
  gl_FragColor=vec4(max(c,0.),1.);}`;

const POINT_VS = `attribute float sz;attribute vec3 tint;uniform float px;varying vec3 vC;void main(){vC=tint;gl_PointSize=sz*px;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const POINT_FS = `precision highp float;varying vec3 vC;uniform float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vC,a*smoothstep(.5,.08,d));}`;
const BELT_VS = `attribute vec4 o;uniform float px,m,days;varying vec3 vC;
void main(){float r=o.x,a=o.y+days*.0172*pow(r,-1.5);float D=mix(9.+13.*pow(r,.55),r*2.7,m);
  vec3 p=vec3(cos(a),o.z,-sin(a))*D;vC=mix(vec3(.50,.43,.40),vec3(.62,.60,.72),step(20.,r))*(.5+.5*fract(o.w*7.));
  gl_PointSize=(1.+1.6*fract(o.w*13.))*px;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`;

/* Lens: soft bloom from the bright parts, a falloff toward the corners and fine film grain. */
const BRIGHT_FS=`varying vec2 vUv;uniform sampler2D t;uniform vec2 px;void main(){vec3 c=(texture2D(t,vUv+px*vec2(-1.,-1.)).rgb+texture2D(t,vUv+px*vec2(1.,-1.)).rgb+texture2D(t,vUv+px*vec2(-1.,1.)).rgb+texture2D(t,vUv+px).rgb)*.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.70,1.05,l),1.);}`;
const BLUR_FS=`varying vec2 vUv;uniform sampler2D t;uniform vec2 px;void main(){vec3 c=texture2D(t,vUv).rgb*.227;c+=(texture2D(t,vUv+px*1.385).rgb+texture2D(t,vUv-px*1.385).rgb)*.316;c+=(texture2D(t,vUv+px*3.231).rgb+texture2D(t,vUv-px*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}`;
const LENS_FS=`varying vec2 vUv;uniform sampler2D t,b1,b2;uniform float seed,speed,dim;uniform vec4 flare,limb;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
void main(){vec2 o=(vUv-.5)*speed;vec3 c=vec3(texture2D(t,vUv+o).r,texture2D(t,vUv).g,texture2D(t,vUv-o).b);
  c+=texture2D(b1,vUv).rgb*.14+texture2D(b2,vUv).rgb*.34;c*=mix(1.,.62,smoothstep(.42,.86,length(vUv-.5)))*dim;
  if(flare.z>.002){vec2 q=(vUv-flare.xy)*vec2(flare.w,1.);float r=length(q),e=length((vUv-limb.xy)*vec2(flare.w,1.))-limb.z;
    float sky=smoothstep(-.0015,.0015,e);if(limb.w>.5)c=mix(c,vec3(1.,.985,.95),smoothstep(.0365,.033,r)*sky);
    c+=flare.z*(vec3(.62,.80,1.)*exp(-abs(q.y)*150.)*exp(-abs(q.x)*2.1)*.42+vec3(1.,.70,.42)*exp(-r*5.5)*.36+vec3(1.,.90,.76)*exp(-max(r-.033,0.)*26.)*.62*mix(.35,1.,sky));}
  c+=(h(gl_FragCoord.xy+seed)-.5)*.022;gl_FragColor=vec4(c,1.);}`;
