// Small technical diagrams for the article index, drawn at device resolution.
window.drawNoteArtwork = function (canvas, category, ink, label) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const w = 176, h = 116
  const scale = Math.min(window.devicePixelRatio || 1, 3) * 1.3
  canvas.width = w * scale
  canvas.height = h * scale
  ctx.scale(canvas.width / w, canvas.height / h)
  const shade = (alpha) => ink + alpha
  const line = (points, color, width = 1) => {
    ctx.beginPath()
    points.forEach(([x,y], i) => i ? ctx.lineTo(x,y) : ctx.moveTo(x,y))
    ctx.strokeStyle = color
    ctx.lineWidth = width
    ctx.stroke()
  }
  const shape = (points, fill, stroke = ink) => {
    ctx.beginPath()
    points.forEach(([x,y], i) => i ? ctx.lineTo(x,y) : ctx.moveTo(x,y))
    ctx.closePath()
    ctx.fillStyle = fill
    ctx.fill()
    ctx.lineWidth = 1
    ctx.strokeStyle = stroke
    ctx.stroke()
  }
  const ellipse = (x,y,rx,ry,color,fill) => {
    ctx.beginPath()
    ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2)
    if (fill) { ctx.fillStyle = fill; ctx.fill() }
    ctx.strokeStyle = color
    ctx.lineWidth = 1
    ctx.stroke()
  }
  ctx.fillStyle = '#0c141c'
  ctx.fillRect(0,0,w,h)
  const bg = ctx.createLinearGradient(0,h,w,0)
  bg.addColorStop(0,shade('13')); bg.addColorStop(.58,shade('35')); bg.addColorStop(1,shade('17'))
  ctx.fillStyle = bg; ctx.fillRect(0,0,w,h)
  for (let i=-h; i<w+h; i+=13) {
    line([[i,0],[i+h*1.7,h]],shade('17'),.6)
    line([[i,0],[i-h*1.7,h]],shade('17'),.6)
  }
  for (let x=5;x<w;x+=13) for(let y=5;y<h;y+=13) {
    ctx.fillStyle = shade('2b'); ctx.fillRect(x,y,1,1)
  }
  if (category === 'database') {
    for (let i=0;i<3;i++) {
      const y=65-16*i, x=89
      const body = ctx.createLinearGradient(x-33,y,x+33,y)
      body.addColorStop(0,'#1d343b'); body.addColorStop(.36,'#548d89'); body.addColorStop(1,'#1d383f')
      ctx.beginPath(); ctx.moveTo(x-34,y); ctx.lineTo(x-34,y+12)
      ctx.bezierCurveTo(x-34,y+28,x+34,y+28,x+34,y+12);ctx.lineTo(x+34,y)
      ctx.fillStyle=body;ctx.fill();ctx.strokeStyle=ink;ctx.lineWidth=1.15;ctx.stroke()
      ellipse(x,y,34,10.5,ink,'#345854')
      for(let t=-27;t<31;t+=4) {
        const a=10.5*Math.sqrt(1-(t/34)**2)
        line([[x+t,y+a+1],[x+t,y+a+10]],shade('42'),.7)
      }
    }
    ellipse(89,33,26,6.5,shade('8c'))
    line([[125,56],[139,48],[151,48]],shade('a6'))
    ellipse(153,48,2,2,ink)
    line([[54,75],[38,85],[23,85]],shade('7a'))
  } else if (category === 'java' || category === 'netty' || category === 'mq') {
    const pts=[[23,67],[57,45],[79,69],[99,38],[131,59],[152,43],[94,86],[42,85]]
    const edges=[[0,1],[1,2],[2,3],[3,4],[4,5],[2,4],[2,6],[6,4],[0,7],[7,2],[1,3]]
    edges.forEach(([a,b],i)=>{
      const p=pts[a],q=pts[b]
      line([p,[p[0]+(q[0]-p[0])/2,p[1]],q],shade(i%3?'b8':'70'),1.2)
    })
    pts.forEach(([x,y],i)=>{
      ellipse(x,y,i===2?10:6,i===2?10:6,shade('41'),shade('12'))
      ellipse(x,y,i===2?5:3,i===2?5:3,ink,'#342c49')
      ctx.fillStyle=ink;ctx.fillRect(x-1,y-1,2,2)
    })
  } else if (['cache','spring','algorithm'].includes(category)) {
    for(let i=0;i<3;i++){
      const y=69-i*16
      shape([[46,y],[88,y-19],[130,y],[88,y+20]],'#42392e',shade('dd'))
      shape([[46,y],[88,y+20],[88,y+24],[46,y+4]],'#574433',shade('bb'))
      shape([[88,y+20],[130,y],[130,y+4],[88,y+24]],'#302b27',shade('bb'))
      for(let j=1;j<6;j++){
        const t=j/6
        line([[46+42*t,y-19*t],[88+42*t,y+20-20*t]],shade('77'),.7)
        line([[88+42*t,y-19+19*t],[46+42*t,y+20*t]],shade('77'),.7)
      }
    }
  } else {
    for(let i=0;i<5;i++){
      ctx.save();ctx.translate(87,55);ctx.rotate(i*.4-.75)
      ellipse(0,0,45,17,shade('88'));ctx.restore()
    }
    ellipse(88,55,7,7,ink,shade('77'))
    for(let i=0;i<4;i++) ellipse(42+i*26,32+(i%2)*43,2,2,ink,ink)
  }
  ctx.fillStyle = shade('bc');ctx.font='6px Menlo, monospace';ctx.fillText(label,9,13)
  line([[w-18,10],[w-9,10],[w-9,19]],shade('70'),.7)
  line([[9,h-18],[9,h-9],[18,h-9]],shade('70'),.7)
  for(let i=0;i<9;i++) line([[w-40+i*3,h-9],[w-40+i*3,h-(i%3?11:14)]],shade('a0'),.65)
}
