const para=document.querySelector("#counter");
const btn=document.querySelector("#incrementBtn");
let count=0;
btn.addEventListener("click",(count)=>{
	alert(count);
	counter+=1;
	para.textContent=count;
	return;
})