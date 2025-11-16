class ListBuilder {

    constructor(controlsId, listContainerId) {
        this.controlsForm = document.getElementById(controlsId);
        this.listContainer = document.getElementById(listContainerId);

        if (!this.controlsForm || !this.listContainer) {
            console.error('Не найдены контейнеры для controls или list!');
            return;
        }

        this.btnCreate = this.controlsForm.querySelector('#btnCreate');
        
        this.textInputs = {
            addEnd: this.controlsForm.querySelector('#txtAddEnd'),
            insert: this.controlsForm.querySelector('#txtInsert'),
            edit: this.controlsForm.querySelector('#txtEdit'),
            addChild: this.controlsForm.querySelector('#txtAddChild'),
        };

        this._handleCreateClick = this._handleCreateClick.bind(this);
        this._handleListClick = this._handleListClick.bind(this);

        this.btnCreate.addEventListener('click', this._handleCreateClick);
        this.listContainer.addEventListener('click', this._handleListClick);
    }

    _handleCreateClick() {
        const text = prompt('Введите текст для первого элемента списка:', 'Новый элемент');
        if (!text || text.trim() === '') {
            return;
        }

        const newList = document.createElement('ul');
        const newItem = this._createListItem(text.trim());
        
        newList.appendChild(newItem);
        this.listContainer.appendChild(newList);
    }

   
    _handleListClick(event) {
        const target = event.target;
        if (target.tagName !== 'SPAN') {
            return;
        }

        const clickedLi = target.parentElement; 
        const action = this._getSelectedAction();
        const text = this._getActionText(action);

        if (['addEnd', 'insert', 'edit', 'addChild'].includes(action) && !text) {
            alert('Пожалуйста, введите текст в соответствующее поле.');
            return;
        }

        switch (action) {
            case 'edit':
                this._edit(target, text);
                break;
            case 'delete':
                this._delete(clickedLi, target.textContent);
                break;
            case 'insert':
                this._insert(clickedLi, text);
                break;
            case 'addEnd':
                this._addEnd(clickedLi, text);
                break;
            case 'addChild':
                this._addChild(clickedLi, text);
                break;
        }
    }


    _edit(span, text) {
        span.textContent = text;
    }

    _delete(li, textContent) {
        if (confirm(`Удалить "${textContent}" и все его дочерние элементы?`)) {
            li.remove();
        }
    }

    _insert(li, text) {
        const newItem = this._createListItem(text);
        li.parentElement.insertBefore(newItem, li); 
    }

    _addEnd(li, text) {
        const newItem = this._createListItem(text);
        li.parentElement.appendChild(newItem); 
    }

    _addChild(li, text) {
        const existingUl = li.querySelector('ul');
        if (existingUl) {
            alert('У этого элемента уже есть вложенный список.');
            return;
        }

        const newNestedList = document.createElement('ul');
        const newItem = this._createListItem(text);
        newNestedList.appendChild(newItem);
        li.appendChild(newNestedList); 
    }
    _createListItem(text) {
        const li = document.createElement('li');
        const span = document.createElement('span');
        span.textContent = text;
        li.appendChild(span);
        return li;
    }

    _getSelectedAction() {
        return this.controlsForm.querySelector('input[name="action"]:checked').value;
    }

    _getActionText(action) {
        if (this.textInputs[action]) {
            return this.textInputs[action].value.trim();
        }
        return null; 
    }
}

new ListBuilder('controls', 'markedList');