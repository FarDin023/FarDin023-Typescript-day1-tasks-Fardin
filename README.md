# Typescript-day1-tasks-Fardin

1. Basic Type & Interface Practice
Goal: define User interface with optional fields
Note: use name, email, phone?, active?

2. Union & Type Narrowing
Goal: handle number | string input safely
Note: check type before using (typeof guard)

3. Array & Object Typing
Goal: type a list of products
Note: Product[] with name, price, inStock

4. Function with Generics
Goal: create getFirstItem<T>(arr: T[]): T | null
Note: return first element or null

5. Readonly & Partial Utility
Goal: use Readonly and Partial with interfaces
Note: Partial<User> for update form

6. Type Assertion & Casting
Goal: safely cast unknown to string
Note: use as string only after checking

7. Enum & Literal Type
Goal: define enum Role { Admin, User }
Note: restrict variable type: let role: Role = Role.Admin

8. Function Return Type Practice
Goal: type function that returns Promise<User[]>
Note: practice async/await + return type annotation
