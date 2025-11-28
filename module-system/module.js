const add  = (a,b) =>{
    return a + b
}

const subtract = (a,b) =>{
    return a-b
}

const multiply = (a,b) =>{
    return a*b
}

const divide = (a,b) =>{
    if(b === 0) throw new Error("Cannoot divide by zero")
    return a/b
}

export  {add, subtract , multiply , divide}