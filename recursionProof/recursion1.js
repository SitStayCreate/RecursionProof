import {RandomInt} from "./RandomInt.js"

function roll(){
    var randomInt = new RandomInt(1, 2);
    var captchaStringLength0 = randomInt.generate();
    var captchaStringLength1 = randomInt.generate();
    if(captchaStringLength0 === captchaStringLength1) {
        console.log("Roll again");
        roll();
    } else {
        console.log("Finished");
        return [captchaStringLength0, captchaStringLength1];
    }
}

console.log(roll());
