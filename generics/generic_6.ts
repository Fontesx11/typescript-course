export {}

class MemoryDataBase<T>{

    protected items = new Array<T>();

    public addItem(item: T){
        this.items.push(item)
    }

    public getItemByIndex(index: number): T | undefined {
        return this.items[index]
    }

    public listItems(){
        this.items.forEach((item) => {
            console.log(item)
        })
    }
}

const namesDataBase = new MemoryDataBase<string>()
namesDataBase.addItem('Darly Dixon')
const name = namesDataBase.getItemByIndex(0)

console.log(`Name: ${name}`)

class MemoryDataBaseWithDelete<T extends {id: number}> extends MemoryDataBase<T>{
    public delete(id: number){
        const index = this.items.findIndex(item=> item.id === id)
        this.items.splice(index, 1)
    }
}

const games = new MemoryDataBaseWithDelete<{id: number, name: string}>()

games.addItem({id: 1 ,name:'God of War'})
games.addItem({id: 2 ,name:'The Last of Us'})
games.addItem({id: 3 ,name:'Dayz'})

games.listItems()

console.log("Deletando...")
games.delete(2)

games.listItems()
