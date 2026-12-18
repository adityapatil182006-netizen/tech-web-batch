// for (let i = 1; i<= 4; i++){
//     let row = " "
//   for (let j = 1; j <=i; j++){
//     row = row+"" +String.fromCharCode(64 + i)
//   }
//    console.log(row);
// }


for (let i = 1; i < 4; i++) {
    let row = " "
    for (let j = 1; j < 4; j++) {
        if (i==j||i+j==4){
            row=row+" "
        
        }else{
            row=row+" x"
        }
    }
    console.log(row);
}


for (let i=1; i < 4; i++) {
    let row = ' '
}