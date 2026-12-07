let counter=0;
const para=document.querySelector("#counter");
const btn=document.querySelector("#incrementBtn");
btn.addEventListerner("click",(counter)=>{
	alert(couner);
	para.innerHTML="<p>{counter+1}</p>";
	return;
})