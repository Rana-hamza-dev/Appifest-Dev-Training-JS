Bug 1 :
if we add notes to the tasks and then add a new task the note of that task moves in the field of the previous tasks
For example :
if we add notes to the third task and add a new task the note of the third task will be transfered to the second task
Problem line 
<li key={index}>
here every index element needs its own unique id with index the react points to the same index without realizing the array has been expanded 
Fix 
<li key = {task.id}>
this will point to the unique id of the array

Bug 2:(I coundnt find this i tried as the page was ok so i didnt know what was wrong i used AI)
A use Effect having no dependencies will cause the effect to run after every render combine with the state change it will create an infinite cycle 
Problem line 

 useEffect(() => {
    setSummary({
      total: tasks.length,
      done: tasks.filter((task) => task.done).length,
    });
  }); // no dependency array meaning it will run useEffect after every render 

How to spot 
You have to add any console.log() line before the return function so that you can spot the bug in the console window 

Fix :
delete the useState and the setSummary code block and use normal variables

Bug3:
after removing the bug 2 we could notice on the screen  the checkboxes dont work and the tasks dont add this is because react doesnt know the change it still sees the same box and screen renders nothing 

Problem line:
setTasks(tasks); 
this causes react to look at the same tasks

Fix:
setTasks(
  tasks.map((task) =>
    task.id === id ? { ...task, done: !task.done } : task
  )
); // map makes a new array or a new component ao react renders 