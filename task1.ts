interface User {
  name: string;
  email: string;
  phone?: number;
  active?: boolean;
}

const User1: User = {
    name: "Fardin Bin Rahman",
    email: "fbr@gmail.com"
}

const User2: User = {
    name: "abc",
    email: "abc@gmail.com",
    phone: 1234,
    active: true
}

console.log(User1);
console.log(User2);

