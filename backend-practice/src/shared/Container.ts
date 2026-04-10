
class Container {
    private dependecies: Map<string, any> = new Map();

    public register (key: string, service:any) {
        this.dependecies.set(key, service);
    }

    public resolve(key: string) {
        const dependency = this.dependecies.get(key);
        if(!dependency){
            throw new Error(`Dependency with key ${key} not found`)
        }
        return dependency;
    } 
}

const container = new Container();

export function resolveInjected<T>(key: string): T{
    return container.resolve(key)
}

export function injectDependency(key: string, dependency: any){
    container.register(key, dependency)
}