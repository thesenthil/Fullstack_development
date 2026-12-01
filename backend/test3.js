// step1- order place -2 sec
// step2- order confirmation -res -3sec
// step3- order preparation- res -10sec
// step4- order delivery -2 sec


function orderPlace(callback) {
    setTimeout(() => {
        console.log("order placed");
        callback();
    }, 1000); 
}
function orderConfirmation(callback) {
    setTimeout(() => {
        console.log("order confirmed");
        callback();
    }, 3000);
}
function orderPreparation(callback) {
    setTimeout(() => {
        console.log("order prepared");
        callback();
    }, 10000);
}
function orderDelivery(callback) {
    setTimeout(() => {
        console.log("order delivered");
        callback();
    }, 2000);
}
orderPlace(function() {
    orderConfirmation(function() {
        orderPreparation(function() {
            orderDelivery(function() {
                console.log("order delivered successfully");
            });
        });
    });
});