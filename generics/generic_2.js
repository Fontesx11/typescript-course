"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
async function getEmployees(url) {
    const result = (await fetch(url)).json();
    return result;
}
async function wrapper() {
    const Employees = getEmployees('imaginaumaurlai.com');
    return Employees;
}
//# sourceMappingURL=generic_2.js.map