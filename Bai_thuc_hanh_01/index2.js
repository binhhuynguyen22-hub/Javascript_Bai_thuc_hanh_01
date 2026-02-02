let count = 0;
for(let i = 1; i < 51; i++){
    if( i % 3 === 0 && i % 5 === 0){
        console.log("FizzBuzz");
        
    }else if( i % 5 === 0){
        console.log("Buzz");
        
    }else if(i % 3 === 0){
        console.log("Fizz");
        count = count +i;
        
    }else{
        console.log(`${i}`);
        
    }
}
console.log("tổng các số in ra chữ fizz", count);


