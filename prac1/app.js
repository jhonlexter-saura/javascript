// function isEven(number){
//     return number % 2 === 0 ? true : false;
// }
const log = (msg) => {console.log(msg);};
const numbers = [1, 2, 3, 4, 5, 6];
const squares = numbers.map(function(element){
    return Math.pow(element, 2);
});
const cube = numbers.map(function(element) {
    return Math.pow(element, 3);
})

const evenNums = numbers.filter((element) => {
    return element % 2 === 0;
});
const oddNums = numbers.filter((element) => {
    return element % 2 !== 0;
});

const total = numbers.reduce((accumulator, element) => {
    return accumulator + element;
});
log(evenNums);
log(oddNums);
log(cube);
log(squares);
log(total);
