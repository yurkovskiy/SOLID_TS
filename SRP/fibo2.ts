function generateFibonacciSequence(size: number): number[] {
    let fibo: number[] = [1, 1];
    for (let i: number = 2; i < size; i++) {
        fibo.push(fibo[i - 1] + fibo[i - 2]);
    }
    return fibo;
}

function oddArray(arr: number[]): number[] {
    let oddArr: number[] = [];
    for (let i:number = 0; i < arr.length; i++) {
        if (arr[i] % 2 !== 0) {
            oddArr.push(arr[i]);
        }
    }
    return oddArr;
}

console.log(generateFibonacciSequence(15));
console.log(oddArray(generateFibonacciSequence(15)));
