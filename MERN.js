let mernLoop = (n) =>{
    for(let i = 1; i <= n; i++){
        
        if(i % 3 === 0 && i % 5 === 0){
            console.log("MERN");
        }
        else if(i % 3 === 0){
            console.log("Node");
        }
        else if(i % 5 === 0){
            console.log("JS")
        }
        else{
            console.log(i);
        }
    }
}
mernLoop(20);