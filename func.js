import {question} from 'readline-sync'
import {validAccount, validInt, validName} from './valid.js'

function createGenenrateId(){
    let id = 0;
    return () => ++id;
}
const genenrateId = createGenenrateId()

function createCustomer() {
    const id =  genenrateId()
    const fullName = validName()
    const balance = validInt("Enter your balance: ")
    const accountType = validAccount()
    const isActive = true
    console.log("Customer created successfully")
    return {id, fullName, balance, accountType, isActive}
}

function withdraw(/**@type {Array} */ customers){
    const id = validInt("Enter your ID: ")
    const customer = customers.find(customer => (customer.id === id)) 
    if (!customer) {return "Customer not found"} 
    if (!customer.isActive) {return "Account is closed"}
    const price = validInt("Enter amount to withdraw:")
    if (price > customer.balance) {return "Withdraw failed: insufficient balance"}
    customer.balance -= price
    return "Withdraw completed successfully"
}

function deposit(/**@type {Array} */ customers) {
    const id = validInt("Enter your ID: ")
    const customer = customers.find(customer => (customer.id === id)) 
    if (!customer) {return "Customer not found"}
    if (!customer.isActive) {return "Account is closed"}
    const price = validInt("Enter amount to deposit:")
    customer.balance += price
    return "Deposit completed successfully"
}

function searchCustomer(/**@type {Array} */ customers) {
    const search = question("Enter your ID or name: ").trim().toLowerCase()
    const customer = customers.find(c => String(c.id) === search || c.fullName.toLowerCase() === search)
    if (!customer) {return "Customer not found"}
    return customer
}

function closeAccount(/**@type {Array} */ customers) {
    const id = validInt("Enter your ID: ")
    const customer = customers.find(customer => (customer.id === id)) 
    if (!customer) {return "Customer not found"}
    customer.isActive = false
    return "Account closed successfully"
}

function showStatistics(/**@type {Array} */ customers){
    if (customers.length === 0) {return "Customers are empty"}
    const total = customers.length
    const active = customers.filter(customer => (customer.isActive)).length
    const totalAmount = customers.reduce((num1, customer) => num1 + customer.balance , 0)
    const average = totalAmount / total
    const highest = Math.max(...customers.map(c => c.balance))
    return `===== Statistics =====
Total Customers: ${total}
Active Accounts: ${active}
Total Money: ${totalAmount}
Average Balance: ${average}
Highest Balance: ${highest}`
}

function transferMoney(/**@type {Array} */ customers) {
    const send = validInt("Enter the sender's ID: ")
    const receive = validInt("Enter the recipient's ID: ")
    if (send === receive) {return "The same ID "}
    const sendID = customers.find(customer => (customer.id === send)) 
    const receiveID = customers.find(c => (c.id === receive))
    if (!sendID || !receiveID) {return "Customers not found"}
    if (!sendID.isActive || !receiveID.isActive) {return "Account not active"}
    const amount = validInt("Enter the amount: ")
    if (amount > sendID.balance) {return "Transfer failed: insufficient balance"}
    sendID.balance -= amount
    receiveID.balance += amount
    return "Transfer successful"
}

export {createCustomer, withdraw, deposit, searchCustomer, closeAccount, showStatistics, transferMoney}












// /**
//  * @typedef {{
//  *  id: number;
//  * name: string
//  * }} Customer
//  */