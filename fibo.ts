function showFibo(size: number):void {
    if (size <= 2) {
        throw new Error("Error using function");
    }
    else {
        let fibo: number[] = [1, 1];
        for (let i:number = 2; i < size; i++) {
            fibo.push(fibo[i - 1] + fibo[i - 2]);
        }

        for (let i:number = 0; i < fibo.length; i++) {
            if (fibo[i] % 2 !== 0) {
                console.log(fibo[i]);
            }
        }
    }
}

showFibo(10);
