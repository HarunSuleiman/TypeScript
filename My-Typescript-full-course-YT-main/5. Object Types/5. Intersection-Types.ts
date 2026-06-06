type UserInto = {
  first: string;
  last: string;
};

type AccountType = {
  email: string;
  password: string;
};

type User = UserInto & AccountType;

const abdisa: User = {
  first: "abdisa",
  last: "ketema",
  email: "abdisa@email.com",
  password:"scjhqgafyd"
};

console.log(abdisa.email);
