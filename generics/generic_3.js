"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function updateTeam(arg, newTeam) {
    arg.team = newTeam;
    return arg;
}
let emp = {
    language: 'C#',
    name: 'Jhon Nolan',
    team: 'Security'
};
updateTeam(emp, 'Devops');
//# sourceMappingURL=generic_3.js.map