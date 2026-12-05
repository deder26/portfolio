/* The artwork uses logical coordinates so it stays sharp at every screen size. */
function drawArtwork(canvas, width, height, paint) {
  const scale = Math.min(3, Math.max(1.5, window.devicePixelRatio || 1));
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.scale(scale, scale);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  function path(points, fill, stroke, weight = 1) {
    ctx.beginPath();
    points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    if (fill) { ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = weight; ctx.stroke(); }
  }
  function dot(x,y,r,color) {
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill();
  }
  function textAt(label,x,y,color,size=10) {
    ctx.font = size + "px Consolas, monospace";
    ctx.fillStyle = color; ctx.fillText(label,x,y);
  }
  paint({ctx,path,dot,textAt,width,height});
}

function architecture({ctx,path,dot,textAt,width,height}) {
  const origin = [286, 318];
  const iso = (x,y,z) => [origin[0]+x-y, origin[1]+(x+y)*.43-z];
  const plane = (points,z,fill,stroke,weight) => path(points.map(([x,y])=>iso(x,y,z)),fill,stroke,weight);
  const square = (r,z,fill,stroke,weight) => plane([[-r,-r],[r,-r],[r,r],[-r,r],[-r,-r]],z,fill,stroke,weight);
  const line = (points,z,color,weight) => plane(points,z,null,color,weight);
  const contour = (x,y,w,h,z,fill,stroke) => plane([[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]],z,fill,stroke);
  const glow=ctx.createRadialGradient(280,220,10,280,220,230);
  glow.addColorStop(0,"#32455866"); glow.addColorStop(1,"#32455800");
  ctx.fillStyle=glow;ctx.fillRect(0,0,width,height);

  for(let x=16;x<width;x+=16) for(let y=14;y<height;y+=16) dot(x,y,.65,"#b1bdc13d");
  for(let n=-210;n<=210;n+=26) {
    line([[-155,n],[155,n]],-25,"#72889d20"); line([[n,-155],[n,155]],-25,"#72889d20");
  }
  for(const [x,y] of [[20,22],[578,22],[20,403],[578,403]]) {
    path([[x-4,y],[x+4,y]],null,"#8c9ca877");
    path([[x,y-4],[x,y+4]],null,"#8c9ca877");
  }

  function slab(r,z,thick,top,left,right,edge) {
    path([iso(-r,r,z),iso(r,r,z),iso(r,r,z-thick),iso(-r,r,z-thick)],left,edge);
    path([iso(r,r,z),iso(r,-r,z),iso(r,-r,z-thick),iso(r,r,z-thick)],right,edge);
    square(r,z,top,edge,1.3);
  }
  function bolts(r,z,color) {
    for(const x of [-r,r]) for(const y of [-r,r]) {
      const [a,b]=iso(x,y,z);
      ctx.beginPath();ctx.ellipse(a,b,2.5,1.25,0,0,Math.PI*2);
      ctx.fillStyle=color;ctx.fill();
    }
  }
  // Assembly guides join corresponding corners of each plate.
  ctx.setLineDash([3,5]);
  for(const x of [-80,80]) for(const y of [-80,80]) path([iso(x,y,-16),iso(x,y,217)],null,"#b9cddd73");
  ctx.setLineDash([]);
  slab(89,22,13,"#334656","#1c2a38","#273644","#a8b9c4");
  square(83,22,null,"#8c9fae");
  for(let n=-60;n<=60;n+=15) {
    line([[-70,n],[-38,n],[-25,n-10],[22,n-10],[38,n],[70,n]],22,"#7e94a0",.8);
    for(const x of [-69,69])dot(...iso(x,n,22),1.4,"#c2cdd3");
  }
  bolts(78,22,"#e2eaf0");

  slab(88,94,9,"#e88658","#a7472d","#bd5935","#ffb38a");
  square(80,94,null,"#763a28");
  for(let n=-60;n<=60;n+=10) {
    line([[-73,n],[-45,n],[-34,n*.65],[-21,n*.65]],94,"#86503a",1);
    line([[73,n],[47,n],[34,n*.65],[21,n*.65]],94,"#86503a",1);
  }
  contour(-28,-27,56,54,94,"#ea9a70","#8d4931");
  contour(-21,-20,42,40,94,"#ba653f","#7e432e");bolts(74,94,"#793d29");
  slab(87,166,10,"#2b3e4d","#20303c","#354b59","#b2c4cc");
  square(80,166,null,"#899ca8");
  for(let n=-66;n<=66;n+=10) {
    line([[-72,n],[-45,n],[-32,n*.62]],166,"#8ea4b0",.8);
    line([[72,n],[45,n],[32,n*.62]],166,"#8ea4b0",.8);
    line([[n,-71],[n,-54],[n*.63,-32]],166,"#8095a2",.8);
    line([[n,71],[n,54],[n*.63,32]],166,"#8095a2",.8);
  }
  slab(32,176,10,"#536c7a","#354955","#344955","#bdcbd1");
  square(26,176,null,"#a7b7bf");
  for(let n=-15;n<=15;n+=7)line([[-15,n],[16,n]],176,"#ced8da",1);
  bolts(75,166,"#d3dfe5");
  // A fine transparent lid lets the reader see the circuitry below.
  slab(77,224,3,"#7797aa22","#7893a52b","#91a8b235","#a1b7c2bb");
  square(70,224,null,"#91a5b56b");
  const labels=[
    {start:iso(67,-61,224),end:[482,65],name:"DOCUMENTS"},
    {start:iso(72,-62,94),end:[499,190],name:"SERVICES"},
    {start:iso(73,-56,22),end:[480,305],name:"STORAGE"}
  ];
  for(const {start,end,name} of labels){
    path([start,[end[0]-14,start[1]],end,[end[0]+11,end[1]]],null,"#9aa8b1");
    dot(...start,2.5,"#ff8d64");textAt(name,end[0]+16,end[1]+3,"#c4cfd6",11);
  }
}

