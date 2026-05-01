

const myArray = new Array(7).fill("Hello");
console.log(myArray);
console.log("Length:", myArray.length);


myArray.fill("Hi", 1, 4);
console.log(myArray);

const myArray2 = new Array(5);
for (let i = 0; i < myArray2.length; i++) {
  myArray2[i] = i * 10;
}
console.log(myArray2);