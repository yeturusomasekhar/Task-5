let employees = [
 {name:"Ravi", salary:25000},
 {name:"Meena", salary:60000},
 {name:"Arun", salary:45000},
 {name:"Priya", salary:80000},
 {name:"John", salary:30000}
]

// 1. Employees salary > 40000
let  Salary = employees.filter(emp => emp.salary > 40000)
console.log("Salary > 40000:", Salary)   // Priya ,John

// 2. First employee salary > 70000

let high = employees.find(emp => emp.salary > 70000)
console.log("First salary > 70000:", high)   //priya

// 3. Total salary
let totalSalary = employees.reduce((total, emp) => total + emp.salary, 0)
console.log("Total Salary:", totalSalary)

// 4. Any salary < 20000
let below = employees.some(emp => emp.salary < 20000)
console.log("Any salary < 20000:", below)

// 5. All salaries > 20000
let allSalaries = employees.every(emp => emp.salary > 20000)
console.log("All salaries > 20000:", allSalaries)

//E-commerce Product Search

let products = ["laptop","mobile","tablet","smartwatch","mobile"]

// 1. Check tablet exists
console.log("Tablet exists:", products.includes("tablet"))

// 2. First index of mobile
console.log("First index mobile:", products.indexOf("mobile"))

// 3. Last index of mobile

console.log("Last index mobile:", products.lastIndexOf("mobile"))

// 4. Check camera exists
console.log("Camera exists:", products.includes("camera"))

//Website Username Formatter 

let username = "   naveenkumar   "

// 1. Remove spaces
let cleanName = username.trim()
console.log("Trimmed:", cleanName)

// 2. Uppercase
console.log("Uppercase:", cleanName.toUpperCase())

// 3. Lowercase
console.log("Lowercase:", cleanName.toLowerCase())

// 4. First 6 characters
console.log("First 6 chars:", cleanName.slice(0,6))

// Game Platform Data Processing

let games = ["cricket","football","hockey","tennis"]

// 1. Print using forEach
games.forEach(game => {
 console.log(game)
})

// 2. Create new array using map
let addGames = games.map(game => "Game : " + game)
console.log(addGames)

 //Student Marks Analyzer

let marks = [45,90,23,67,88,12]

// 1. Ascending
let asc = [...marks].sort((a,b) => a-b)
console.log("Ascending:", asc)

// 2. Descending
let desc = [...marks].sort((a,b) => b-a)
console.log("Descending:", desc)

// 3. Reverse
let reversed = [...marks].reverse()
console.log("Reversed:", reversed)


//Salary Report Generator

let salaries = [10000,20000,30000,40000]

// 1. Total salary
let total = salaries.reduce((sum, sal) => sum + sal, 0)
console.log("Total Salary:", total)

// 2. Average salary
let avg = total / salaries.length
console.log("Average Salary:", avg)

//URL Processor

let url = "www-stackly-com"

// Split string
let result = url.split("-")
console.log(result)

//Job Role Modifier

let role = "python developer"

// 1. Replace python with javascript

let newRole = role.replace("python","javascript")
console.log(newRole)

// 2. Starts with python
console.log(role.startsWith("python"))


console.log(role.endsWith("developer"))

//Nested Array Data Cleanup

let data = [1,2,[3,4,[5,6]]]

// Flatten array
let flatData = data.flat(2)
console.log(flatData)

//Sports Data Slice

let sports = ["cricket","football","tennis","hockey","golf"]

// football and tennis
let twoSports = sports.slice(1,3)
console.log(twoSports)

// first 3 sports
let three = sports.slice(0,3)
console.log(three)