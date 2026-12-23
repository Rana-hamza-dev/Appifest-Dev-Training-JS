const tasks = [
    { title: "Study JavaScript", completed: true },
    { title: "Build To-Do App", completed: false },
    { title: "Practice DOM", completed: true },
    { title: "Learn Debugging", completed: false },
    { title: "Push to GitHub", completed: true }
];

const runButton = document.getElementById("run-button");
const output = document.getElementById("output");

function countTotalTasks() {
    let total = 0;
// bug 1 original array hold 5 items but bcz of the condition in the loop it ran 4 times
    for (let i = 0; i < tasks.length - 1; i++) {
        total++;
    }

    return total;
}

function countCompletedTasks() {
    let completed = 0;

    for (const task of tasks) {
        // incorrect condition as the ! in if causes the incompleted tasks to added instead of completed
        if (!task.completed) {
            completed++;
        }
    }

    return completed;
}
// bug 3 logical error for creating percentage should be multiplied by 100
function calculateCompletionRate(completed, total) {
    return (completed / total) * 10;
}

runButton.addEventListener("click", function() {
    const total = countTotalTasks();
    const completed = countCompletedTasks();
    const percentage = calculateCompletionRate(completed, total);

    output.innerHTML = `
        <p>Total Tasks: ${total}</p>
        <p>Completed Tasks: ${completed}</p>
        <p>Completion Rate: ${percentage}%</p>
    `;
});