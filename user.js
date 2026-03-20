// Create newApp:

// change name → "ekpo"

// add 500 to balance

// add inside user:

const app = {
  user: {
    name: "godwin",
    wallet: {
      balance: 100
    }
  }
};
const newApp = {
    ...app,
    user:{
        ...app.user,
        name:"ekpo",
        wallet:{
            ...app.user.wallet,
            balance:app.user.wallet +500
        },
        status:"active"
    }
}

console.log(app)
console.log(newApp)
console.log(newApp.user.wallet.balance)