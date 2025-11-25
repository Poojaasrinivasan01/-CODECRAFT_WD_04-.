let words = ["Web Developer", "Designer", "Programmer"];
let i = 0, j = 0, current = "", isDeleting = false;
function type(){
current = words[i];
document.querySelector(".typing").innerText =
isDeleting ? current.slice(0, j--) : current.slice(0, j++);
if(j === current.length+1){ isDeleting = true; }
if(j === 0 && isDeleting){
isDeleting = false; i = (i+1) % words.length;
}
setTimeout(type, 120);
}
type();