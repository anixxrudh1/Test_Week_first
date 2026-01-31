
const numbers = [2, 3, 4, 5, 6];

const result = numbers.map(num => {
  if (num % 2 === 0) {
    return num * num;  
  } else {
    return num;  
  }
});

console.log(result); 

const result2 = numbers.map(num => num % 2 === 0 ? num * num : num);
console.log(result2); 
