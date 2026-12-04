// row &  cols

/*

    arr[2][3] = {
        [],
        [],
    }

*/

// let arr = [
//     [10, 20, 30, 40],
//     [40, 50, 60, 70, 40],
//     [70, 80, 90]
// ]

// console.log(arr)
// console.log(arr[0][3])
// console.log(arr[2][1])
// console.log(arr[2][1])


let row = Number(prompt("Enter the Number of Rows :"))
let col = Number(prompt("Enter the Number of Columns :"))

let arr = []

// user input

for(let i = 0; i < row ; i++){

    arr[i] = [];

    for(let j = 0; j < col; j++){
        arr[i][j] = Number(prompt("Enter Elements :"));
    }
}

for(let i = 0; i < row ; i++){

    let str = ""

    for(let j = 0; j < col; j++){
        str = str + arr[i][j] + " ";
    }
    console.log(str);
}