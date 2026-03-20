const obj = { length: 10 };
// console.log("length" in obj);
// console.log([] instanceof Array);

// if ("length" in obj){
//     console.log("true")
// }

// greet()
// function greet(){
//     console.log("cynthia")
// }

// function isEven(number){
//     if(number % 2 == 0){
//         return "even"
//     }else{
//         return "odd"
//     }
// }
// console.log(isEven(2))
// console.log(isEven(3))

// const great = function(){
//     console.log("hello")
// }
// great()

// const godwin = function(a,b){
//     return a+b
// }
// godwin(2,3)

// function comm(price, quantity){
//     return price * quantity
// }
// console.log(comm(1200,4))

// function greet(name){
//     console.log("hello"+ " " + name)
// }
// greet("godwin")

// function multiply(a,b){
//     return a*b
// }
// console.log(multiply(4,5))

// age = 12

// function checkAge(){
//     if (age >= 18){
//         console.log("adult")
//     }
//     else{
//         console.log("minor")
//     }
// }
// checkAge()

// function calculateDiscount(price, discount){
//     let discountAmount = (discount/100)* price
//     let finalAmount = price-discountAmount 
//     return finalAmount
// }
// console.log(calculateDiscount(100,90))




// const account = {
//     john:100,
//     godwin:200
// }
// function transfer(amount,sender, recipent){
//     if (amount < 1){
//         console.log("cant transfer negative number")
//     }
//     if(account.godwin > 0){
//         account[sender] -= amount
//         account[recipent] += amount
//         console.log("transferred successfully")

//     }
// }
// transfer(20, "godwin","john")
// console.log(account.john)
// console.log(account.godwin)



// const acc = {
//     godwin:300,
//     ben:1000
// }

// function deposit(amount,sender,recipent){
//     if (amount <1){
//         console.log("cant deposit amount less than 1 ")
//     }
//     if (amount >0){
//         acc[sender] -= amount
//         acc[recipent] += amount
//         console.log(`deposit successfully ${amount}`)
//     }
// }

// function withdraw(amount,acn){
//     if (amount <1){
//         console.log("withdraw amount cant be negative")
//     }
//     if (amount >0){
//         acc[acn] -= amount
//         console.log(`withdrawn successful ${amount}`)
//     }
// }
// deposit(200,"ben","godwin")
// console.log(acc.godwin)
// console.log(acc.ben)
// withdraw(200 ,"ben")
// console.log(acc.ben)


//const x = [1,2,3,3,4,5]

// for ( i= 0; i <= x.length; i++){
//     if (x[i] ==3){
//         x.splice(i ,1)
//     }
// }

// x.push(6)
// x.unshift(7)
// x.shift(7)
// x.pop()
// x.splice(3,1)
// console.log(x)

// const x = [1,2,3,]
// x.push(4,5,6,7,8)
// x.unshift(0,0.1,0.2,0.3)
// x.reverse()
// x.shift()
// console.log(x)

// const x = [1,2,3,3,3,3,3,4,5,6,7,7]
// console.log(x)
// x.splice(2,4)
// console.log(x)
// x.pop()
// x.shift()
// console.log(x)

// const x = []

// x.push(1)
// console.log(x)
// const x = [2,3,4]
// const result = x.map(num => num *2)
// console.log(x)
// console.log(result)
// console.log(x.includes(2))
// console.log(x.includes(1))
// console.log(x.indexOf(2))

//const x = [1,2,3,4,5,6]
// const result = []

// for(i=1;i<=x.length; i++){
//     result.push(x)
// }
// console.log(result)

// const y = [ 2,3,4,5 ]
// const re = y.map(num => num ** 2)
// const z = []
// z.push(y)
// // console.log(z)

// const x = [1,2,3,4,5,6,7,8,9,10]
// for (i=0;i<=x.length;i++){
//     if (x[i] %2==0){
//         console.log(x[i])
//     }
//     else{
//         console.log("odd")
//     }
// }





// const a = [1,2,3,4,5,6,7,8,9,10]
// const b = a.map(num =>num +1)
// console.log(a)
// console.log(b)


// const p = "helloworld"
// console.log(p.length)
// console.log(p.toLocaleUpperCase())
// console.log(p.split(","))
// console.log(p.replace("w","m"))


// const w = [1,2,3,4,5]
// console.log(w)

// const result = w.splice(2,1)
// console.log(result)

// const w = [1,2,3,4,5]
// console.log(w.concat([6,7,8,9]))

// let result = w.push(10)
// console.log(result)
// console.log(w)


// const person = {
//     name:"godwin",
//     age:2,
//     height:1.71,
//     address:{
//         town:"jos",
//         state:"plateau"
//     }
// }
// person.job ={
//     course:"engineering"
// }
// const person1 = {...person,name:"benny",age:30,color:"dark", ...person.job}
// console.log(person)

// console.log(person1)

const person = {
    name:"godwin",
    age:20,
    height:"171cm",
}

person.address={
    town:"jos",
    city:"plateau"
}

const newPerson = {
    ...person,name:"benny",age:30,
    address:{
        ...person.address,
        nation:"nigeria"
    },
    job:{
        nature:"consultancy"
    },
    religion:{
        church:"rccg"
    }
}

console.log(person)
console.log(newPerson)