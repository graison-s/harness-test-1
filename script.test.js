const { describe, it, expect, beforeEach, afterEach } = require('@jest/globals');

// Mock localStorage before importing the module
const localStorageMock = (() => {
  let store = {};
  return {
    getItem: (key) => store[key] || null,
    setItem: (key, value) => { store[key] = value.toString(); },
    clear: () => { store = {}; },
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

// Import the module after mocking localStorage
const { addTodo, toggleComplete, deleteTodo, saveTodos, loadTodos } = require('./script');

describe('Todo App', () => {
  beforeEach(() => {
    localStorage.clear();
    document.body.innerHTML = `
      <div class="container">
        <h1>Todo List</h1>
        <div class="input-group">
          <input type="text" id="todoInput" placeholder="Add a new todo...">
          <button id="addButton">Add</button>
        </div>
        <ul id="todoList"></ul>
      </div>
    `;
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  describe('addTodo', () => {
    it('should add a new todo to the list', () => {
      const input = document.getElementById('todoInput');
      const button = document.getElementById('addButton');
      input.value = 'Test Todo';
      button.click();

      const todoList = document.getElementById('todoList');
      expect(todoList.children.length).toBe(1);
      expect(todoList.children[0].querySelector('span').textContent).toBe('Test Todo');
    });

    it('should not add an empty todo', () => {
      const input = document.getElementById('todoInput');
      const button = document.getElementById('addButton');
      input.value = '';
      button.click();

      const todoList = document.getElementById('todoList');
      expect(todoList.children.length).toBe(0);
    });

    it('should save todos to localStorage', () => {
      const input = document.getElementById('todoInput');
      const button = document.getElementById('addButton');
      input.value = 'Test Todo';
      button.click();

      const storedTodos = JSON.parse(localStorage.getItem('todos'));
      expect(storedTodos).toHaveLength(1);
      expect(storedTodos[0].text).toBe('Test Todo');
    });
  });

  describe('toggleComplete', () => {
    it('should toggle the completed class on click', () => {
      const input = document.getElementById('todoInput');
      const button = document.getElementById('addButton');
      input.value = 'Test Todo';
      button.click();

      const todoItem = document.querySelector('.todo-item');
      const span = todoItem.querySelector('span');
      span.click();

      expect(todoItem.classList.contains('completed')).toBe(true);
    });
  });

  describe('deleteTodo', () => {
    it('should remove a todo from the list', () => {
      const input = document.getElementById('todoInput');
      const button = document.getElementById('addButton');
      input.value = 'Test Todo';
      button.click();

      const deleteBtn = document.querySelector('.delete-btn');
      deleteBtn.click();

      const todoList = document.getElementById('todoList');
      expect(todoList.children.length).toBe(0);
    });
  });

  describe('loadTodos', () => {
    it('should load todos from localStorage on start', () => {
      const input = document.getElementById('todoInput');
      const button = document.getElementById('addButton');
      input.value = 'Test Todo';
      button.click();

      // Simulate page reload by clearing DOM and calling loadTodos
      document.body.innerHTML = `
        <div class="container">
          <h1>Todo List</h1>
          <div class="input-group">
            <input type="text" id="todoInput" placeholder="Add a new todo...">
            <button id="addButton">Add</button>
          </div>
          <ul id="todoList"></ul>
        </div>
      `;
      loadTodos();

      const todoList = document.getElementById('todoList');
      expect(todoList.children.length).toBe(1);
      expect(todoList.children[0].querySelector('span').textContent).toBe('Test Todo');
    });

    it('should load completed status', () => {
      const input = document.getElementById('todoInput');
      const button = document.getElementById('addButton');
      input.value = 'Test Todo';
      button.click();

      const todoItem = document.querySelector('.todo-item');
      const span = todoItem.querySelector('span');
      span.click();

      // Simulate page reload
      document.body.innerHTML = `
        <div class="container">
          <h1>Todo List</h1>
          <div class="input-group">
            <input type="text" id="todoInput" placeholder="Add a new todo...">
            <button id="addButton">Add</button>
          </div>
          <ul id="todoList"></ul>
        </div>
      `;
      loadTodos();

      const todoItem = document.querySelector('.todo-item');
      expect(todoItem.classList.contains('completed')).toBe(true);
    });
  });
});
