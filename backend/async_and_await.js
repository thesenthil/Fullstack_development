// step1 - order place - 2 sec
// step 2 - order confirmation - res - 3 sec
// step 3 -  order preparation - res - 10 sec
// step 4 - order delivery - 2 sec

function placeOrder() {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log('Order placed');
            resolve();
        }, 2000)
    })
}
function orderConfirmation() {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log('Order confirmed');
            //DB query
            resolve({orderId: 123, status: 'confirmed'});
        }, 3000)
    })
}
function orderPreparation() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('Order prepared');
            resolve('Order preparation failed');
        }, 10000)
    })
}
function orderDelivery() {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log('Order delivered');
            resolve();
        }, 2000)
    })
}
async function init() {
    try {
        const placeOrderResult = await placeOrder();
      
        const orderConfirmationResult = await orderConfirmation(placeOrderResult);
          console.log(orderConfirmationResult);
       const orderPreparationResult = await orderPreparation();
        console.log(orderPreparationResult);
       const orderDeliveryResult = await orderDelivery();
       console.log(orderDeliveryResult);
        console.log('Order completed');
    }
    catch (error) {
        console.log(error);
    }
   
}
init();


// function addNumeric(a, b) {
//     return a + b;
// }
// const result = addNumeric(2, 3);
// console.log(result);