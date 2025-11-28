import express from 'express';
import { getAllBooks, getBookById , addBook , updateByIdBook , deleteBookById} from '../controllers/book-controllers.js';

export const router = express.Router();

router.get('/get' ,getAllBooks)
router.get('/get/:id' , getBookById)
router.post('/add' , addBook)
router.put('/update/:id' , updateByIdBook)
router.delete('/delete/:id' , deleteBookById)

