import { v4 as uuidv4 } from 'uuid';
import * as service from '../service/service.js';
import handleBooksData from '../model/CreateBook.js';

export const postBook = async (req,res) => {
    try {
        const {bookName,
                category,
                price,
                descrption,
                stock} = req.body
        
        const updateBy = req.user.userId
        

        let response = await service.uploadFile(req.file);
        let removedPath = response.url.split("/home/Dravid/CD/Project/Online-book-store/Backend/src").pop();

        const bookCreation = await handleBooksData.create(
            {
                bookId: uuidv4(),
                bookName,
                category,
                price,
                descrption,
                filePath: removedPath,
                stock,
                updatedBy:updateBy
            }
        )
        res.status(201).send(bookCreation);

    } catch (error) {
        res.send({ errorName:error.name, errorMessage:error.message });   
    }
}