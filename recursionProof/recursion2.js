import {RandomInt} from "./RandomInt.js"
// This is how recursion would work if it returned through each call stack frame
function roll(){
    var randomInt = new RandomInt(1, 2);
    var captchaStringLength0 = randomInt.generate();
    var captchaStringLength1 = randomInt.generate();
    if(captchaStringLength0 === captchaStringLength1) {
        console.log("Roll again");
        return roll();
    } else {
        console.log("Finsihed");
        return [captchaStringLength0, captchaStringLength1];
    }
}

console.log(roll());
