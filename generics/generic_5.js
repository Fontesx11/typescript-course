"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const scrumRole = {
    holdsMeetings: false,
    teams: ['Team1', 'Team2']
};
const productOwnerRole = {
    holdsMeetings: true,
    reportsTo: 'upperManager'
};
function mergeRoles(role1, role2) {
    return { ...role1, ...role2 };
}
mergeRoles(scrumRole, productOwnerRole);
//# sourceMappingURL=generic_5.js.map