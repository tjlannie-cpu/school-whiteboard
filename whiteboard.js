
const canvas = document.getElementById('board')
const ctx = canvas.getContext('2d')

let drawing=false
let pages=[canvas.toDataURL()]
let currentPage=0

canvas.addEventListener('mousedown',()=>drawing=true)
canvas.addEventListener('mouseup',()=>drawing=false)
canvas.addEventListener('mousemove',draw)

function draw(e){
 if(!drawing) return
 ctx.lineWidth=3
 ctx.lineCap="round"
 ctx.strokeStyle="black"

 ctx.lineTo(e.offsetX,e.offsetY)
 ctx.stroke()

 ctx.beginPath()
 ctx.moveTo(e.offsetX,e.offsetY)
}

function clearBoard(){
 ctx.clearRect(0,0,canvas.width,canvas.height)
}

function savePage(){
 pages[currentPage]=canvas.toDataURL()
}

function loadPage(i){

 let img=new Image()
 img.src=pages[i]

 img.onload=()=>{
 ctx.clearRect(0,0,canvas.width,canvas.height)
 ctx.drawImage(img,0,0)
 }
}

function addPage(){

 savePage()

 pages.push("")

 currentPage=pages.length-1

 ctx.clearRect(0,0,canvas.width,canvas.height)

 renderPages()
}

function switchPage(i){

 savePage()

 currentPage=i

 loadPage(i)
}

function renderPages(){

 const box=document.getElementById("pages")

 box.innerHTML=""

 pages.forEach((p,i)=>{

 const btn=document.createElement("button")

 btn.innerText="頁"+(i+1)

 btn.onclick=()=>switchPage(i)

 box.appendChild(btn)

 })

}

function downloadPage(){

 const link=document.createElement("a")

 link.download="whiteboard_page_"+(currentPage+1)+".png"

 link.href=canvas.toDataURL()

 link.click()
}

function exportAll(){

 savePage()

 pages.forEach((p,i)=>{

 const link=document.createElement("a")

 link.download="whiteboard_page_"+(i+1)+".png"

 link.href=p

 link.click()

 })

}

function generateQR(){

 const url=window.location.href

 const qr="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data="+encodeURIComponent(url)

 document.getElementById("qrimg").src=qr

}

renderPages()

generateQR()
