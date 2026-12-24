import {keyInSelect, question, questionFloat} from 'readline-sync'

function validName() {
    let username = "";
    while (username.length<2){
        username = question('What is your name? ').trim().toLocaleLowerCase()
    }
    return username 
}

function validInt(text){
    let number = "";
    while (number<= 0){
        number = questionFloat(text)
    }
    return number
}

function validAccount() {
    const account = ["Regular", "Premium", "Student"]
    const choose = keyInSelect(account, "What are you choose? ")
    return account[choose] 
}

export {validInt, validAccount, validName}
