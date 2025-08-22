function add(){
let taskvalue=document.getElementById("task").value.trim();
if(taskvalue===""){
    alert("invalid value")
    return;
}
let li=document.createElement("li");
li.innerHTML=`<span>${taskvalue} </span> <button class="X" class="btn btn-danger"  onclick="this.parentElement.remove()">X</button>`;
document.getElementById("list").appendChild(li);
document.getElementById("task").value=" ";
}