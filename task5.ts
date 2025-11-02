interface User {
  name: string;
  email: string;
  phone?: number;
  active?: boolean;
}


const user: Readonly<User> = {
  name: "Fardin",
  email: "fardin@example.com",
  phone: 12345,
  active: true,
};