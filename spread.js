const user = {
    name:"godwin",
    age:20,
    profile:{
        email:"godwin@gmail.ccom",
        phone: "09075"
    },
    wallet:{
        balance:200
    }
}

const newUser ={
    ...user,
    profile:{
        ...user.profile,
        email:"new@gmail.com"
    },
    wallet:{
        ...user.wallet,
        balance:500
    },
    setting:{
        theme:"blue"
    }
}
newUser.wallet = {
    ...newUser.wallet,
    stating:400
}

console.log(user)
console.log(newUser)