// const bank = {
//     name:"godwin",
//     balance: 500,

//     deposit: function(amount){
//         if(amount<1){
//             console.log("amount cant be negative")
//         }
//         else{
//             this.balance += amount
//             console.log(`your new balance is ${this.balance}`)
//         }
//     },
//     withdraw(amount){
//         if (this.balance <amount){
//             console.log("insufficient funds")
//         }
//         else if(amount < 0){
//             console.log("cant withdraw a negative number")
//         }
//         else if(this.balance >=amount){
//             this.balance -= amount
//             console.log(`you withdraw ${amount} and your balance is ${this.balance}`)
//         }
//     },
//     transfer:function(amount,recipent){
//         if(amount <1){
//             console.log("cant transfer negative number")
//         }
//         else if (this.balance < amount){
//             console.log("insufficient funds")
//         }
//         else if(amount <= this.balance){
//             this.balance -= amount
//             recipent.balance += amount
//             console.log(`amount of ${amount} was transferred`)
//         }
//     }
// }

// const account = {
//     name:"mary",
//     balance:200
// }
// bank.deposit(50)
// console.log(bank)

// //console.log(bank.withdraw(50))

// bank.transfer(500,account)
// console.log(bank)
// console.log(account)



const bank1 = {
    name:"godwin",
    balance:2000,
    deposit:function(amount){
        if (amount <1){
            console.log("cant transfer negative number")
        }
        else{
            this.balance += amount
        }
    },
    withdraw(amount){
        if (amount <0){
            console.log("cant transfer invalid amount")
        }
        else if(amount > this.balance){
            console.log("insufficient funds")
        }
        else if (amount <= this.balance){
            this.balance -= amount
        }
    },
    transfer:function(amount,recipent){
        if (amount <1){
            console.log("cannot transfer negative number")
        }
        else if (amount > this.balance){
            console.log("insufficient funds")
        }
        else if (amount <= this.balance){
            this.balance -= amount
            recipent.balance += amount
            console.log(`amount of ${amount} was transferred to ${recipent.name}`)
        }
    }
}
const bank2 = {
    name:"mary",
    balance:100
}
bank1.deposit(200)


//bank1.withdraw(1000)
bank1.transfer(500,bank2)
console.log(bank1)
console.log(bank2)

