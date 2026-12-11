// promises 3 states
//resolve - 'fullfilled'
//reject - 'rejected'
// pending- 'pending'

function placeOrder() {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("order placed");
            resolve();
        }, 2000); 
        })     
    }
    function orderConfirmation() {
        return new Promise(resolve => {
            setTimeout(() => {
                console.log("order confirmed");
                resolve();
            }, 3000);
        })
    }
    function orderPreparation() {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                console.log("order prepared");
                reject("Order preparation failed");
                resolve();
            }, 10000);
        })
    }
    function orderDelivery() {
        return new Promise(resolve => {
            setTimeout(() => {
                console.log("order delivered");
                resolve();
            }, 2000);
        })
    }
    placeOrder()
    .then(() => orderConfirmation())
    .then(() => orderPreparation())
    .then(() => orderDelivery())
    .then(() => console.log("order delivered successfully"))
    .catch((err) => console.log(err));
    