document.addEventListener('DOMContentLoaded', () => {
    const todoInput = document.getElementById('todoInput');
    const addButton = document.getElementById('addButton');
    const todoList = document.getElementById('todoList');

    // Load todos from local storage on start
    loadTodos();

    // Add new todo
    addButton.addEventListener('click', addTodo);
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTodo();
    });

    function addTodo() {
        const text = todoInput.value.trim();
        if (text === '') return;

        const todoItem = document.createElement('li');
        todoItem.className = 'todo-item';

        const span = document.createElement('span');
        span.textContent = text;
        span.addEventListener('click', toggleComplete);

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = 'Delete';
        deleteBtn.addEventListener('click', deleteTodo);

        todoItem.appendChild(span);
        todoItem.appendChild(deleteBtn);
        todoList.appendChild(todoItem);

        todoInput.value = '';
        saveTodos();
    }

    function toggleComplete() {
        this.parentElement.classList.toggle('completed');
        saveTodos();
    }

    function deleteTodo() {
        this.parentElement.remove();
        saveTodos();
    }

    function saveTodos() {
        const todos = [];
        document.querySelectorAll('.todo-item').forEach(item => {
            todos.push({
                text: item.querySelector('span').textContent,
                completed: item.classList.contains('completed')
            });
        });
        localStorage.setItem('todos', JSON.stringify(todos));
    }

    function loadTodos() {
        const storedTodos = localStorage.getItem('todos');
        if (storedTodos) {
            const todos = JSON.parse(storedTodos);
            todos.forEach(todo => {
                const todoItem = document.createElement('li');
                todoItem.className = 'todo-item' + (todo.completed ? ' completed' : '');

                const span = document.createElement('span');
                span.textContent = todo.text;
                span.addEventListener('click', toggleComplete);

                const deleteBtn = document.createElement('button');
                deleteBtn.className = 'delete-btn';
                deleteBtn.textContent = 'Delete';
                deleteBtn.addEventListener('click', deleteTodo);

                todoItem.appendChild(span);
                todoItem.appendChild(deleteBtn);
                todoList.appendChild(todoItem);
            });
        }
    }
});
