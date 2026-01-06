let arr = [2,20,40,5]
let num = 10
let newArr =[]
newArr[0] = num;

for(let i = 0; i<arr.length; i++){
    newArr[i+1]=arr[i]
}
console.log(newArr)