let password: string | number = 20;

type UserInfo = {
  name: string;
  age: number;
};

type Acc = {
  email: string;
  password: string | number;
};

let user: UserInfo | Acc = {
  //   name: "Abdisa",
  //   age: 20,
  email: "example.com",
  password: "string",
};

const items: (number | string)[] = [1, 2, 3, 4, "string"];
