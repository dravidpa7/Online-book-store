import jwt from 'jsonwebtoken'
import "dotenv/config";

function verifyToken(req,res,next){
    const token = req.headers.authorization;
    const SECRATE_KEY= process.env.SECRATE_KEY
    console.log("Token check");
    
    if(!token) return res.status(401).send('access denied')
    
    try {
        const verified = jwt.verify(token,SECRATE_KEY);
        console.log("🚀 ~ verifyToken ~ verified:", verified)
        console.log("Token verified");

        req.user = verified

        next();
        
    } catch (error) {
        res.status(400).send('Invalid token')
    }

}

export default verifyToken