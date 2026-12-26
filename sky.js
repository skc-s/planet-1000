'use strict';
// Canvas software sphere. Only coordinates are stored. Relief, coast depth,
// cloud density and city clusters are baked into scalar fields on the device.
function makeSky(canvas){
  const TAU=Math.PI*2,pi=Math.PI;
  const off=(w,h=w)=>{let c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')};
  let seed=5138;
  function rand(){seed=Math.imul(seed,16807)>>>0;return seed/4294967296}
  const lut=Float32Array.from({length:65536},()=>rand());
  function noise(x,y){
    let a=Math.floor(x),b=Math.floor(y),i=a&255,j=b&255,k=(a+1)&255,l=(b+1)&255;
    let f=x-a,g=y-b;
    f=f*f*(3-2*f);g=g*g*(3-2*g);
    return (lut[j*256+i]*(1-f)+lut[j*256+k]*f)*(1-g)+(lut[l*256+i]*(1-f)+lut[l*256+k]*f)*g;
  }
  function fb(x,y,k=6){
    let v=0,h=.5;
    for(let i=0;i<k;i++) {v+=noise(x,y)*h;let u=x*1.64-y*1.28;y=x*1.28+y*1.64+25;x=u+60;h*=.52}
    return v;
  }
  const W=2048,H=W/2,M=W-1,S=W*H;
  const field=()=>new Uint8Array(S);
  const clouds=field(),land=field(),rough=field(),lights=field(),climate=field(),haze=field(),depth=field();
  // The same geographic points drive the light map and the links between cities.
  const hubs=[[139,36],[136,35],[131,33],[127,37],[121,31],[121,25],[116,40],[113,23],[106,30],[105,21],[100,14],[121,15],[107,-6],[103,2],[88,23],[90,24],[77,28],[73,19],[77,13],[80,22],[67,25],[55,25],[31,30],[3,49],[12,42],[0,51],[-74,40],[-118,34],[-46,-23],[-99,19],[151,-34],
    [141,43],[135,48],[116,-32],[145,-17],[145,-38],[174,-37],[147,-9],[110,-7],[119,-5],[106,-6],[125,8],[167,-22],[-158,21],[-123,49],[-87,42],[-96,32],[-80,26],[-66,18],[-77,-12],[-74,5],[-70,-33],[-58,-34],[-43,-23],[-3,40],[-9,39],[3,37],[13,53],[37,56],[29,41],[-17,15],[3,6],[37,-1],[18,-34],[28,-26],[47,-19],[39,9]];
  function init(){
    const g=off(W,H),bin=atob(COAST);
    let j=0,num=()=>bin.charCodeAt(j++)+256*bin.charCodeAt(j++),conv=W/5760;
    g.beginPath();
    while(j<bin.length){
      let n=num(),points=[],lo=0,hi=0,prev=0;
      // Unwrap coastlines crossing ±180°. Otherwise the closing line cuts
      // straight across the globe and paints a false strait in the Arctic.
      for(let i=0;i<n;i++){
        let x=num()*conv,y=num()*conv;
        if(i)x+=Math.round((prev-x)/W)*W;
        if(!i)lo=hi=x;
        lo=Math.min(lo,x);hi=Math.max(hi,x);prev=x;
        points.push([x,y]);
      }
      for(let shift=hi>W?-W:0;shift<=(lo<0?W:0);shift+=W){
        g.moveTo(points[0][0]+shift,points[0][1]);
        for(let i=1;i<n;i++)g.lineTo(points[i][0]+shift,points[i][1]);
        if(Math.abs(prev-points[0][0])>W*.9){
          g.lineTo(prev+shift,H);g.lineTo(points[0][0]+shift,H);
        }
        g.closePath();
      }
    }
    g.fill('evenodd');
    const smooth=off(W,H);smooth.filter='blur(3px)';smooth.drawImage(g.canvas,0,0);
    const coast=smooth.getImageData(0,0,W,H).data,hard=g.getImageData(0,0,W,H).data;
    const hills=new Float32Array(S);
    for(let y=0,i=0;y<H;y++){
      const lat=90-y*360/W,f=Math.abs(lat);
      for(let x=0;x<W;x++,i++){
        let lon=x*360/W-180;
        const a=fb(x/139,y/110,4),b=fb(x/112+15,y/107+21,4);
        let u=x/55+a*2.6,v=y/38+b*2.1;
        let swirlX=(x-1850)/90,swirlY=(y-384)/85;
        let r=swirlX*swirlX+swirlY*swirlY;
        if(r<1){
          let spin=2.8*(1-r)*(1-r);
          u+=(swirlX*(Math.cos(spin)-1)-swirlY*Math.sin(spin))*2.5;
          v+=(swirlY*(Math.cos(spin)-1)+swirlX*Math.sin(spin))*2.5;
        }
        let d=fb(u,v,6)+.075*(a-b)+.06*(f/90);
        let cl=(d-.481)*1050+(rand()-.5)*44;
        clouds[i]=bound(cl,0,255);
        depth[i]=bound((.5+1.14*(b-.5)+.8*(a-.5))*255,0,255);
        const alpha=coast[4*i+3],side=hard[4*i+3];
        land[i]=bound(alpha*.83+side*.17+(a-.5)*26,0,255);
        if(!alpha&&!side)continue;
        let m=fb(x/30,y/24,5),e=fb(x/7+38,y/9,3);
        let dry= Math.max(0,1-Math.abs(lat-25)/15)*bound((112-lon)/24,0,1)*bound((lon+21)/13,0,1);
        if(lon>70&&lon<92&&lat<29)dry*=.2;
        if(lon>115&&lon<149&&lat< -18)dry=bound(1-Math.abs(lat+26)/12,0,1);
        if(lat< -44)dry=0;
        let high=bound(1-Math.abs(lat-(32+3*Math.sin(lon/5)))/7,0,1)*bound(1-Math.abs(lon-87)/19,0,1);
        hills[i]=(Math.abs(m-.55)*.9+e*.21+rand()*.05)*(.7+a+high*1.15);
        climate[i]=bound((dry*.75+high*.7+(b-.47)*1.55+(m-.4)*.57+.10+Math.max(f-46,0)*.009)*240,0,255);
      }
    }
    for(let i=W;i<S;i++) rough[i]=bound(127+(hills[i]-hills[i-W-1])*535,5,255);
    // Clusters along coasts and in major settlement basins.
    function cluster(x,y,size,n){
      for(let i=0;i<n;i++){
        let p=rand()*TAU,r=rand()**2*size,xx=(x+Math.cos(p)*r)|0, yy=(y+Math.sin(p)*r*.68)|0;
        let j=yy*W+(xx&M);
        if(land[j]<65)continue;
        let b=rand()**2*245+30;
        lights[j]=Math.min(255,lights[j]+b);
        for(let k of [-W,W,-1,1])lights[j+k]=Math.min(255,lights[j+k]+b*.085);
      }
    }
    for(let i=0;i<12500;i++){
      let x=rand()*W|0,y=(.15+rand()*.62)*H|0,l=land[x+y*W];
      if(l<95||climate[x+y*W]>160||noise(x/69,y/65)<.36)continue;
      cluster(x,y,rand()*21,rand()*94)
    }
    for(let [x,y] of hubs){
      let X=(x+180)*W/360,Y=(90-y)*W/360;
      for(let i=0;i<32;i++)cluster(X+(rand()-.5)*43,Y+(rand()-.5)*35,15,64)
      cluster(X,Y,30,170);
    }
    // A compact, prefiltered layer gives each settlement its own diffuse glow,
    // including when the actual windows are smaller than one screen pixel.
    const dots=g.createImageData(W,H);
    for(let i=0;i<S;i++)dots.data[i*4+3]=lights[i];
    g.putImageData(dots,0,0);
    smooth.clearRect(0,0,W,H);smooth.filter='blur(5px)';smooth.drawImage(g.canvas,0,0);
    const diffused=smooth.getImageData(0,0,W,H).data;
    for(let i=0;i<S;i++)haze[i]=diffused[i*4+3];
  }
  function glow(g,x,y,r,color,power=1){
    let f=g.createRadialGradient(x,y,0,x,y,r);
    for(let [a,k] of [[0,1],[.09,.72],[.28,.28],[.6,.065],[1,0]])f.addColorStop(a,'rgba('+color+','+k*power+')');
    g.fillStyle=f;g.fillRect(x-r,y-r,r*2,r*2);
  }
  function dot(g,x,y,r,col){
    g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()
  }
  const sparkAtlas=new Map();
  function flare(g,x,y,r,col,f=1){
    // Reuse the radial and anamorphic falloff of small lights every frame.
    if(r<8){
      let tile=sparkAtlas.get(col);
      if(!tile){
        const sprite=off(64);flare(sprite,32,32,8,col);
        tile=sprite.canvas;sparkAtlas.set(col,tile);
      }
      let alpha=g.globalAlpha;
      g.globalAlpha=bound(alpha*f,0,1);
      g.drawImage(tile,x-4*r,y-4*r,8*r,8*r);
      g.globalAlpha=alpha;
      return;
    }
    glow(g,x,y,r*4,col,.38*f);glow(g,x,y,r*1.3,col,.78*f);
    g.save();g.translate(x,y);g.scale(1,.058);glow(g,0,0,r*4,col,.92*f);g.scale(.07,14);glow(g,0,0,r*2,col,.89*f);g.restore();
    dot(g,x,y,Math.max(.52,r*.23),'rgba(243,252,255,'+f+')')
  }
  function galaxy(w,h){
    const g=off(w,h),im=g.createImageData(w,h),data=im.data;
    for(let i=0,y=0;y<h;y++)for(let x=0;x<w;x++){
      let a=x/w,b=y/h,u=x/Math.min(w,h)*4,v=y/Math.min(w,h)*4;
      let h1=fb(u*.73,v*.88,4),h2=fb(u*1.1+3,v+33,4),d=b-.54+(a-.5)*.39+(h1-.53)*.46;
      let n=fb(u*2+h1*3,v*3+h2*3),dust=Math.pow(n*.92+.07,3.3);
      let band=Math.exp(-Math.abs(d)*9),k=band*(.27+4.9*dust)*(.35+h2);
      let blue=Math.exp(-Math.abs(d+.1)*6)*(.16+dust),l=bound(1.6*a-.44,0,1);
      let grain=(rand()-.5)*4;
      data[i++]=3+3*h1+k*(9+l*34)+blue*7+grain;
      data[i++]=7+7*h2+k*(37-l*20)+blue*32+grain;
      data[i++]=20+16*h2+k*(63+l*18)+blue*59+grain;
      data[i++]=255
    }
    g.putImageData(im,0,0);return g.canvas;
  }
  function stars(w,h){
    let g=off(w,h);g.globalCompositeOperation='lighter';
    const count=w*h/540,twinkles=[];
    for(let i=0;i<count;i++){
      let x=rand()*w,y=rand()*h,z=rand(),r=(.23+z**5*1.12)*Math.max(1,w/1650,h/1500);
      let c=rand()<.1?'255,205,150':rand()<.6?'137,198,255':'219,234,255';
      // Track a small set of the real, drawn stars in the parallax layer.
      // Their slow, independent light curves never switch completely off.
      if(z>.936&&twinkles.length<60)
        twinkles.push({x:x/w,y:y/h,r:1.3+(z-.936)*24,c,phase:lut[5800+i%499]*TAU,speed:.56+lut[6600+i%647]*.84});
      if(z>.994)flare(g,x,y,2.6*r,c,.93);
      else {
        if(z>.93)glow(g,x,y,r*6,c,.36);
        dot(g,x,y,r,'rgba('+c+','+(.33+rand()*.62)+')');
      }
    }
    return {image:g.canvas,twinkles}
  }
  function makeMoon(){
    const g=off(240),im=g.createImageData(240,240),d=im.data;
    for(let j=0,i=0;j<240;j++)for(let k=0;k<240;k++,i+=4){
      let x=k/120-1,y=j/120-1,z=Math.sqrt(1-x*x-y*y);
      if(!z)continue;
      let l=Math.max(0,-.81*x-.57*y+.09*z);
      let m=fb(x*3+23,y*3,5);
      let b=l**.61*(68+128*m+(m>.46?31:0)+(rand()-.5)*52);
      d[i]=b+14;d[i+1]=b+25;d[i+2]=b+47;d[i+3]=255;
    }
    g.putImageData(im,0,0);
    for(let i=0;i<380;i++){
      let x=rand()*240,y=rand()*240,r=rand()**4*11+1;
      if(x+y>244||Math.hypot(x-120,y-120)+r>119)continue;
      dot(g,x,y,r,'rgba(9,15,33,.17)');
      g.beginPath();g.arc(x,y,r,-.56,1.83);g.strokeStyle='rgba(223,235,255,.23)';g.lineWidth=r*.2;g.stroke();
    }
    return g.canvas;
  }
  let globe,lookup,buf,lastKey,space,sky,moon,photo;
  function projection(n){
    globe=off(n);buf=globe.createImageData(n,n);
    let rows=[];
    const pitch=.38,tilt=-.18;
    for(let j=0;j<n;j++){
      const y=(2*j+1)/n-1,m=Math.sqrt(1-y*y),start=Math.ceil((1-m)*n/2-.5),end=n-start;
      const row=new Float32Array(10*(end-start));
      for(let x0=start,k=0;x0<end;x0++){
        let x=(2*x0+1)/n-1,z=Math.sqrt(Math.max(0,1-x*x-y*y));
        let v=y*Math.cos(tilt)-x*Math.sin(tilt),u=x*Math.cos(tilt)+y*Math.sin(tilt);
        let lat=Math.asin(bound(z*Math.sin(pitch)-v*Math.cos(pitch),-1,1));
        let lon=Math.atan2(u,z*Math.cos(pitch)+v*Math.sin(pitch));
        let l=(-.79*x-.594*y+.147*z);
        row[k++]=lon*W/TAU+W/2;
        row[k++]=bound((.5-lat/pi)*H,2,H-3)|0;
        row[k++]=Math.abs(lat)*180/pi;
        row[k++]=Math.pow(bound((l+.155)*.94,0,1),.68);
        row[k++]=Math.pow(1-z,2.35);
        row[k++]=Math.pow(Math.max(0,-.522*x-.393*y+.757*z),54);
        row[k++]=bound((.12-l)*4,0,1);
        row[k++]=Math.exp(-l*l*93);
        row[k++]=z;
        row[k++]=Math.sin(x*11+y*17)+Math.cos(y*12+x*4);
      }
      rows.push({row,start,end})
    }
    lookup=rows
  }
  function sphere(p,t,n){
    if(!globe||globe.canvas.width!==n)projection(n);
    const {green,ice,ocean,city,cloud,aurora,tint,sea,beat,hit,art,warmth,joy,pop}=p;
    let offset=p.lon/360*W,cloudOff=offset+t*2.16;
    const rgb=buf.data,coast=bound(124+(ocean-.5)*195,33,226),threshold=89-ice*30;
    let blink=Math.sin(t*1.38),shift=t*.66;
    const cover=bound((cloud-.61)*.19,-.09,.14);
    const bright=bound(city*1.26,0,1.78),diffuse=.1+.44*city+.29*pop;
    const color=hit<0?null:colors[hit].split(',').map(Number);
    const front=.92-p.phase*1.76,focus=hit===5?.62:.4;
    const lightR=1.91-1.31*tint,lightG=.72+.35*tint-.13*warmth+.45*joy;
    const lightB=.035+1.36*tint+.25*warmth+.78*(.5-art)**2;
    for(let y=0;y<n;y++){
      let {row,start,end}=lookup[y],i=(n*y+start)*4;
      const py=(y+.5)*2/n-1;
      for(let j=start,k=0;j<end;j++){
        let u=row[k++],v=row[k++],lat=row[k++],day=row[k++],rim=row[k++],spec=row[k++],night=row[k++],dusk=row[k++],z=row[k++],wave=row[k++];
        let landX=u+offset,cloudX=u+cloudOff;
        let ind=v*W+(landX&M),ci=v*W+(cloudX&M);
        let terrain=land[ind],e=rough[ind],wet=terrain<coast;
        let r,g,b;
        if(wet){
          let shelf=terrain/coast,glint=spec*(127+(ind%7)*3),flow=depth[ind]/255;
          r=3+(1-sea)*15+glint;g=16+sea*(61+flow*46)+shelf*123+glint;
          b=117+sea*40+flow*22+shelf*71+glint;
        }else{
          let dry=bound(climate[ind]/192+.89-green*1.83,0,1);
          let shade=.46+e/232;
          r=(24+dry*193+green*8)*shade;g=(91+dry*63+green*75)*shade;b=(54+dry*67+green*16)*shade;
          if(e>217&&lat>27){r+=81;g+=74;b+=79}
        }
        if(lat>44){
          const iceEdge=bound((lat-threshold-terrain*.008-4*wave-depth[ind]*.023-e*.024+7)*.14,0,1);
          r+=(175+e*.13-r)*iceEdge;g+=(211+e*.1-g)*iceEdge;b+=(238-b)*iceEdge;
        }
        const vapor=clouds[ci]+(clouds[ci+1]-clouds[ci])*(cloudX-Math.floor(cloudX));
        let cl=bound(vapor*(cloud*.0039+.00086)+cover,0,.94),shade=day*(1-clouds[ci+W+2]*.00142*cloud);
        let scatter=(1-z)*day;
        let base=cl*(day*212+15)+scatter*42;
        r=r*shade*(1-cl)+base+3+dusk*(5+35*art);
        g=g*shade*(1-cl)+base*1.06+9+scatter*49+dusk*18+night*sea*6;
        b=b*shade*(1-cl)+base*1.12+27+scatter*73+dusk*29+night*sea*10;
        if(night>0){
          const intensity=bound(.43+1.17*city+pop*.51-depth[ind]*.0021,0,1.34);
          const lamps=lights[ind]+(lights[ind+1]-lights[ind])*(landX-Math.floor(landX));
          let lum=(lamps*bright*(1+.07*blink*wave)+haze[ind]*diffuse)*night*intensity*(1-cl*.54);
          lum=lum*1.32/(1+lum*.0049);
          r+=lum*lightR;g+=lum*lightG;b+=lum*lightB;
          if(lat>25&&aurora>0){
            let h=lat-58+aurora*11-wave*3.6-Math.sin(shift+u*.046)*2;
            let a=aurora*night*Math.exp(-Math.abs(h)*.24)*(1.06+Math.sin(u*.88+wave)*.11);
            r+=a*(17+108*art*art);g+=a*(142-60*art);b+=a*(100+66*art);
          }
        }
        if(beat>0){
          // A moving plane cuts an oblique wave across the actual 3D surface.
          // Land, cities and coastlines respond according to the selected policy.
          let px=(j+.5)*2/n-1;
          let d=Math.abs(-.7*px-.46*py+focus*z-front);
          let weight=hit===0?.15+night*(.18+haze[ind]*.008):
            hit===1?(wet?.17:.62):hit===2?.08+rim*.29:
            hit===3?.14+night*.15+haze[ind]*.008:hit===4?.19+night*.2:.68;
          let waveLight=beat*weight*bound(1-d*4,0,1);
          r+=waveLight*color[0];g+=waveLight*color[1];b+=waveLight*color[2];
        }
        let air=rim*(.43+day*.71),edge=Math.max(0,1-z*7.2);
        rgb[i++]=r+air*(32+tint*24+art*art*128)+edge*day*207;
        rgb[i++]=g+air*(134+green*82+36*sea)+edge*day*158;
        rgb[i++]=b+air*280+edge*day*85;
        rgb[i++]=255
      }
    }
    globe.putImageData(buf,0,0);
  }
  function satellite(g,x,y,size,rot){
    g.save();g.translate(x,y);g.rotate(rot);g.scale(size/100,size/100);
    g.fillStyle='#94bad7';g.fillRect(-38,-1,76,2);
    for(let side of [-1,1]){
      g.save();g.scale(side,1);g.transform(1,0,.22,1,0,0);
      let f=g.createLinearGradient(13,-11,49,12);
      f.addColorStop(0,'#86bef7');f.addColorStop(.35,'#335895');f.addColorStop(.8,'#132a63');f.addColorStop(1,'#476faa');
      g.fillStyle=f;g.fillRect(13,-11,36,22);
      g.strokeStyle='#92c6ff';g.lineWidth=.6;
      for(let k=0;k<6;k++)g.strokeRect(13+k*6,-11,6,22);
      g.strokeRect(13,-11,36,11);g.restore();
    }
    g.fillStyle='#d99b42';g.fillRect(-9,-13,18,28);g.fillStyle='#ffe4a8';g.fillRect(-9,-13,6,26);
    g.fillStyle='#80522e';g.fillRect(5,-12,4,27);g.fillStyle='#b7d8ed';g.fillRect(-9,7,18,3);g.fillRect(-2,-21,4,12);
    g.beginPath();g.arc(-2,-24,10,0,pi);g.fill();g.fillRect(-3,-29,2,10);
    flare(g,-7,-12,6,'255,208,133');g.restore();
  }
  const colors=['105,206,255','98,255,170','179,153,255','255,145,175','255,204,102','135,250,221'];
  let response=null;
  function flash(policyIndex,time){
    // Keep the initial crest steady while a finger drags the slider.
    let start=time;
    if(response&&response.id===policyIndex&&time>=response.start&&time-response.last<.16)
      start=Math.max(response.start,time-.33);
    response={id:policyIndex,start,last:time};
  }
  function model(s,mode,time,print){
    const w=(s.y-2026)/1000,[a,n,t,l,c]=s.p.map(x=>x/100),end=ENDS[s.ending];
    const pop=bound((s.z[0]-65)/125,0,1.3),joy=s.z[1]/100,tech=s.z[2]/100,nature=s.z[3]/100,reserves=s.z[4]/100;
    let b={green:0,city:0,ice:0,cloud:0,aurora:0,ring:0,moon:0,mars:0,tower:0,ocean:0};
    for(let id of s.tech)b[TREE[id-1].fx]++;
    if(end)b[end.fx]+=10;
    const elapsed=response?(time-response.start)/1.8:-1;
    let hit=!print&&mode!=='home'&&elapsed>=0&&elapsed<1?response.id:-1;
    let beat=hit<0?0:Math.min(.7+2*elapsed,1)*(1-elapsed*elapsed)**2;
    const surge=i=>hit===i?beat:hit===5?beat*.32:0;
    const dawn=bound(w*10,0,1),first=dawn*(1-w);
    // Policy changes are visible straight away. History and discoveries leave a
    // second, lasting signature even after the sliders return to the middle.
    return {
      // World changes use the year, rotation uses only the visual clock.
      lon:125+w*220+time*1.19,hit,beat,phase:elapsed,joy,pop,dawn,
      green:bound(.045+.78*n+.56*(nature-.55)+.021*b.green+.22*surge(1)+.18*first*n,0,1.45),
      ice:bound(.8*n+.55*(nature-.5)+.036*b.ice,0,1.38),
      ocean:bound(.66-.51*n+.18*l+.038*b.ocean+.22*(.5-nature),.1,1.43),
      sea:bound(.1+.66*n+.44*(nature-.5)+.55*(reserves-.6)+.02*b.ocean,0,1.12),
      cloud:.22+.91*l+.024*b.cloud+.1*nature+.16*surge(3),
      city:.035+.49*a+.58*l+.53*pop+.025*b.city+.31*surge(0)+.45*surge(3),
      links:bound(1.12*a+.36*tech-.39+.2*w+.43*surge(0)+.27*first,0,1.5),
      tint:bound(1.46*a+.61*tech-.76,0,1),
      warmth:bound(.9*l+.56*joy-.45+.35*surge(3),0,1),
      aurora:bound(c*c*.96+.56*(joy-.44)+.047*b.aurora+.12*w+.4*surge(4),0,1.64),
      ring:w*(.13+.45*t+.23*tech)+.39*t*t+b.ring*.037+.17*surge(2)+first*(.065+.33*t),
      moon:w*(.1+.62*t)+.52*t*t*t+.042*b.moon+.27*surge(2)+first*(.13+.52*t),
      tower:w*(.34*a+.45*t)+.046*b.tower,mars:Math.max(0,w-.32)*t+.052*b.mars,
      future:w,art:c,space:t,prosperity:.32*joy+.38*tech+.3*reserves,
      growth:s.tech.length+(s.rec?.awards?.length||0),
      skyColor:[Math.floor(28+94*c*c+32*l),Math.floor(105+48*n+42*nature+55*l),255].join(',')
    }
  }
  // Project geographic waypoints with exactly the inverse camera rotation used
  // by the surface sampler. Connections disappear at the horizon.
  const routes=[[0,11],[11,34],[12,32],[34,38],[11,41],[39,30],[0,4],[0,30],[13,35],[8,16],[32,5],[0,43],[43,44],[43,27],[36,43],[46,26],[26,52],[27,29],[28,53],[48,52],[27,44],[26,25],[46,53],[27,45],[19,66],[21,64],[24,22],[62,22],[54,56],[61,63],[23,60],[63,66],[28,62],[53,63],[25,57],[62,64],[26,58],[28,61],[44,45],[45,29],[41,36],[28,51],[38,30],[3,8],[65,34],[56,60],[48,28],[11,14]];
  function connections(g,p,r,t){
    if(p.links<.09&&p.hit!==3)return;
    const center=p.lon*pi/180;
    const projected=hubs.map(([east,north])=>{
      const d=east*pi/180-center,lat=north*pi/180,u=Math.cos(lat)*Math.sin(d);
      const v=.37092*Math.cos(lat)*Math.cos(d)-.92866*Math.sin(lat);
      const z=.92866*Math.cos(lat)*Math.cos(d)+.37092*Math.sin(lat);
      const x=.98384*u+.17903*v,y=-.17903*u+.98384*v;
      return [x*r,y*r,z,bound(.66+.79*x+.594*y-.147*z,.08,1)];
    });
    g.save();
    const pale='91,224,255';
    const strength=bound(p.links-.08,0,1);
    for(let i=0;i<routes.length;i++){
      const [from,to]=routes[i], [x,y,z,night]=projected[from],[x1,y1,z1,dark]=projected[to];
      if(z<.01||z1<.01)continue;
      let fade=bound((Math.min(z,z1)-.01)*5,0,1)*Math.max(night,dark)*strength;
      fade*=bound((p.links-.08-lut[4100+i]*.73)*5,0,1);
      if(fade<.035)continue;
      const dx=x1-x,dy=y1-y,bow=(i%2?.175:-.175);
      const mx=(x+x1)*.5-dy*bow,my=(y+y1)*.5+dx*bow;
      g.globalAlpha=fade*.56;
      g.strokeStyle='#65dcff';g.lineWidth=Math.max(.7,r*.0034);
      g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(mx,my,x1,y1);g.stroke();
      g.globalAlpha=fade;
      let u=(t*.135+lut[731+i])%1,v=1-u;
      flare(g,x*v*v+mx*2*u*v+x1*u*u,y*v*v+my*2*u*v+y1*u*u,Math.max(1.35,r*.011),pale,.86);
      flare(g,x,y,Math.max(2.2,r*.019),pale,.88);
      flare(g,x1,y1,Math.max(1.7,r*.014),pale,.84);
    }
    if(p.hit===3){
      for(const [x,y,z,dark] of projected){
        if(z<.06)continue;
        g.globalAlpha=dark*p.beat;
        flare(g,x,y,r*.046,'255,126,145',.85);
      }
    }
    g.restore();
  }
  // Each new achievement or discovery contributes to the corona. The jeweled
  // stars on it grow in stable positions, so earlier milestones remain visible.
  function crown(g,p,r,t){
    const rank=Math.min(1,p.growth/135),lift=p.hit===4||p.hit===5?p.beat:0;
    const level=bound(rank*.52+p.future*.27+p.art**3*.43+lift*.21+.34*p.dawn,0,1);
    if(level<.006)return;
    g.save();g.rotate(.11*Math.sin(.065*t)-.13);
    const stars=Math.min(16,Math.floor(Math.sqrt(p.growth*.94))+Math.floor(p.art**3*5));
    const gold='255,195,93',mint='112,251,233';
    const size=Math.max(3.4,r*.033);
    for(let h=0;h<2;h++){
      let center=h*pi+.08,reach=(.18+level*1.24),radius=(1.095+.015*h)*r;
      let primary=h?mint:gold;
      const start=center-reach,end=center+reach;
      g.beginPath();g.arc(0,0,radius,start,end);
      let style=g.createLinearGradient(0,-r*1.11,0,r*1.11);
      style.addColorStop(0,'rgba('+primary+',0)');
      style.addColorStop(.5,'rgba('+primary+',.89)');
      style.addColorStop(1,'rgba('+primary+',0)');
      g.strokeStyle=style;g.globalAlpha=level*.16;g.lineWidth=r*.058;g.stroke();
      g.globalAlpha=level*.29;g.lineWidth=r*.019;g.stroke();
      g.globalAlpha=level*.81;g.lineWidth=Math.max(.82,r*.006);g.stroke();
      g.beginPath();g.arc(0,0,radius+r*.034,start+.13,end-.13);
      g.setLineDash([1,Math.max(3,r*.036)]);g.globalAlpha=level*.86;g.stroke();g.setLineDash([]);
      for(let i=h;i<stars;i+=2){
        const j=i>>1,angle=center+(.25+Math.floor(j/2)*.302)*(j%2===0?-1:1);
        const x=Math.cos(angle)*radius,y=Math.sin(angle)*radius;
        const z=size*(1.16+.18*Math.sin(i+t*.95)+.45*lift)*(j%3?.7:1.15);
        g.globalAlpha=bound(.22+.96*level+.21*p.art+.11*p.joy,0,1);
        flare(g,x,y,z*1.27,primary,.9);
        g.save();g.translate(x,y);g.rotate(.13-.11*Math.sin(.065*t));g.scale(z*.74,z);
        g.beginPath();g.moveTo(0,-1.28);g.quadraticCurveTo(.12,-.15,1.15,0);
        g.quadraticCurveTo(.12,.15,0,1.28);g.quadraticCurveTo(-.12,.15,-1.15,0);g.quadraticCurveTo(-.12,-.15,0,-1.28);
        g.fillStyle=h?'#adfff2':'#ffe083';g.fill();g.restore();
      }
    }
    g.restore();
  }
  function lunar(g,mr,p,t){
    glow(g,0,0,mr*2.35,'135,183,247',.36);
    g.drawImage(moon,-mr,-mr,mr*2,mr*2);
    const population=p.moon;
    if(population<.03)return;
    g.save();g.globalCompositeOperation='lighter';
    g.globalAlpha=bound(population*3,0,1);
    if(population>.11){
      g.globalAlpha=bound((population-.11)*2.5,0,1);
      glow(g,mr*.31,mr*.4,mr*1.03,'241,142,50',.68);
      for(let i=0;i<5;i++){
        let a=-.48+i*.54,dist=mr*(i%2?.61:.45);
        flare(g,Math.cos(a)*dist,Math.sin(a)*dist,mr*.145,'255,181,88');
      }
      g.globalAlpha=bound(population*3,0,1);
    }
    for(let i=0;i<Math.min(100,population*59);i++){
      let angle=(i*.382%1)*pi-.72,dist=Math.sqrt(lut[235+i])*.85;
      const x=Math.cos(angle)*dist*mr,y=Math.sin(angle)*dist*mr;
      if(i%8===0){
        flare(g,x,y,mr*.096,'255,202,113',.8);
      }else{
        dot(g,x,y,Math.max(.6,mr*(.013+.009*lut[50+i])),i%2?'#ffda84':'#9cefff');
      }
    }
    if(population>.43){
      const alpha=bound((population-.43)*1.4,0,.95),a=t*.16+.82;
      g.rotate(-.52);g.strokeStyle='#acdaff';g.lineWidth=Math.max(.74,mr*.02);
      g.globalAlpha=alpha*.81;g.beginPath();g.ellipse(0,0,mr*1.43,mr*.41,0,-.8,pi+.8);g.stroke();
      g.globalAlpha=alpha;
      if(Math.sin(a)>-.7)flare(g,Math.cos(a)*mr*1.43,Math.sin(a)*mr*.41,mr*.098,'255,210,150');
    }
    g.restore();
  }
  let journey=-1,flightLayer,viewport={x:0,y:0,r:0};
  function geometry(){return {...viewport}}
  function warp(progress){
    journey=Number.isFinite(progress)&&progress>=0?Math.min(1,progress):-1;
    if(journey<0)flightLayer=null;
  }
  function ease(x){x=bound(x,0,1);return x*x*(3-2*x)}
  // A short exposure of a star travelling from left to right. Generate the
  // tapered core and wide, soft diffraction once for each stellar color.
  const spectral=[[58,140,255],[66,209,255],[84,244,202],[148,109,255],[244,121,214],[255,174,87]];
  const trails=[];
  function streak(index){
    if(trails[index])return trails[index];
    const g=off(192,32),pixels=g.createImageData(192,32),d=pixels.data,col=spectral[index];
    for(let y=0,j=0;y<32;y++)for(let x=0;x<192;x++){
      let u=Math.min(1,x/172),v=(y-15.5)/(u*.85+.62);
      const head=Math.exp(-((x-172)**2)*.041);
      const tail=u**1.48*(x>172?head:1);
      const core=Math.exp(-v*v*.62);
      const halo=Math.exp(-Math.abs(v)*.35);
      const hot=(.17*tail+.48*head)*core;
      d[j++]=col[0]+(255-col[0])*hot;
      d[j++]=col[1]+(252-col[1])*hot;
      d[j++]=col[2]+(255-col[2])*hot;
      d[j++]=255*(tail*(.64*core+.23*halo)+head*.33*halo);
    }
    g.putImageData(pixels,0,0);
    return trails[index]=g.canvas;
  }
  // Stars are projected from three ranges of depth. A trail joins a star's
  // present position to its previous position in perspective, so nearby stars
  // move farther across the screen and grow longer than distant ones.
  function starFlight(g,x,y,r,w,h,quality,speed,front){
    const travel=journey-Math.sin(journey*TAU)/TAU;
    const scale=bound(Math.min(w,h)/480,.8,1.8);
    const count=front?[24,35,48][quality]:[276,387,493][quality];
    const sx=g.canvas.width/w,sy=g.canvas.height/h;
    const light=.94*speed;
    const vanishing=Math.max(r*.78,Math.min(w,h)*.13);
    g.save();g.globalCompositeOperation='lighter';
    for(let i=0;i<count;i++){
      const k=19000+(front?9300:0)+i*8;
      const near=front?2:(i%2),z=lut[k];
      const pace=.62+.48*near+.62*lut[k+1];
      const position=(z+travel*pace)%1,depth=1-.944*position;
      const bearing=i*2.399963+lut[k+2]*.22;
      const a=bearing+travel*(.14+.044*near);
      const dx=Math.cos(a),dy=Math.sin(a);
      const head=vanishing/depth;
      const exposure=.031+.052*near+.082*lut[k+3];
      const exit=vanishing/(depth+speed*exposure);
      const tail=Math.max(front?r*1.075:0,exit-1.1);
      if(head<=tail||x+dx*tail< -20||x+dx*tail>w+20||y+dy*tail< -20||y+dy*tail>h+20)continue;
      const tone=lut[k+4];
      // Wide streams of blue, mint and violet, interspersed with warm stars.
      const color=tone>.87?5:tone<.14?0:Math.sin(bearing*3+tone*1.4)>.17?(tone<.57?1:2):(tone<.67?3:4);
      const width=scale*(.46+.56*near+.88*lut[k+5])*(.75+.18/depth);
      const alpha=(.41+.58*lut[k+6])*ease((head-r*.76)/(.55*r+1))*ease((1-position)*17);
      const dim=1-.37*dy**6;
      if(alpha*dim<.052)continue;
      g.globalAlpha=light*alpha*dim;
      g.setTransform(sx*dx,sy*dy,-sx*dy,sy*dx,sx*x,sy*y);
      const length=head-tail;
      g.drawImage(streak(color),tail,-5.5*width,length*192/172,11*width);
      if(lut[k+7]>.848){
        flare(g,head,0,Math.min(7,width*2.1),spectral[color].join(','),.82);
        // A second, faint exposure gathers the light of the closest trails.
        const extended=front?length:Math.min(length*1.6,head);
        g.globalAlpha*=.16;
        g.drawImage(streak(color),head-extended,-15*width,extended*192/172,30*width);
      }
    }
    g.restore();
  }
  // The distant streaks and diffuse shafts share one lower-resolution layer,
  // leaving the globe, hardware and closest light trails crisp on HiDPI phones.
  function tunnel(g,cx,cy,r,w,h,quality,speed){
    const resolution=Math.min([.78,.94,1.05][quality],1060/Math.max(w,h));
    const width=Math.ceil(w*resolution),height=Math.ceil(h*resolution);
    if(!flightLayer||flightLayer.canvas.width!==width||flightLayer.canvas.height!==height)
      flightLayer=off(width,height);
    const layer=flightLayer,hue=.47*Math.sin(journey*TAU);
    layer.setTransform(width/w,0,0,height/h,0,0);
    layer.clearRect(0,0,w,h);layer.globalCompositeOperation='lighter';
    glow(layer,cx-r*.78,cy+r*hue,r*2.5,'42,138,239',speed*.53);
    glow(layer,cx+r*.76,cy-r*hue,r*2.34,'135,70,231',speed*.45);
    starFlight(layer,cx,cy,r,w,h,quality,speed,false);
    g.drawImage(layer.canvas,0,0,w,h);
  }
  function draw(s,mode,box,time,quality,zoom=1,force=false,print=null){
    const out=print||canvas,w=print?print.width:innerWidth,h=print?print.height:innerHeight,ratio=print?1:Math.min([1,1.5,2][quality],Math.max(1,devicePixelRatio));
    const t=time,fixed=mode==='play'||(!print&&journey>=0);
    const r=Math.min(box.width,box.height)*.5*(fixed?1:zoom);
    const cx=box.x+box.width/2+(fixed?0:Math.sin(t*.24)*1.8);
    const cy=box.y+box.height/2+(fixed?0:Math.sin(t*.39)*2.7);
    if(!print)viewport={x:cx,y:cy,r};
    const speed=print||journey<0?0:ease(journey*5.6)*ease((1-journey)*4.4);
    if(print||!space||out.width!==Math.round(w*ratio)||out.height!==Math.round(h*ratio)){
      out.width=Math.round(w*ratio);out.height=Math.round(h*ratio);
      let a=Math.min(1,860/Math.max(w,h));
      if(print&&photo&&photo.w===w&&photo.h===h){
        space=photo.space;sky=photo.sky;
      }else{
        space=galaxy(Math.ceil(w*a),Math.ceil(h*a));sky=stars(out.width,out.height);
        // Century comparisons reuse a single backdrop and identical starlight.
        if(print&&w*h<=450000)photo={w,h,space,sky};
      }
    }
    let p=model(s,mode,t,print),g=out.getContext("2d",{alpha:false});
    g.setTransform(out.width/w,0,0,out.height/h,0,0);g.globalCompositeOperation='source-over';
    const driftX=-15+Math.sin(t*.095)*12,driftY=-12+Math.cos(t*.11)*9;
    const push=.16*speed;
    g.drawImage(space,-9+Math.cos(t*.07)*5-push*cx,-10+Math.sin(t*.09)*6-push*cy,w*(1+push)+20,h*(1+push)+20);
    g.globalAlpha=1-speed*.59;
    g.drawImage(sky.image,driftX,driftY,w+30,h+24);
    g.globalAlpha=1;
    g.save();g.globalCompositeOperation='lighter';
    const starsVisible=Math.min(sky.twinkles.length,[23,39,60][quality]);
    for(let i=0;i<starsVisible;i++){
      const star=sky.twinkles[i],strength=.5+.5*Math.sin(star.phase+t*star.speed);
      flare(g,driftX+star.x*(w+30),driftY+star.y*(h+24),star.r*(.83+.44*strength),star.c,(.14+.62*strength)*(1-.7*speed));
    }
    if(speed>0)tunnel(g,cx,cy,r,w,h,quality,speed);
    g.restore();
    g.save();g.translate(cx,cy);
    const side=mode!=='home'&&cx<w*.46&&!print?cx:w-cx;
    let mx=Math.min(side*.796,r*1.36)+Math.sin(t*.13)*4,my=-r*.79+Math.sin(t*.12)*6;
    let mr=Math.min(r*(.169+.028*p.space+.03*p.dawn),side*.135);
    g.save();g.translate(mx,my);lunar(g,mr,p,t);
    g.restore();
    g.globalCompositeOperation='lighter';
    const atm=g.createRadialGradient(0,0,r*.99,0,0,r*1.58);
    for(let [a,k] of [[0,.57],[.026,.4],[.078,.24],[.21,.123],[.5,.043],[1,0]])atm.addColorStop(a,'rgba('+p.skyColor+','+k+')');
    dot(g,0,0,r*1.58,atm);
    glow(g,-r*.765,-r*.65,r*.98,'48,156,255',.64);
    crown(g,p,r,t);
    // Orbit paths are divided at their nodes. The planet masks their far half.
    const boost=p.hit===2?p.beat:p.hit===5?p.beat*.37:0;
    const ringColor=boost>.06?'192,160,255':'96,218,255';
    const density=bound(p.ring,0,1.66);
    const rings=[{a:1.41,b:.34+.156*p.space,tilt:-.32,fade:1}];
    if(density>.11)rings.push({a:1.352,b:.327+.13*p.space,tilt:-.32,fade:bound((density-.11)*5,0,1)});
    if(density>.34)rings.push({a:1.24,b:.51,tilt:.52,fade:bound((density-.34)*4.2,0,1)});
    if(density>.84)rings.push({a:1.19,b:.475,tilt:.52,fade:bound((density-.84)*3,0,1)});
    function orbits(near){
      g.save();g.globalCompositeOperation='source-over';
      rings.forEach(({a,b,tilt,fade},idx)=>{
        g.save();g.rotate(tilt);
        const pos=near?0:pi,alpha=(near?.24:.38)+Math.min(.37,density*.53)+.17*p.space;
        const col=idx>1?'255,197,119':idx===1?'109,255,228':ringColor;
        const base=Math.max(.8,r*(.0045+.0037*p.dawn)),glowStrength=bound(1.7*density+.4*boost,0,1);
        g.beginPath();g.ellipse(0,0,r*a,r*b,0,pos,pos+pi);
        g.globalAlpha=fade;
        if(idx%2===0){
          g.lineWidth=r*(.043+.042*boost);g.strokeStyle='rgba('+col+','+(.13*glowStrength)+')';g.stroke();
          g.lineWidth=base*3.3;g.strokeStyle='rgba('+col+','+(.35*glowStrength)+')';g.stroke();
        }
        g.strokeStyle='rgba('+col+','+alpha+')';
        g.lineWidth=base*(.94+boost*.46);g.stroke();
        if((idx===0||idx===2)&&density>.15){
          const build=bound((density-.15)*4,0,1);
          g.setLineDash([base*2,base*7,base*6,base*6,base*1.3,base*5]);
          g.lineDashOffset=-t*base*(idx===0?3.7:5);
          g.strokeStyle='rgba(230,249,255,'+(.78*build)+')';
          g.lineWidth=base*1.35;g.stroke();g.setLineDash([]);
        }
        const count=idx===0?3+Math.floor(density*12):idx===2?2+Math.floor(density*5):0;
        for(let j=0;j<count;j++){
          // Adding a satellite never changes the position of the earlier ones.
          let phi=(j*2.399963+2.54+idx*2.06-t*(.046+.016*idx))%TAU;
          if(phi<0)phi+=TAU;
          if((phi<pi)!==near)continue;
          const x=Math.cos(phi)*r*a,y=Math.sin(phi)*r*b;
          const rot=Math.atan2(b*Math.cos(phi),-a*Math.sin(phi));
          if(!idx&&!j){
            satellite(g,x,y,Math.max(27,r*(.19+.135*p.space+.036*boost)),-.13+.19*Math.sin(t*.37));
          }else if((idx===0&&j===3&&p.space>.59)||(idx===2&&j===0&&p.space>.56)){
            satellite(g,x,y,Math.max(17,r*(.116+.054*density)),rot+.32);
          }else if(j>=3||idx){
            const size=Math.max(3.8,(.025+.019*density)*r)*(near?1:.86);
            g.save();g.translate(x,y);g.rotate(rot);
            g.fillStyle='#305479';g.fillRect(-size,-size*.2,size*2,size*.44);
            g.fillStyle='#c7f1ff';g.fillRect(-size,-size*.19,size*2,size*.14);
            g.fillStyle=j%3?'#60b1d4':'#9b90d6';g.fillRect(-size*.56,-size*.35,size*.96,size*.71);
            g.fillStyle='#fff2bb';
            for(let k=-2;k<=2;k++)g.fillRect(k*size*.32,-size*.15,size*.11,size*.18);
            if(j%3===0){
              g.fillStyle='#c3ecff';g.fillRect(-size*.29,-size*.61,size*.42,size*.39);
              g.fillStyle='#fcd580';g.fillRect(-size*.16,-size*.9,size*.1,size*.31);
            }
            flare(g,0,-size*.37,1.38+size*.21+boost,j%2?'255,197,102':'129,255,245',.92);
            g.restore();
          }else flare(g,x,y,2.55,'151,220,255');
        }
        if(idx===0||idx===2){
          const trains=1+Math.floor(density*3.7);
          g.globalCompositeOperation='lighter';
          for(let j=0;j<trains;j++){
            let phi=(t*.105+j*2.34+.77+idx)%TAU;
            if((phi<pi)!==near)continue;
            const x=Math.cos(phi)*r*a,y=Math.sin(phi)*r*b;
            const factor=bound((density-.09)*2.3,0,1)*(.56+.44*p.prosperity);
            flare(g,x,y,Math.max(2.35,r*.023)*(1+boost*.66),col,factor);
          }
        }
        g.restore();
      });
      g.restore();
    }
    orbits(false);
    for(let i=0;i<Math.min(10,Math.floor(8*p.tower));i++){
      const a=i*2.41-.5,k=1.103+.134*lut[i];
      const span=r*(k-1),unit=Math.max(1,r/153);
      g.save();g.translate(Math.cos(a)*r,Math.sin(a)*r);g.rotate(a);
      g.globalCompositeOperation='source-over';
      g.lineWidth=.83*unit;g.strokeStyle='rgba(129,221,255,.89)';g.beginPath();g.moveTo(-1,0);g.lineTo(span,0);g.stroke();
      g.fillStyle='#5279ae';g.fillRect(span-unit,-r*.044,unit*1.8,r*.088);
      g.fillStyle='#c9eaff';g.fillRect(span-unit*1.18,-r*.044,unit*.76,r*.088);
      g.fillStyle='#ffdc96';g.fillRect(span-unit*1.7,-2*unit,unit*3.4,4*unit);
      flare(g,span,0,2.3*unit,'150,255,245');
      flare(g,span*(.5+.41*Math.sin(t*.83+i*3.81)),0,1.6*unit,'255,207,132');
      g.restore();
    }
    g.globalCompositeOperation='source-over';
    const n=Math.round(Math.min([342,512,760][quality],Math.min(box.width,box.height)*[.92,1.33,1.78][quality]+6));
    const key=[n,s.y,...s.p,...s.z,s.tech.length,s.ending,p.hit,Math.floor(t*[10,15,20][quality])].join(',');
    if(force||key!==lastKey){sphere(p,t,n);lastKey=key}
    g.drawImage(globe.canvas,-r,-r,r*2,r*2);
    g.globalCompositeOperation='lighter';
    let halo=g.createLinearGradient(-r*.79,-r*.6,r*.79,r*.6);
    halo.addColorStop(0,'rgba(184,248,255,.97)');halo.addColorStop(.51,'rgba(87,169,255,.68)');halo.addColorStop(1,'rgba(70,154,255,.2)');
    g.strokeStyle=halo;g.lineWidth=Math.max(1,r*.0075);g.beginPath();g.arc(0,0,r,0,TAU);g.stroke();
    const sx=-.822*r,sy=-.569*r;
    glow(g,sx,sy,r*.37,'94,187,255',.69);flare(g,sx,sy,r*.082,'185,239,255',.92);
    g.save();g.translate(sx,sy);g.scale(1,.029);glow(g,0,0,r*.77,'107,196,255',.79);g.restore();
    connections(g,p,r,t);
    orbits(true);
    for(let i=0;i<Math.floor(p.mars*5);i++){
      let a=(1.8+i*.61)*r;
      g.beginPath();g.moveTo(.86*r,-.5*r);
      g.quadraticCurveTo(r*1.34,-.55*r-i*r*.17,a*2,-r*.8-i*r*.33);
      g.lineWidth=.92;g.strokeStyle='rgba(255,185,136,.54)';g.stroke();
      let u=(t*.079+i*.45)%1;
      flare(g,(1-u)**2*.86*r+2*(1-u)*u*1.34*r+u*u*2*a,-r*((1-u)**2*.5+2*(1-u)*u*(.55+i*.17)+u*u*(.8+i*.33)),2.7,'255,176,130')
    }
    g.restore();
    g.globalCompositeOperation='lighter';
    if(speed>0)starFlight(g,cx,cy,r,w,h,quality,speed,true);
    for(let i=0;i<35;i++){
      let x=(lut[i]*w+t*(2+lut[200+i]*7))%w,y=lut[i+60]*h+Math.cos(i+t*.22)*9;
      glow(g,x,y,2+lut[i+600]*5,'143,209,255',.1+lut[i+233]*.36);
    }
    g.globalCompositeOperation='source-over'
  }
  init();moon=makeMoon();
  function portrait(s,t=0,w=1080,h=820,size=604){
    const target=off(w,h).canvas;
    const last=[space,sky,seed];
    seed=73952;
    draw(s,'end',{x:(w-size)/2,y:(h-size)/2-8,width:size,height:size},t,2,1,true,target);
    [space,sky,seed]=last;
    return target
  }
  return {draw,portrait,flash,warp,geometry}
}
