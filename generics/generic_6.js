"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class MemoryDataBase {
    constructor() {
        this.items = new Array();
    }
    addItem(item) {
        this.items.push(item);
    }
    getItemByIndex(index) {
        return this.items[index];
    }
    listItems() {
        this.items.forEach((item) => {
            console.log(item);
        });
    }
}
const namesDataBase = new MemoryDataBase();
namesDataBase.addItem('Darly Dixon');
const name = namesDataBase.getItemByIndex(0);
console.log(`Name: ${name}`);
class MemoryDataBaseWithDelete extends MemoryDataBase {
    delete(id) {
        const index = this.items.findIndex(item => item.id === id);
        this.items.splice(index, 1);
    }
}
const games = new MemoryDataBaseWithDelete();
games.addItem({ id: 1, name: 'God of War' });
games.addItem({ id: 2, name: 'The Last of Us' });
games.addItem({ id: 3, name: 'Dayz' });
games.listItems();
console.log("Deletando...");
games.delete(2);
games.listItems();
//# sourceMappingURL=generic_6.js.map