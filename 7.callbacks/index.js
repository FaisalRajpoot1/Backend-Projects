

const a = (name , callbackFun) =>{

    console.log(`My name is  ${name}`)
    callbackFun()
}


const b = () => {
    console.log("Function b is called")
}

a('Ali' , b)