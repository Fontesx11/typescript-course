const scrumRole = {
    holdsMeetings: false,
    teams: ['Team1', 'Team2']
}

const productOwnerRole = {
    holdsMeetings: true,
    reportsTo: 'upperManager'
}


function mergeRoles<T extends object, G extends object>(role1: T, role2: G): T & G{
    return {...role1, ...role2}
}

mergeRoles(scrumRole, productOwnerRole)