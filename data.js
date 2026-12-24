function saveCustomers(customers){
    writeFile('customers.json', JSON.stringify(customers, null, 2), 'utf8');
}

function loadCustomers() {
    return
}