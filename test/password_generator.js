//random password generator
function generatePassword(length, includeLowercase, includeuppercase, includeNumbers, includeSymbols){
    const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
    const uppercaseChars = lowercaseChars.toUpperCase();
    const numberChars = "0123456789";
    const symbolChars = "!@#$%^&*()_+-=";

    let allowedChars = "";
    let password = "";

    allowedChars += includeLowercase ? lowercaseChars : "";
    allowedChars += includeuppercase ? uppercaseChars : "";
    allowedChars += includeNumbers ? numberChars : "";
    allowedChars += includeSymbols ? symbolChars : "";

    if (length <= 0 ) {
        return `(password length must be at least 1)`;
    }

    if(allowedChars.length <= 0) {
        return `(At least one set of characters needs to be selected)`;
    }

    for(let i=0; i<length; i++){
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        password += allowedChars[randomIndex];
    }

    return password;
}

const passwordLength = 12;
const includeLowerCase = true;
const includeUpperCase = true;
const includeNumbers = true;
const includeSymbols = false;

const password = generatePassword(
    passwordLength, 
    includeLowerCase, 
    includeUpperCase, 
    includeNumbers, 
    includeSymbols);

console.log(`Generated password: ${password}`);