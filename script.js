const taskText=document.getElementById('task');
const addBtn=document.getElementById('addBtn');
const message=document.getElementById('message');
let tasks=[];
const listUl=document.getElementById('listUl');
getTasks();
addBtn.addEventListener("click",function(event){
    event.preventDefault();
    const taskValue=taskText.value.trim();
    if(!taskValue){
        message.classList.add("error");
        message.textContent="Please enter the task";
        return;
    }

    message.classList.remove("error");
    message.textContent="";
    tasks.push({ id: Date.now(), text: taskValue, done: false });
    saveTasks();
    taskText.value="";
    render();
    
    
});

function render(){
    listUl.innerHTML = "";
    tasks.forEach(item=>{
        const li=document.createElement("li");
        const span=document.createElement("span");
        span.textContent=item.text;
        if (item.done) { 
            span.classList.add("done");
            
        }
        li.appendChild(span);
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        li.appendChild(deleteBtn);
        listUl.appendChild(li);
       

        deleteBtn.addEventListener("click", function(){ 
            tasks = tasks.filter(t => t.id !== item.id);
            saveTasks();
            render();
        });

        span.addEventListener("click",function(){
            item.done = !item.done;
            saveTasks();
            render();
        });
    });
   
}
function  saveTasks(){
    localStorage.setItem('myTasks', JSON.stringify(tasks));
}
function getTasks(){
    tasks = JSON.parse(localStorage.getItem('myTasks'))||[];
    render();
    
}


