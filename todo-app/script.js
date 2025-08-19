/**
 * Simple Todo List Application
 * Features: Add, Edit, Delete, Toggle, Filter, Local Storage
 */

class TodoApp {
    constructor() {
        this.todos = [];
        this.currentFilter = 'all';
        this.editingId = null;
        
        this.initializeElements();
        this.bindEvents();
        this.loadFromStorage();
        this.render();
    }

    initializeElements() {
        // Form elements
        this.todoForm = document.getElementById('todo-form');
        this.todoInput = document.getElementById('todo-input');
        this.addBtn = document.getElementById('add-btn');
        
        // Filter elements
        this.filterButtons = document.querySelectorAll('.filter-btn');
        
        // List elements
        this.todoList = document.getElementById('todo-list');
        this.emptyState = document.getElementById('empty-state');
        
        // Stats elements
        this.totalCount = document.getElementById('total-count');
        this.activeCount = document.getElementById('active-count');
        this.completedCount = document.getElementById('completed-count');
        
        // Action elements
        this.clearCompleted = document.getElementById('clear-completed');
        
        // Modal elements
        this.editModal = document.getElementById('edit-modal');
        this.editForm = document.getElementById('edit-form');
        this.editInput = document.getElementById('edit-input');
        this.closeModal = document.getElementById('close-modal');
        this.cancelEdit = document.getElementById('cancel-edit');
    }

