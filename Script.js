var addbtn=document.getElementById("add-popup-button")
var popbox=document.querySelector(".popup-box")
var popoverlay=document.querySelector(".popup-overlay")

addbtn.addEventListener("click",function(){
  popbox.style.display="block"
  popoverlay.style.display="block"
})

var cancelbtn=document.getElementById("cancel-popup")

cancelbtn.addEventListener("click",function(){
  event.preventDefault()
  popbox.style.display="none"
  popoverlay.style.display="none"
})

var authorname=document.getElementById("book-author-input")
var booktitle=document.getElementById("book-title-input")
var summary=document.getElementById("summary-input")
var bookcontainer=document.querySelector(".book-container")
var container=document.querySelector(".container")
var addbook=document.getElementById("add-book")

addbook.addEventListener("click",function(event){
  event.preventDefault()
  var div=document.createElement("div")
  div.setAttribute("class","book-container")
div.innerHTML=`<h2>${booktitle.value}</h2>
<h4>${authorname.value}</h4>
<p>${summary.value}</p>
<button onclick="deletebook(event)">Delete</button>`
container.append(div)
popbox.style.display="none"
  popoverlay.style.display="none"
})

function deletebook()
{
  event.target.parentElement.remove()
}
