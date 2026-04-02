// Navigation
const navButtons = document.querySelectorAll('.nav-btn');
const visualizers = document.querySelectorAll('.visualizer');

navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const structure = btn.dataset.structure;

        navButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        visualizers.forEach(v => v.classList.remove('active'));
        document.getElementById(structure).classList.add('active');
    });
});

// Array Implementation
class ArrayVisualizer {
    constructor() {
        this.array = [];
        this.maxSize = 10;
        this.vizContainer = document.getElementById('array-viz');
        this.infoContainer = document.getElementById('array-info');

        this.setupEventListeners();
        this.render();
    }

    setupEventListeners() {
        document.querySelector('[data-action="array-insert"]').addEventListener('click', () => this.insert());
        document.querySelector('[data-action="array-delete"]').addEventListener('click', () => this.delete());
        document.querySelector('[data-action="array-access"]').addEventListener('click', () => this.access());
        document.querySelector('[data-action="array-clear"]').addEventListener('click', () => this.clear());
    }

    insert() {
        const valueInput = document.getElementById('array-value');
        const indexInput = document.getElementById('array-index');
        const value = valueInput.value;
        const index = parseInt(indexInput.value);

        if (!value) {
            this.showInfo('Please enter a value', 'error');
            return;
        }

        if (this.array.length >= this.maxSize) {
            this.showInfo('Array is full (max 10 elements)', 'error');
            return;
        }

        if (isNaN(index) || index < 0 || index > this.array.length) {
            this.array.push(value);
            this.showInfo(`Inserted ${value} at end (index ${this.array.length - 1})`, 'success');
        } else {
            this.array.splice(index, 0, value);
            this.showInfo(`Inserted ${value} at index ${index}`, 'success');
        }

        valueInput.value = '';
        indexInput.value = '';
        this.render();
        this.highlightElement(isNaN(index) ? this.array.length - 1 : index);
    }

    delete() {
        const indexInput = document.getElementById('array-index');
        const index = parseInt(indexInput.value);

        if (this.array.length === 0) {
            this.showInfo('Array is empty', 'error');
            return;
        }

        if (isNaN(index) || index < 0 || index >= this.array.length) {
            const removed = this.array.pop();
            this.showInfo(`Deleted ${removed} from end`, 'success');
        } else {
            const removed = this.array.splice(index, 1)[0];
            this.showInfo(`Deleted ${removed} from index ${index}`, 'success');
        }

        indexInput.value = '';
        this.render();
    }

    access() {
        const indexInput = document.getElementById('array-index');
        const index = parseInt(indexInput.value);

        if (isNaN(index) || index < 0 || index >= this.array.length) {
            this.showInfo('Invalid index', 'error');
            return;
        }

        this.showInfo(`Value at index ${index}: ${this.array[index]}`, 'success');
        this.highlightElement(index);
    }

    clear() {
        this.array = [];
        this.render();
        this.showInfo('Array cleared', 'success');
    }

    render() {
        this.vizContainer.innerHTML = '';

        if (this.array.length === 0) {
            this.vizContainer.innerHTML = '<div style="color: var(--text-tertiary)">Array is empty</div>';
            return;
        }

        this.array.forEach((value, index) => {
            const element = document.createElement('div');
            element.className = 'array-element';
            element.innerHTML = `
                <div class="array-box" data-index="${index}">${value}</div>
                <div class="array-index">[${index}]</div>
            `;
            this.vizContainer.appendChild(element);
        });
    }

    highlightElement(index) {
        setTimeout(() => {
            const boxes = this.vizContainer.querySelectorAll('.array-box');
            if (boxes[index]) {
                boxes[index].classList.add('highlighted');
                setTimeout(() => {
                    boxes[index].classList.remove('highlighted');
                    boxes[index].classList.add('active');
                    setTimeout(() => boxes[index].classList.remove('active'), 1000);
                }, 500);
            }
        }, 100);
    }

