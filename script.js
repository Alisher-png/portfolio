const text = ["Web Developer","Frontend Developer","JavaScript Developer"]

let i = 0
let j = 0
let current = ""
let isDeleting = false

function type(){

current = text[i]

if(isDeleting){
j--
}else{
j++
}

document.getElementById("typing").textContent = current.substring(0,j)

if(!isDeleting && j === current.length){
isDeleting = true
setTimeout(type,1000)
return
}

if(isDeleting && j === 0){
isDeleting = false
i++
if(i === text.length){
i = 0
}
}

setTimeout(type,100)
}

type()


function scrollProjects(){
document.getElementById("projects").scrollIntoView({
behavior:"smooth"
})
}


function filterProject(type){

let projects = document.querySelectorAll(".project")

projects.forEach(p=>{

if(type==="all"){
p.style.display="block"
}

else if(p.classList.contains(type)){
p.style.display="block"
}

else{
p.style.display="none"
}

})

}