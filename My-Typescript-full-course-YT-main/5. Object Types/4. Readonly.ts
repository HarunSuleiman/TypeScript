type Person = {
  name: string;
  age: number;
  readonly email: string;
};

const user: Person = {
  name: "Abdisa",
  age: 20,
  email: "meetabdisa@gmail.com",
};
console.log(user.email);
// user.email = "abdisa@gmail.com";
