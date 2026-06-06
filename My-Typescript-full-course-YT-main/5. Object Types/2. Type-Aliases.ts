type User = {
  name: string;
  age: number;
  location: string;
};

const printUserInfo = (user: User) => {
  return `Name : (${user.name}  ${user.age}  ${user.location})`;
};

const result = printUserInfo({ name: "Abdisa", age: 20, location: "ethiopia" });
console.log(result);
