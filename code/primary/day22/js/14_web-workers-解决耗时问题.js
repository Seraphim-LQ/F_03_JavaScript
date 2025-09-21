function fib(n) {
    if (n <= 2) {
        return 1;
    }
    return fib(n - 1) + fib(n - 2);
}


self.onmessage = function(event){
    var a = event.data;
    var result = fib(a);

    self.postMessage(result);

}