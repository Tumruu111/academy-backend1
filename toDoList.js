class ToDoList {
    constructor(tasks){
        this.task = task ? task : 0;
    };
};
const todo = new TodoList(task);
todo.addTask("Learn JavaScript");
todo.addTask("Do homework");
todo.removeTask("Do homework");
console.log(todo.showTasks()); 