// slice (start, end)  -> part of string

// let str = "JavaScript"
// console.log(str.slice(0 , 4))
// console.log(str.slice(4))
// console.log(str.slice(4, 10))
// console.log(str.slice(-10))
// console.log(str.slice(-6, -2))


// subString 

// let str = "Hello World!!"
// console.log(str.substring(0, 4))
// console.log(str.substring(4, 10))
// console.log(str.substring(-4, 4))
// console.log(str.substring(4,  0))


// trim -> remove the unnecessary whitespace from the both side left right side of string

// let str = "    Hello World     "

// console.log(str)
// console.log(str.length)


// // console.log(str.trim())
// // console.log(str.trim().length)

// // console.log(str.trimStart())
// // console.log(str.trimStart().length)

// console.log(str.trimEnd())
// console.log(str.trimEnd().length)



// includes() -> substring -> string exists -> True or False

// let str = "Welcome to JavaScript"
// console.log(str.includes("JavaScript"))
// console.log(str.includes("Python"))
// console.log(str.includes("Welcome"))
// console.log(str.includes("javascript"))


// replace()

// let str = "Java is Easy. Java is Popular."

// console.log(str.replace("in string" , "replace word"))
// console.log(str.replace("Java" , "JavaScript"))
// console.log(str.replaceAll("Java" , "JavaScript"))


// split -> separator

// let str = "C, C++, JAVA, PYTHON"

// console.log(str)
// console.log(str.split(","))


// repeat()

// let str = "Hello"
// console.log(str.repeat(3))

// console.log("*".repeat(5))

// console.log("Java ".repeat(5))



// start with & end with

// let str = "Java Script"

// console.log(str.startsWith("Java"))
// console.log(str.startsWith("Script"))
// console.log(str.startsWith("java"))
// console.log(str.startsWith("J"))

// console.log(str.endsWith("Script"))
// console.log(str.endsWith("Java"))
// console.log(str.endsWith("t"))


// match(regEx)  -> regEx -> Regular Expression

// let str = "7 9 He8llo 123 World 456"

/*
    / -> Regex delimiter strt
    [] -> start and end Range
    / -> Regex delimiter end 
    g -> Global Flag
*/

// console.log(str.match(/[0-9]/g))
// console.log(str.match(/[0-9]+/g))
// console.log(str.match(/[A-Z]/g))
// console.log(str.match(/[a-z]+/g))
// console.log(str.match(/[a-zA-Z0-9]+/g))
// console.log(str.match(/[a-zA-Z0-9]/g))



// padStart(targetLength, "padString")
// let str = "123"

// console.log(str.padStart(5, "0"))
// console.log(str.padStart(6, "*"))
// console.log(str.padStart(8, "#"))

// let rollNumebr = "25"
// console.log(rollNumebr.padStart(10, "0"))


// padEnd(targetLength, "padString")

// let str = "123"

// console.log(str.padEnd(5, "0"))
// console.log(str.padEnd(6, "*"))
// console.log(str.padEnd(9, "#"))

// let name = "Jone"
// console.log(name.padEnd(10, "-"))