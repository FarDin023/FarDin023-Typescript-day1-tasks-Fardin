interface User {
  name: string;
  email: string;
  phone?: number;
  active?: boolean;
}

async function fetchUsers(): Promise<User[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { name: "Alice", email: "alice@example.com", active: true },
        { name: "Bob", email: "bob@example.com", phone: 12345 }
      ]);
    }, 1000);
  });
}

async function showUsers() {
  const users: User[] = await fetchUsers();
  console.log(users);
}

showUsers();
