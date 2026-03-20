// // no1
// let name = "godwin"
// let age = 25
// let isStudent = true

// console.log(`name ${name} and age ${age} and whether is a student ${isStudent}`)

// //no2, i tried to re declare name again using let and it throws an error becos i used let on all of them so i then have to reassign the name instead
// name = "john"
// age = 25

// console.log(name)

// //no3
// console.log(true+false)
// console.log(true + true)
// console.log(false + false)

// //no4
// let person ={
//     name:"john",
//     age: 25,
//     isStudent:true
// }
// console.log(person.name)
// console.log(person.age)
// console.log(person.isStudent)

// person.age = 30
// person.country ="nigeria"
// person["country"] = "togo"
// console.log(person)

// //no.5

// let phone = {
//     brand:"redmi",
//     model:"redmi 10",
//     year:2022
// }
// console.log(phone)

// //rough
// let user = {
//     name: "godwin",
//     age:25,
//     profile:{
//         email:"godwin@gmail.com",
//         username:"godwinos"
//     }
// }
// let newUser = {
//     ...user, name:"ekpo",age:90,
//     profile:{
//         ...user.profile,
//         email:"ekpo@gmail.come",
//         username:"ekopli",
//         dob:"1888"
//     }
// }

// newUser.profile = {
//     ...newUser.profile,
//     year:2020
// }
// console.log(user)
// console.log(newUser)



// let user = {
//   name: "godwin",
//   profile: {
//     email: "godwin@gmail.com"
//   }
// };

// let newUser = {
//   ...user,
//   profile:{
//     ...user.profile
//   }

// };

// newUser.profile.email = "new@gmail.com";
// console.log(user)
// console.log(newUser)

const user = {
  name: "godwin",
  profile: {
    email: "godwin@gmail.com",
    username: "godwinos"
  },
  wallet: {
    balance: 100
  }
};

const newUser = {
    ...user, name:"ekpo",
    profile:{
        ...user.profile,
        email:"ekpo@gmail.com",
    },
    wallet:{
        ...user.wallet,
        balance:user["wallet"].balance +200
    },
}
newUser.setting = {
    theme:"dark"
}

newUser.profile = {
    ...user.profile,
    phone:"09075846511"
}
console.log(user)
console.log(newUser)

