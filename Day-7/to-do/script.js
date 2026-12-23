// capturing the form and input elements from the DOM and storing them in the variables
const form = document.getElementById('todo-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const filterButtons = document.querySelectorAll('[data-filter]');
// adding an event listener to the form that listens for the submit event and prevents the default behavior of the form submission

form.addEventListener('submit', function(event) {
    // preventing the default form submission behavior
    event.preventDefault();
    // getting the value of the task input field and storing it in a variable
    const taskText = taskInput.value;
    // checking that field is not left empty
    if (taskText.trim() !== '') {
        const taskItem = document.createElement('li');
        // the text of task item is given to variable
        taskItem.textContent = taskText;
        // task item is made child for child list
        taskList.appendChild(taskItem);
      
        taskItem.addEventListener('click', function() {
        taskItem.classList.toggle('completed');
        });
          

           // Create Delete button
    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Delete';

    // Attach button to task
    taskItem.appendChild(deleteButton);

    // Delete functionality
    deleteButton.addEventListener('click', function(event) {
        event.stopPropagation();
        taskItem.remove();

 
});
taskInput.value = '';
}
});
for (const button of filterButtons) {
    button.addEventListener('click', function() {
        // Filtering logic 
      
        const selectedFilter = button.dataset.filter;
        for (const taskItem of taskList.children) {
    const isCompleted = taskItem.classList.contains('completed');

    if (selectedFilter === 'all') {
    taskItem.style.display = 'list-item';
}
else if (selectedFilter === 'active' && !isCompleted) {
    taskItem.style.display = 'list-item';
}
else if (selectedFilter === 'completed' && isCompleted) {
    taskItem.style.display = 'list-item';
}
else {
    taskItem.style.display = 'none';
}
}
        console.log(selectedFilter);
    });
}

    