    bindEvents() {
        // Form submission
        this.todoForm.addEventListener('submit', (e) => this.handleAddTodo(e));
        
        // Filter buttons
        this.filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleFilterChange(e));
        });
        
        // Clear completed
        this.clearCompleted.addEventListener('click', () => this.handleClearCompleted());
        
        // Modal events
        this.closeModal.addEventListener('click', () => this.closeEditModal());
        this.cancelEdit.addEventListener('click', () => this.closeEditModal());
        this.editForm.addEventListener('submit', (e) => this.handleEditSubmit(e));
        
        // Close modal on outside click
        this.editModal.addEventListener('click', (e) => {
            if (e.target === this.editModal) {
                this.closeEditModal();
            }
        });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => this.handleKeyboardShortcuts(e));
    }

    handleAddTodo(e) {
        e.preventDefault();
        
        const text = this.todoInput.value.trim();
        if (!text) {
            this.showError('Please enter a todo item');
            return;
        }

        if (text.length > 200) {
            this.showError('Todo item is too long (max 200 characters)');
            return;
        }

        try {
            const todo = {
                id: Date.now(),
                text: text,
                completed: false,
                createdAt: new Date().toISOString()
            };

            this.todos.unshift(todo);
            this.todoInput.value = '';
            this.saveToStorage();
            this.render();
            
            this.todoInput.focus();
            
        } catch (error) {
            this.showError('Failed to add todo item');
            console.error('Add todo error:', error);
        }
    }

    handleToggleTodo(id) {
        try {
            const todo = this.todos.find(t => t.id === id);
            if (todo) {
                todo.completed = !todo.completed;
                this.saveToStorage();
                this.render();
            }
        } catch (error) {
            this.showError('Failed to update todo item');
            console.error('Toggle todo error:', error);
        }
    }

    handleDeleteTodo(id) {
        try {
            const todoElement = document.querySelector(`[data-id="${id}"]`);
            if (todoElement) {
                todoElement.classList.add('removing');
                
                setTimeout(() => {
                    this.todos = this.todos.filter(t => t.id !== id);
                    this.saveToStorage();
                    this.render();
                }, 300);
            }
        } catch (error) {
            this.showError('Failed to delete todo item');
            console.error('Delete todo error:', error);
        }
    }

    handleEditTodo(id) {
        try {
            const todo = this.todos.find(t => t.id === id);
            if (todo) {
                this.editingId = id;
                this.editInput.value = todo.text;
                this.openEditModal();
            }
        } catch (error) {
            this.showError('Failed to open edit dialog');
            console.error('Edit todo error:', error);
        }
    }

    handleEditSubmit(e) {
        e.preventDefault();
        
        const text = this.editInput.value.trim();
        if (!text) {
            this.showError('Please enter a todo item');
            return;
        }

        if (text.length > 200) {
            this.showError('Todo item is too long (max 200 characters)');
            return;
        }

        try {
            const todo = this.todos.find(t => t.id === this.editingId);
            if (todo) {
                todo.text = text;
                this.saveToStorage();
                this.render();
                this.closeEditModal();
            }
        } catch (error) {
            this.showError('Failed to save changes');
            console.error('Edit submit error:', error);
        }
    }

    handleFilterChange(e) {
        const filter = e.target.dataset.filter;
        if (filter && filter !== this.currentFilter) {
            this.currentFilter = filter;
            
            this.filterButtons.forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');
            
            this.render();
        }
    }

    handleClearCompleted() {
        try {
            const completedCount = this.todos.filter(t => t.completed).length;
            if (completedCount === 0) return;
            
            if (confirm(`Are you sure you want to delete ${completedCount} completed todo${completedCount > 1 ? 's' : ''}?`)) {
                this.todos = this.todos.filter(t => !t.completed);
                this.saveToStorage();
                this.render();
            }
        } catch (error) {
            this.showError('Failed to clear completed todos');
            console.error('Clear completed error:', error);
        }
    }

    handleKeyboardShortcuts(e) {
        if (e.key === 'Escape' && this.editModal.classList.contains('show')) {
            this.closeEditModal();
        }
        
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            if (this.editModal.classList.contains('show')) {
                this.editForm.dispatchEvent(new Event('submit'));
            } else if (document.activeElement === this.todoInput) {
                this.todoForm.dispatchEvent(new Event('submit'));
            }
        }
    }

    openEditModal() {
        this.editModal.classList.add('show');
        this.editInput.focus();
        this.editInput.select();
    }

    closeEditModal() {
        this.editModal.classList.remove('show');
        this.editingId = null;
        this.editInput.value = '';
    }

    getFilteredTodos() {
        switch (this.currentFilter) {
            case 'completed':
                return this.todos.filter(t => t.completed);
            case 'incomplete':
                return this.todos.filter(t => !t.completed);
            default:
                return this.todos;
        }
    }

    updateStats() {
        const total = this.todos.length;
        const completed = this.todos.filter(t => t.completed).length;
        const active = total - completed;
        
        this.totalCount.textContent = total;
        this.activeCount.textContent = active;
        this.completedCount.textContent = completed;
        
        this.clearCompleted.style.display = completed > 0 ? 'inline-block' : 'none';
    }

    createTodoElement(todo) {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        li.dataset.id = todo.id;
        
        li.innerHTML = `
            <div class="todo-checkbox ${todo.completed ? 'checked' : ''}" data-action="toggle"></div>
            <span class="todo-text">${this.escapeHtml(todo.text)}</span>
            <div class="todo-actions">
                <button class="edit-btn" data-action="edit" title="Edit todo">✏️</button>
                <button class="delete-btn" data-action="delete" title="Delete todo">🗑️</button>
            </div>
        `;
        
        li.addEventListener('click', (e) => {
            const action = e.target.dataset.action;
            const id = parseInt(li.dataset.id);
            
            switch (action) {
                case 'toggle':
                    this.handleToggleTodo(id);
                    break;
                case 'edit':
                    this.handleEditTodo(id);
                    break;
                case 'delete':
                    this.handleDeleteTodo(id);
                    break;
            }
        });
        
        return li;
    }

    render() {
        try {
            const filteredTodos = this.getFilteredTodos();
            
            this.todoList.innerHTML = '';
            
            if (filteredTodos.length === 0) {
                this.emptyState.style.display = 'block';
            } else {
                this.emptyState.style.display = 'none';
                filteredTodos.forEach(todo => {
                    const todoElement = this.createTodoElement(todo);
                    this.todoList.appendChild(todoElement);
                });
            }
            
            this.updateStats();
        } catch (error) {
            this.showError('Failed to render todos');
            console.error('Render error:', error);
        }
    }

    saveToStorage() {
        try {
            localStorage.setItem('todos', JSON.stringify(this.todos));
        } catch (error) {
            this.showError('Failed to save data to local storage');
            console.error('Storage save error:', error);
        }
    }

    loadFromStorage() {
        try {
            const stored = localStorage.getItem('todos');
            if (stored) {
                this.todos = JSON.parse(stored);
            }
        } catch (error) {
            this.showError('Failed to load data from local storage');
            console.error('Storage load error:', error);
            this.todos = [];
        }
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    showError(message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        errorDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #f44336;
            color: white;
            padding: 12px 20px;
            border-radius: 6px;
            z-index: 1001;
            animation: slideInRight 0.3s ease;
        `;
        
        document.body.appendChild(errorDiv);
        
        setTimeout(() => {
            errorDiv.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                if (errorDiv.parentNode) {
                    errorDiv.parentNode.removeChild(errorDiv);
                }
            }, 300);
        }, 3000);
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TodoApp();
});

// Add CSS animations for error messages
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100%);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100%);
        }
    }
`;
document.head.appendChild(style);