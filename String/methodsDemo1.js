// concat

let First_name = "Java"
let Last_name = "Script"

let full_name = First_name + " " + Last_name

console.log(full_name);


/*

        ""
        ''
        ``
*/

// Template
// ${} -> backticks -> allow -> varible inside string using ${}

let name = "Jone"
let age = 21

console.log(`My Name is ${name} and I am ${age} years Old`)


// lenght

str = "JAVA SCRIPT"   // 0 - 11 -> 12
console.log(str)
console.log("Length of Full_Name :", str.length)


// charAt

str = "JavaScript"

console.log(str)
console.log(str.charAt(3))
console.log(str.charAt(7))
console.log(str.charAt(-1))
// at()
console.log(str.at(-1))
console.log(str.at(-10))
console.log(str.at(4))


// uppercase & lowerCase

let str5 = "Cwd_New"
console.log(str5.toUpperCase())
console.log(str5.toLowerCase())


// indexOf & LastindexOf

let str6 = "Hello llWorld"
console.log(str6)
console.log(str6.indexOf("l"))
console.log(str6.lastIndexOf("l"))