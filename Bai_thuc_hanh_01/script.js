let n = 20;
if(n % 2 ===0){
    console.log(`Số ${n} là số chẵn`);
    
}else{
    console.log("n là số lẻ");
}

if( n > 0){
    console.log("Là số nguyên dương");
    
}else if( n === 0 ){
    console.log("Là số bằng 0");
    
}else{
    console.log("Là số nguyên âm");
    
}

if(n > 0){
    for( let i = 0; i < n; i++){
        console.log(` dãy số từ 1 tới ${n} là:`, i);
    }
}else{
    console.log(` Giá trị ${n} không hợp lệ để tạo dãy số`);
    
}