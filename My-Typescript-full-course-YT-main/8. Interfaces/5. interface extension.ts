interface Car {
  model: string;
  year: number;
}

interface Car {
  color: string;
}

const myCar: Car = {
  model: "Toyota Camry",
  year: 2020,
  color: "red",
};
console.log(myCar)