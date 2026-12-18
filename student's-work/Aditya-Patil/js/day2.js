// for(let i = 1; i <= 4; i++) {
or(let i = 1; i <= 4; i++){
         let row = ""
  for(let j = i; j <= 4; j++){
 row=row+j
 }
  console.log(row)
}
//     let row = ""
//     for(let j = 0; j <= 3; j++) {
//         row = row + j + " ";
//     }
//     console.log(row);
// }


// for(let i = 1; i <= 4; i++) {
//      let row = ""
//  for(let j = 1; j <= i; j++){
// row=row+j+" "
//  }
//  console.log(row)
//  }

// for (let i = 1; i <= 5; i++) {

//     let row = "";

//     for (let j = 1; j <= 5 - i; j++) {
//         row = row + "  ";
//     }

//     for (let j = 1; j <= i; j++) {
//         row = row + "* ";
//     }

//     console.log(row);
// }  


for (let i = 1; i<= 4; i++){
    let row = " "
  for (let j = 1; j <=i; j++){
    row = row+"" +String.fromCharCode(64 + i)
  }
   console.log(row);
}