    showInfo(message, type = '') {
        this.infoContainer.textContent = message;
        this.infoContainer.className = `info ${type}`;
    }
}

// Stack Implementation
class StackVisualizer {
    constructor() {
        this.stack = [];
        this.maxSize = 8;
        this.vizContainer = document.getElementById('stack-viz');
        this.infoContainer = document.getElementById('stack-info');

        this.setupEventListeners();
        this.render();
    }

    setupEventListeners() {
        document.querySelector('[data-action="stack-push"]').addEventListener('click', () => this.push());
        document.querySelector('[data-action="stack-pop"]').addEventListener('click', () => this.pop());
        document.querySelector('[data-action="stack-peek"]').addEventListener('click', () => this.peek());
        document.querySelector('[data-action="stack-clear"]').addEventListener('click', () => this.clear());
    }

    push() {
        const valueInput = document.getElementById('stack-value');
        const value = valueInput.value;

        if (!value) {
            this.showInfo('Please enter a value', 'error');
            return;
        }

        if (this.stack.length >= this.maxSize) {
            this.showInfo('Stack overflow (max 8 elements)', 'error');
            return;
        }

        this.stack.push(value);
        this.showInfo(`Pushed ${value} onto stack`, 'success');
        valueInput.value = '';
        this.render();
        this.highlightTop();
    }

    pop() {
        if (this.stack.length === 0) {
            this.showInfo('Stack underflow (empty)', 'error');
            return;
        }

        const value = this.stack.pop();
        this.showInfo(`Popped ${value} from stack`, 'success');
        this.render();
    }

    peek() {
        if (this.stack.length === 0) {
            this.showInfo('Stack is empty', 'error');
            return;
        }

        const value = this.stack[this.stack.length - 1];
        this.showInfo(`Top element: ${value}`, 'success');
        this.highlightTop();
    }

    clear() {
        this.stack = [];
        this.render();
        this.showInfo('Stack cleared', 'success');
    }

    render() {
        this.vizContainer.innerHTML = '';

        if (this.stack.length === 0) {
            this.vizContainer.innerHTML = '<div style="color: var(--text-tertiary)">Stack is empty</div>';
            return;
        }

        const container = document.createElement('div');
        container.className = 'stack-container';

        this.stack.forEach((value, index) => {
            const element = document.createElement('div');
            element.className = 'stack-element';
            if (index === this.stack.length - 1) {
                element.classList.add('top');
            }
            element.textContent = value;
            container.appendChild(element);
        });

        this.vizContainer.appendChild(container);
    }

    highlightTop() {
        setTimeout(() => {
            const elements = this.vizContainer.querySelectorAll('.stack-element');
            const top = elements[elements.length - 1];
            if (top) {
                top.classList.add('highlighted');
                setTimeout(() => {
                    top.classList.remove('highlighted');
                }, 800);
            }
        }, 100);
    }

    showInfo(message, type = '') {
        this.infoContainer.textContent = message;
        this.infoContainer.className = `info ${type}`;
    }
}

// Linked List Implementation
class LinkedListVisualizer {
    constructor() {
        this.head = null;
        this.size = 0;
        this.maxSize = 6;
        this.vizContainer = document.getElementById('list-viz');
        this.infoContainer = document.getElementById('list-info');

        this.setupEventListeners();
        this.render();
    }

    setupEventListeners() {
        document.querySelector('[data-action="list-insert"]').addEventListener('click', () => this.insert());
        document.querySelector('[data-action="list-delete"]').addEventListener('click', () => this.delete());
        document.querySelector('[data-action="list-traverse"]').addEventListener('click', () => this.traverse());
        document.querySelector('[data-action="list-clear"]').addEventListener('click', () => this.clear());
    }

