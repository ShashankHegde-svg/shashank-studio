/* A ring of rounded rectangular fins. Each one turns in its own local
   cross-section as it travels around the ring. Draw far fins first. */
function makeSculpture(canvas) {
  const ctx=canvas.getContext('2d');
  const tau=2*Math.PI,{sin,cos,pow,sign,abs}=Math;
  const palettes=[
    ['#ffb370','#ff4a15','#e52b08','#861402','#340e07'],
    ['#d2feec','#7dfbce','#2fcba8','#177c79','#07242d'],
    ['#ffbcfa','#b796ff','#9660ed','#5a2ab9','#240a58']
  ];
  const contour=Array.from({length:40},(_,j)=>{
    const a=j*tau/40, round=x=>sign(x)*pow(abs(x),.4);
    return [round(cos(a)),round(sin(a))];
  });
  const sections=Array.from({length:144},(_,j)=>{
    const a=tau*j/144;
    return {a,c:cos(a),s:sin(a),points:new Float32Array(contour.length*2)};
  });
  let x=0,y=0,angle=0,clock=0,energy=0,boost=0;
  return {
    spin(){boost+=1.1},
    draw(dt,dx,dy,theme,progress){
      if(!ctx)return;
      const size=Math.max(1,Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2)));
      if(canvas.width!==size)canvas.width=canvas.height=size;
      const palette=palettes[theme],smooth=1-Math.exp(-dt*5);
      x+=(dx-x)*smooth;y+=(dy-y)*smooth;
      energy+=(boost-energy)*smooth;
      clock+=dt;
      angle+=dt*.205;
      const spin=angle+energy+1.9*(1-progress);
      const pitch=.70+.14*sin(clock*.57)-y*.39;
      const cp=cos(pitch),sp=sin(pitch);
      const roll=-.48+.082*sin(clock*.43)+x*.42;
      const cr=cos(roll),sr=sin(roll);
      ctx.clearRect(0,0,size,size);
      ctx.save();
      ctx.translate(size/2,size/2);ctx.scale(size/3.96,size/3.96);
      for(const fin of sections) {
        const {a,c,s,points}=fin;
        const beta=1.5*a+spin,ca=cos(beta),sa=sin(beta);
        const bend=.16*sin(3*a+spin*1.5);
        const radius=1.105+.066*sin(2*a+spin);
        const wide=.555+.055*sin(a*3+spin);
        const lift=.28+.03*cos(a*3+spin);
        fin.z=radius*s*sp+bend*cp;
        fin.light=(.5+.5*cos(a+.93+spin*.08));
        const entrance=Math.max(.004,Math.min(1,(progress*1.55-a/tau*.54)*2.15));
        for(let j=0;j<contour.length;j++){
          const uv=contour[j],u=uv[0]*wide*entrance,v=uv[1]*lift*entrance;
          const r=radius+u*ca-v*sa;
          const h=bend+u*sa+v*ca;
          const X=c*r,Y=s*r*cp-h*sp,Z=s*r*sp+h*cp;
          const k=(.72+progress*.28)*7.9/(7.9-Z*.66);
          points[2*j]=(cr*X-sr*Y)*k;
          points[2*j+1]=(sr*X+cr*Y)*k;
        }
      }
      sections.sort((a,b)=>a.z-b.z);
      ctx.lineJoin='round';
      for(const fin of sections){
        const p=fin.points;
        ctx.beginPath();ctx.moveTo(p[0],p[1]);
        for(let i=2;i<p.length;i+=2)ctx.lineTo(p[i],p[i+1]);
        ctx.closePath();
        const g=ctx.createLinearGradient(p[24],p[25],p[64],p[65]);
        g.addColorStop(0,palette[0]);
        g.addColorStop(.14,palette[1]);
        g.addColorStop(.48+.27*fin.light,palette[2]);
        g.addColorStop(.96,palette[3]);
        g.addColorStop(1,palette[1]);
        ctx.fillStyle=g;ctx.fill();
        ctx.strokeStyle=palette[4];
        ctx.lineWidth=.006+(1-fin.light)*.005;
        ctx.stroke();
        ctx.lineWidth=.0021;
        ctx.strokeStyle=palette[1];ctx.stroke();
      }
      ctx.restore();
    }
  };
}
