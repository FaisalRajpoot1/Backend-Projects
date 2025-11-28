import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'
const app = express()
const port  = 3000
// const __filename = fileURLToPath(import.meta.url)
// const __dirname = path.dirname(__filename)

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

app.set('view engine', 'ejs')
app.set('views' , path.join(__dirname , 'views'))

const products = [
    {id:1 , title:'Product 1', price:100},
    {id:2 , title:'Product 2', price:200},
    {id:3 , title:'Product 3', price:300},
]


app.get("/" , (req, res)=>{
    res.render('home' , {title: 'Home' , products: products})
})

app.get("/about" , (req, res) =>{
    res.render('about' , {title: 'About'})
})


app.listen(port , ()=>{
    console.log(`Server is running on port ${port}`)
})