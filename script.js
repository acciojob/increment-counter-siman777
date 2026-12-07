let counter=0;
const para=document.querySelector("#counter");
const btn=document.querySelector("#incrementBtn");
btn.addEventListener("click",(counter)=>{
	alert(counter);
	counter+=1;
	para.innerHTML="<p>counter</p>"
	return;
})