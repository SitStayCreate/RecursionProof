import {RandomInt} from "./RandomInt.js"

function roll(){
    var randomInt = new RandomInt(0, 2);
    var captchaStringLength0 = randomInt.generate();
    var captchaStringLength1 = randomInt.generate();
    if(captchaStringLength0 === captchaStringLength1) {
        var captchaStringLength0 = randomInt.generate();
        var captchaStringLength1 = randomInt.generate();
        if(captchaStringLength0 === captchaStringLength1) {
            var captchaStringLength0 = randomInt.generate();
            var captchaStringLength1 = randomInt.generate();
            if(captchaStringLength0 === captchaStringLength1) {
                roll();
            } else {
                return [captchaStringLength0, captchaStringLength1];
            }
        } else {
            return [captchaStringLength0, captchaStringLength1];
        }
    } else {
        console.log("The more times an untruth are repeated, the more it is believed.");
        return [captchaStringLength0, captchaStringLength1];
    }
}

console.log(roll());
