const numbers = [3,-1,5,7,9,-2,-4,6,8];
let result = [];
for (let num of numbers){
    if (num >= 0) {
        result.push(num);
    }
}
console.log(result);
