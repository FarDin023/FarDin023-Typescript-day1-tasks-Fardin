enum Role{
    admin,
    user
}

let role: Role = Role.admin;

if (role === Role.admin) {
    console.log("You have admin access");
} else {
    console.log("You have user access");
}


type RoleLiteral = "Admin" | "User";

let role1: RoleLiteral = "Admin";