const arr = [1,2,2,3,3,3,4];

const countOccurrences = () =>{
    const objNum = {};

    for(let i = 0; i < arr.length; i++){
        let num = arr[i];

        if(objNum[num] === undefined){
            objNum[num] = 1;
        }
        else{
            objNum[num]++;
        }
      
    }
    
    return objNum;
};
const result = countOccurrences();
console.log(result);

