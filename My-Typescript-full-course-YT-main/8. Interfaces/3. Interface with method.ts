//interface with method
interface Person {
  name: string;
  age: number;
  greet(): void; // method signature
}

const person1: Person = {
  name: "abdisa",
  age: 20,
  greet() {
    console.log(
      `Hello, my name is ${this.name} and I am ${this.age} years old.`,
    );
  },
};


person1.greet();