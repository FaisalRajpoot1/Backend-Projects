import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
import connectDB from './database/db.js';
import { router as bookRoutes } from './routes/book-routes.js';

const app = express()

const port = process.env.PORT || 3000;

app.use(express.json());
app.use('/api/books' , bookRoutes)

app.get('/' ,(req, res) => {
    console.log('Book Store API is running');
}
)

connectDB()
app.listen(port , () => {
    console.log(`Server is running on port ${port}`)
})