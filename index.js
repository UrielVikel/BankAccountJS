import {keyInSelect} from 'readline-sync'
import {createCustomer, withdraw, deposit, searchCustomer, closeAccount, showStatistics, transferMoney} from './func.js'

function menu(){
    let user;
    const customers = []
    while (user !== -1){
        const values = ["Create Customer", "Show Customers", "Deposit", "Withdraw", "Search Customer", "Close Account", "Show Statistics", "Transfer Money"]
        user = keyInSelect(values, "What are you choose?")
        if (user === 0) customers.push(createCustomer())
        else if (user === 1) console.log(customers);
        else if (user === 2) console.log(deposit(customers))
        else if (user === 3) console.log(withdraw(customers))
        else if (user === 4) console.log(searchCustomer(customers))
        else if (user === 5) console.log(closeAccount(customers))
        else if (user === 6) console.log(showStatistics(customers))
        else if (user ===7) console.log(transferMoney(customers))
        
    } 
}

menu()