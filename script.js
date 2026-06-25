// buttons

const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const count = document.getElementById("task-count");
const filterBtns = document.getElementById("filter-buttons")
const btns = document.querySelectorAll("#filter-buttons button")
const entBtn = document.getElementById("enter")

// The container that contains all the list of things to do
let tasks = [];
let currentFilter = "all"

// To make sure the saved tasks are displayed and dont disapper after the page is refreshed

const displayTask = localStorage.getItem("tasks");
if (displayTask){
    tasks = JSON.parse(displayTask);
}



// addTask function that we are going to use as a callback in the input
function addTask(text){
    tasks.push({id : Date.now(), text, completed : false});
}

//fuction to save my task inside of the local storage

function saveTask(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


// For the Enter key on the keyboard

input.addEventListener('keydown', function(e){
    if(e.key === 'Enter' && input.value.trim() !== ''){
        addTask(input.value.trim());
        input.value = ''
        saveTask()
        render()
    }
});

// for the button th screen

entBtn.addEventListener("click", function(e){
    if(input.value.trim() !== ''){
       addTask(input.value.trim());
        input.value = ''
        saveTask()
        render() 
    }
});


// To render on the screen
function render(){
    list.innerHTML = ''

   // Filtering the tasks

    const filtered = tasks.filter(task => {
        if(currentFilter === 'active'){
            return !task.completed
        }
        if(currentFilter === 'completed'){
            return task.completed
        }
        return true
    });

    // Fragment id use to eventually append the filtered to the list
    const fragment = document.createDocumentFragment();
    

    // Looping the filtered through a forEach so as to add some things
    filtered.forEach((task) =>{
        const li = document.createElement('li');
        li.classList.add("task-item");
        if (task.completed){
            li.classList.add('completed');
        }
        li.dataset.id = task.id;

        const span = document.createElement('span');
        span.textContent = task.text;

        const delbtn = document.createElement('button');
        delbtn.classList.add("delete-btn");
        delbtn.textContent = "Delete"

        //appending the span and delete button to the li for the filtered

        li. appendChild(span);
        li. appendChild(delbtn);
        fragment.appendChild(li)
    });

    list.appendChild(fragment);

    //update count
    const remaining = tasks.filter((t) =>  !t.completed).length;
    count.textContent = `${remaining} task(s) remaining`;
};

//Event Delegation for toggle and delete
list.addEventListener("click", (e) => {
    const li = e.target.closest("li");
    if(!li) return
    const id = parseInt(li.dataset.id);

    if(e.target.classList.contains("delete-btn")){
        tasks = tasks.filter(t => t.id !== id)
    }
    else{
        const task = tasks.find(t => t.id === id)
        if (task){
            task.completed = !task.completed
        }
    }
    saveTask()
    render()
})

// filter buttons to make sure that the buttons work

btns.forEach(btn => {
    btn.addEventListener("click", function(e){
        currentFilter = this.dataset.filter;
        render();
    })
})
render()

// Intersection Observer
const intObv = document.querySelectorAll(".int-obv")

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        // entry.target.classList.toggle("normal", entry.isIntersecting);
        // observer.unobserve(entry.target)
        
        // An alternative to the toggle using conditional statement
        if(entry.isIntersecting){
            entry.target.classList.add("normal");
            // observer.unobserve(entry.target)
        }
    })
},
{
    threshold: 0.2,
    // rootMargin: "-100px"
});

intObv.forEach(entry => observer.observe(entry));





