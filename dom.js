let h1 = document.createElement("h1")
h1.innerText="pavan kalyan"
document.body.append(h1)
let para = document.createElement("p")
para.innerHTML="welcome to python "
document.body.append(para)
let ul = document.createElement("ul")
let li1 = document.createElement("li")
let li2 = document.createElement("li")
let li3 = document.createElement("li")
li1.innerText="vasu"
li2.innerText="kalyan"
li3.innerText="vasukalyan"
ul.appendChild(li1)
ul.appendChild(li2)
ul.appendChild(li3)
document.body.append(ul)

let table = document.createElement("teble")
let tr1=document.createElement("tr")
let tr2=document.createElement("tr")
let tr3=document.createElement("tr")
let tr4=document.createElement("tr")

let tr11= document.createElement("th")
let tr12= document.createElement("th")
let tr13= document.createElement("th")
let tr14 = document.createElement("th")

tr11.innerText="time/day"
tr12.innerText="10:00"
tr13.innerText="12:00"
tr14.innerHTML="vasukalyan"

let tr21= document.createElement("td")
let tr22= document.createElement("td")
let tr23= document.createElement("td")

tr21.innerText="mon"
tr22.innerText="HTML"
tr23.innerText="CSS"

let tr31= document.createElement("td")
let tr32= document.createElement("td")
let tr33= document.createElement("td")

tr33.innerText="react"
tr32.innerText="js"
tr31.innerText="tus"

let tr41= document.createElement("td")
let tr42= document.createElement("td")
let tr43= document.createElement("td")

tr41.innerText="wed"
tr42.innerText="mangoDB"
tr43.innerText="Node js"

tr1.appendChild(tr11)
tr1.appendChild(tr12)
tr1.appendChild(tr13)
// tr1.appendChild(tr14)

tr2.appendChild(tr21)
tr2.appendChild(tr22)
tr2.appendChild(tr23)

tr3.appendChild(tr31)
tr3.appendChild(tr32)
tr3.appendChild(tr33)

tr4.appendChild(tr41)
tr4.appendChild(tr42)
tr4.appendChild(tr43)

table.appendChild(tr1)
table.appendChild(tr2)
table.appendChild(tr3)
table.appendChild(tr4)

document.body.append(table)
table.style.color="red"
table.style.height = "300px"
table.style.width = "400px"
table.style.backgroundColor= "yellow"
table.style.border="2px dotted black"