const colors = [
  ["#e9d4c8","#a96143","#f6e7db","#9a4f32"],
  ["#cbdcd7","#436f65","#e4eee8","#406e60"],
  ["#d3deea","#506e91","#eef4f8","#4d6c8e"],
  ["#ded7e7","#715c84","#f3edf5","#6d577e"],
  ["#d9dfca","#677844","#f1f3e7","#667b49"]
];
function projectArt(canvas,index) {
  drawArtwork(canvas,420,210,({ctx,path,dot,textAt})=>{
    const [base,line,light,shadow]=colors[index];
    ctx.fillStyle=base;ctx.fillRect(0,0,420,210);
    for(let x=8;x<420;x+=12)for(let y=7;y<210;y+=12)dot(x,y,.7,line+"67");
    const point=(x,y,z=0)=>[209+x-y,120+(x+y)*.43-z];
    const shape=(coords,z,fill,edge=line)=>path(coords.map(([x,y])=>point(x,y,z)),fill,edge,1.2);
    const rect=(x,y,w,h,z,fill,edge=line)=>shape([[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]],z,fill,edge);
    function box(x,y,w,h,z,depth){
      path([point(x,y+h,z),point(x+w,y+h,z),point(x+w,y+h,z-depth),point(x,y+h,z-depth)],shadow,line);
      path([point(x+w,y,z),point(x+w,y+h,z),point(x+w,y+h,z-depth),point(x+w,y,z-depth)],base,line);
      rect(x,y,w,h,z,light);
    }
    if(index===0){
      for(const z of [0,8,16])box(-55,-64,110,128,z,3);
      rect(-43,-50,20,16,16,shadow);for(let y=-47;y<-23;y+=7)rect(-13,y,46,1,16,line);
      for(let y=-12;y<44;y+=9)rect(-41,y,y===33?43:78,1,16,line);
      shape([[-66,6],[66,6],[66,19],[-66,19]],18,"#f1764678","#b15b38");
    }else if(index===1){
      for(const points of [[[-50,-26],[-50,21],[-87,21]],[[-50,-26],[42,-26],[42,19]],[[-4,45],[42,45],[42,19]]])shape(points,0,null);
      for(const [x,y,z,w] of [[-65,-40,45,38],[28,11,26,30],[-22,33,18,28],[-96,15,14,19]]){
        box(x,y,w,w,z,z);rect(x+w*.38,y,w*.23,w,z,base);
      }
    }else if(index===2){
      for(const cy of [140,115,90]){
        ctx.fillStyle=shadow;ctx.strokeStyle=line;ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(210,cy+12,70,24,0,0,Math.PI);ctx.lineTo(140,cy);ctx.ellipse(210,cy,70,24,0,Math.PI,Math.PI*2);ctx.closePath();ctx.fill();ctx.stroke();
        ctx.beginPath();ctx.ellipse(210,cy,70,24,0,0,2*Math.PI);ctx.fillStyle=light;ctx.fill();ctx.stroke();
        dot(252,cy+23,2,light);dot(260,cy+21,2,light);
      }
    }else{
      for(const [x,y,h] of [[95,65,89],[127,47,98]]){ctx.fillStyle=light;ctx.fillRect(x,y,179,h);ctx.strokeStyle=line;ctx.strokeRect(x,y,179,h);}
      path([[128,64],[305,64]],null,line);for(let i=0;i<3;i++)dot(137+7*i,56,1.7,line);
      if(index===3){textAt("日本語",147,101,line,24);textAt("READING / MEANING",148,125,shadow,11);}
      else{for(let i=0;i<5;i++){ctx.fillStyle=i%2===0?shadow:base;ctx.fillRect(147+i*24,124-i*7,15,10+i*7);}path([[142,135],[281,135]],null,line);}
    }
  });
}
drawArtwork(document.getElementById("architecture"),600,424,architecture);
