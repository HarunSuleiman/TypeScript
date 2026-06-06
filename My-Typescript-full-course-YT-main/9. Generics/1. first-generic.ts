// function printNumber(item: any, defaultValue: any): [any, any] {
//   return [item, defaultValue];
// }
// function printString(item: string, defaultValue: string): [string, string] {
//   return [item, defaultValue];
// }
// function printBool(item: boolean, defaultValue: boolean): [boolean, boolean] {
//   return [item, defaultValue];
// }

// const num = printNumber(10, 20);
// console.log(num);

// const num2 = printNumber(true, "string");
// console.log(num2);
// const str = printString("hello", "world");
// console.log(str);

// const bool = printBool(true, false);
// console.log(bool);

function uniqueDataTypeFunc<T>(item: T, defaultValue: T): [T, T] {
  return [item, defaultValue];
}

const num = uniqueDataTypeFunc<number>(10, 20);
console.log(num);

const str = uniqueDataTypeFunc<string>("hello", " world");
console.log(str);
