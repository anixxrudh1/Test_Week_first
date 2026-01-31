function createCounter() {
  let count = 0;  
  
  return {
    increment: function() {
      count++;
      return count;
    },
    getCount: function() {
      return count;
    }
  };
}

const counter = createCounter();

console.log(counter.increment());  
console.log(counter.increment());  
console.log(counter.increment());  
console.log(counter.getCount());   

console.log(counter.count);      

const counter2 = createCounter();
console.log(counter2.increment()); 
console.log(counter.increment());   
