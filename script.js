
const taskInput = document.getElementById('task-input');
const timeInput = document.getElementById('time-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');
const taskCount = document.getElementById('task-count');
const clearBtn = document.getElementById('clear-btn');
const dateDisplay = document.getElementById('date-display');


const today = new Date();
dateDisplay.innerText = today.toDateString();


function addTask() {
    const taskText = taskInput.value.trim();
    const taskTime = timeInput.value;

    if (taskText === "") {
        alert("Pehle koi task toh likho!");
        return;
    }

    
    const li = document.createElement('li');

    
    let timeBadge = "";
    if (taskTime !== "") {
        timeBadge = `<span class="task-time">⏰ ${formatTime(taskTime)}</span>`;
    }

    li.innerHTML = `
        <div class="task-info">
            <input type="checkbox" class="check-box">
            <span class="task-text">${taskText}</span>
            ${timeBadge}
        </div>
        <button class="delete-btn">✖</button>
    `;

   
    const checkbox = li.querySelector('.check-box');
    const taskInfo = li.querySelector('.task-info');

    taskInfo.addEventListener('click', function(e) {
        if (e.target !== checkbox) {
            checkbox.checked = !checkbox.checked;
        }
        li.classList.toggle('completed', checkbox.checked);
        updateCount();
    });

    
    const deleteBtn = li.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', function() {
        li.remove();
        updateCount();
    });

    
    taskList.appendChild(li);
    taskInput.value = "";
    timeInput.value = "";
    updateCount();
}


function formatTime(time24) {
    let [hours, minutes] = time24.split(':');
    hours = parseInt(hours);
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
    return `${hours}:${minutes} ${ampm}`;
}


function updateCount() {
    const allTasks = document.querySelectorAll('#task-list li');
    const completedTasks = document.querySelectorAll('#task-list li.completed');
    const remaining = allTasks.length - completedTasks.length;
    taskCount.innerText = `${remaining} tasks left`;
}


clearBtn.addEventListener('click', function() {
    const completedTasks = document.querySelectorAll('#task-list li.completed');
    completedTasks.forEach(task => task.remove());
    updateCount();
});


addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});