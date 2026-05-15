function addTask(event){
    if(event) event.preventDefault();
    let input = document.getElementById("tasks");
    let text = input.value.trim();
    if(text === "") return;
    let container = document.querySelector(".todo.container");
    let list = container.querySelector("ul");
    if(!list){
        list = document.createElement("ul");
        container.appendChild(list);
    }
    let li = document.createElement("li");
    let span = document.createElement("span");
    span.innerText = text;
    let checkBtn = document.createElement("button");
    checkBtn.innerText = "✔";
    checkBtn.onclick = function(){
        span.classList.toggle("done");
    };
    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "X";
    deleteBtn.onclick = function(){
        li.remove();
    };
    li.appendChild(span);
    li.appendChild(checkBtn);
    li.appendChild(deleteBtn);
    list.appendChild(li);
    input.value = "";
}
document.querySelector(".input-area")
.addEventListener("submit", function(e){
    e.preventDefault();
    });