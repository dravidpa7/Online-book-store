export const uploadFile = async (file) => {
    
    try {
        
        let newFile = { "fileName" : file.originalname , "url":file.path };
        
        return newFile
        
    } catch (error) {

        throw error;

    }
}