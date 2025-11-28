function delayfn(time){
    return new Promise((resolve , reject) => { 
        if(time < 0){
            return reject('Time cannot be nagative')
        }
        setTimeout(resolve, time)})
}

console.log('Start')
 delayfn(-2000)
 .then(() => console.log('2 seconds later'))
 .catch((err) => console.error(err))
console.log('End')