    insert() {
        const valueInput = document.getElementById('list-value');
        const positionInput = document.getElementById('list-position');
        const value = valueInput.value;
        const position = parseInt(positionInput.value);

        if (!value) {
            this.showInfo('Please enter a value', 'error');
            return;
        }

        if (this.size >= this.maxSize) {
            this.showInfo('List is full (max 6 nodes)', 'error');
            return;
        }

        const newNode = { value, next: null };

        if (isNaN(position) || position <= 0 || this.head === null) {
            newNode.next = this.head;
            this.head = newNode;
            this.size++;
            this.showInfo(`Inserted ${value} at head`, 'success');
        } else if (position >= this.size) {
            let current = this.head;
            while (current.next !== null) {
                current = current.next;
            }
            current.next = newNode;
            this.size++;
            this.showInfo(`Inserted ${value} at end`, 'success');
        } else {
            let current = this.head;
            for (let i = 0; i < position - 1; i++) {
                current = current.next;
            }
            newNode.next = current.next;
            current.next = newNode;
            this.size++;
            this.showInfo(`Inserted ${value} at position ${position}`, 'success');
        }

        valueInput.value = '';
        positionInput.value = '';
        this.render();
    }

    delete() {
        const positionInput = document.getElementById('list-position');
        const position = parseInt(positionInput.value);

        if (this.head === null) {
            this.showInfo('List is empty', 'error');
            return;
        }

        let removed;

        if (isNaN(position) || position <= 0) {
            removed = this.head.value;
            this.head = this.head.next;
            this.size--;
            this.showInfo(`Deleted ${removed} from head`, 'success');
        } else if (position >= this.size - 1) {
            if (this.size === 1) {
                removed = this.head.value;
                this.head = null;
            } else {
                let current = this.head;
                while (current.next.next !== null) {
                    current = current.next;
                }
                removed = current.next.value;
                current.next = null;
            }
            this.size--;
            this.showInfo(`Deleted ${removed} from end`, 'success');
        } else {
            let current = this.head;
            for (let i = 0; i < position - 1; i++) {
                current = current.next;
            }
            removed = current.next.value;
            current.next = current.next.next;
            this.size--;
            this.showInfo(`Deleted ${removed} from position ${position}`, 'success');
        }

        positionInput.value = '';
        this.render();
    }

    async traverse() {
        if (this.head === null) {
            this.showInfo('List is empty', 'error');
            return;
        }

        this.showInfo('Traversing list...', '');
        const nodes = this.vizContainer.querySelectorAll('.node-box');

        for (let i = 0; i < nodes.length; i++) {
            nodes[i].classList.add('highlighted');
            await new Promise(resolve => setTimeout(resolve, 500));
            nodes[i].classList.remove('highlighted');
            nodes[i].classList.add('active');
        }

        setTimeout(() => {
            nodes.forEach(node => node.classList.remove('active'));
            this.showInfo('Traversal complete', 'success');
        }, 500);
    }

    clear() {
        this.head = null;
        this.size = 0;
        this.render();
        this.showInfo('List cleared', 'success');
    }

    render() {
        this.vizContainer.innerHTML = '';

        if (this.head === null) {
            this.vizContainer.innerHTML = '<div style="color: var(--text-tertiary)">List is empty</div>';
            return;
        }

        const container = document.createElement('div');
        container.className = 'list-container';

        let current = this.head;
        while (current !== null) {
            const nodeElement = document.createElement('div');
            nodeElement.className = 'list-node';

            nodeElement.innerHTML = `
                <div class="node-box">
                    <div class="node-value">${current.value}</div>
                    <div class="node-pointer">${current.next ? '→' : 'null'}</div>
                </div>
            `;

            container.appendChild(nodeElement);

            if (current.next !== null) {
                const arrow = document.createElement('div');
                arrow.className = 'arrow';
                arrow.textContent = '→';
                container.appendChild(arrow);
            }

            current = current.next;
        }

        this.vizContainer.appendChild(container);
    }

    showInfo(message, type = '') {
        this.infoContainer.textContent = message;
        this.infoContainer.className = `info ${type}`;
    }
}

// Initialize visualizers
const arrayViz = new ArrayVisualizer();
const stackViz = new StackVisualizer();
const listViz = new LinkedListVisualizer();
