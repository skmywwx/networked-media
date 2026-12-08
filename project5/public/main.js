// Calendar
// Reference: https://www.youtube.com/watch?v=v-y3B91Fhiw
const header = document.querySelector('.calb h3'); 
const dates= document.querySelector('.dates'); 
const navs = document.querySelectorAll('#prev, #next');

const months = [
    "January", 
    "February", 
    "March", 
    "April",
    "May",
    "June",
    "July", 
    "August", 
    "September",
    "October",
    "November",
    "December"
]; 

// grab date and month
let date = new Date(); 
let month = date.getMonth(); 
let year = date.getFullYear(); 

function renderCalendar(){
    // defining other features on the calendar
    const start = new Date(year, month, 1).getDay(); 
    const endDate = new Date(year, month + 1, 0).getDate(); 
    const end = new Date(year, month, endDate).getDay(); 
    const endDatePrev = new Date(year, month, 0).getDate(); 

    let datesHtml = "";
    
    for(let i = start; i > 0; i--){
        // checking with the current month, spare dates in each month
        datesHtml += `<li class="inactive">${endDatePrev - i + 1}</li>`;
    }

    for(let i = 1; i <= endDate; i++){
        let className = (
            i === date.getDate() && 
            month === new Date().getMonth() &&
            year === new Date().getFullYear()
        ) 
            ? 'class="today"'
            : '';

        datesHtml += `<li ${className}>${i}</li>`;
    }

    //futuren dates from next month
    for(i = end; i < 6; i++){
        datesHtml += `<li class="inactive">${i - end + 1}</li>`;
    }

    dates.innerHTML = datesHtml;
    header.textContent = `${months[month]} ${year}`;
}

// logics for entering last year & next year
navs.forEach(nav =>{
    nav.addEventListener('click', e => {
        const btnId = e.target.id; 

        if(btnId === 'prev' && month === 0){
            year--; 
            month=11; 
        }else if(btnId === 'next' && month === 11){
            year++; 
            month=0;
        }else{
            month = (btnId === 'next') ? month + 1 : month -1; 
        }

        date = new Date(year, month, new Date().getDate()); 
        year = date.getFullYear();
        month = date.getMonth(); 

        renderCalendar(); 
    }); 
})

renderCalendar(); 

// Todo list
const todos = JSON.parse(localStorage.getItem("todos")) || []; 

// const todos = [
//     {id: 1, text: 'eat pizza', done: true}, 
//     {id: 2, text: 'eat food', done: true}, 
//     {id: 3, text: 'eat stuff', done: true}, 
// ]; 

const todoList  = document.getElementById('todoList'); 
const statusText = document.getElementById('statusText'); 
const todoForm = document.querySelector('.todof'); 
const todoInput = document.getElementById('todoi'); 

todoForm.addEventListener("submit", (e)=>{
    e.preventDefault();
    addTodo(); 
}); 

function renderTodos(){
    todoList.innerHTML = ""; 

    todos.forEach((todo) =>{
        // create element
        const li = document.createElement("li");
        li.classList.add("todo-item"); 

        // if statement checking
        if(todo.done) {
            li.classList.add("completed"); 
        }
        
        // defining input
        const cb = document.createElement('input'); 
        cb.type = 'checkbox'; 
        cb.checked = todo.done; 
        cb.addEventListener('change', ()=> toggleDone(todo.id)); 

        li.appendChild(cb); 

        const span = document.createElement('span'); 
        span.textContent = todo.text; 

        li.appendChild(span); 

        // cancel button 
        const xmlns = "http://www.w3.org/2000/svg"
        const btn = document.createElementNS(xmlns, "svg"); 
        
        btn.setAttribute("viewBox", "0 0 24 24"); 
        btn.classList.add('remove-button'); 
        btn.addEventListener('click', () => removeTodo(todo.id)); 

        const path = document.createElementNS(xmlns, 'path'); 
        path.setAttribute(
            "d", 
            "M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        );
        btn.appendChild(path); 

        li.appendChild(btn); 
        

        // for demo
        // li.innerHTML = todo.text; 

        todoList.appendChild(li); 
    }); 
    showStatus(); 
}

renderTodos(); 

// status text of todo
function showStatus(){
    if(!todos.length){
        statusText.textContent = "🌱 Want to start anything new? "; 
        return; 
    }

    const pending = todos.filter(todo => !todo.done).length; 
    if(pending === 0){
        statusText.textContent = "🌼 No task left"; 
    }else if (pending === 1){
        statusText.textContent = "🥀 One more to go!"; 
    }else{
        statusText.textContent = `${pending}/${todos.length} task remaining`
    }
}

// Interaction-adding, canceling, toggling todo
function addTodo(){
    // alert('add todo'); 
    const newTodoText = todoInput.value.trim(); 
    if(!newTodoText){
        alert('Maybe add something...'); 
        return; 
    }
    // alert(newTodoText); 

    const newTodo = {
        id: todos.length + 1,
        text: newTodoText, 
        done: false
    }

    saveTodos(); 
    todos.unshift(newTodo); 
    renderTodos(); 

    todoInput.value=""; 
}

function toggleDone(id){
    // alert('toggle todo');
    console.log('clicked id:', id, typeof id);
    console.log(todos);
    const todo = todos.find((todo) => todo.id === id); 
    todo.done = !todo.done; 

    saveTodos(); 
    renderTodos(); 
}

function removeTodo(id){
    // Reference: AI code tutor, code debug help, Claude, Sonnet 5.5
    // alert('remove todo'); 
    // const todoIndex = todos.findIndex((todo) => todo.id === id); 
    // todo.splice (todoIndex, 1);
    const index = todos.findIndex((t) => t.id === id); 
    if (index != -1) todos.splice(index, 1); 
    saveTodos(); 
    renderTodos(); 
}

function saveTodos(){
    localStorage.setItem("todos", JSON.stringify(todos)); 
}