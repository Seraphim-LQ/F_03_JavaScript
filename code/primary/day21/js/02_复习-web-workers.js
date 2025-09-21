self.onmessage = function(event){
    var n = event.data;
    for(var i = 0; i < n; i++) {
        for(var j = 0; j < n; j++){
            console.log(i,j);
        }
    }

    self.postMessage('成功了');
}


