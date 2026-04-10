"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jhon = {
    name: 'Jhon',
    position: "Junior"
};
jhon['name'];
function getProperty(arg, key) {
    console.log(arg[key]);
    return arg[key];
}
getProperty(jhon, "name");
function getObjectKeys(arg) {
    return Object.keys(arg);
}
const test = getObjectKeys([]);
//# sourceMappingURL=keyof.js.map