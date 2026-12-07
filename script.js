const para=document.querySelector("#counter");
const btn=document.querySelector("#incrementBtn");
let count=0;
btn.addEventListener("click",()=>{
	alert(count);
	count+=1;
	para.textContent=count;
})