import { jwtDecode } from "jwt-decode";


function checkUserBuyer(req,res,next){
    const token = req.headers.authorization;
    const decoded = jwtDecode(token);
    try {
        if(decoded.userRole == 'buyer' || decoded.userRole == 'seller' || decoded.userRole == 'admin'){
            next()
        }
    }  catch (error) {
        res.status(400).send('Invalid user')
    }
}

function checkUserSeller(req,res,next){
    const token = req.headers.authorization;
    const decoded = jwtDecode(token);
    try {
        if(decoded.userRole == 'seller' || decoded.userRole == 'admin'){
            next()
        }
    }  catch (error) {
        res.status(400).send('Invalid user')
    }
    
}

function checkUserAdmin(req,res,next){
    const token = req.headers.authorization;
    const decoded = jwtDecode(token);
    try {
        if(decoded.userRole == 'admin'){
            console.log("Verified");
            next()
        }
        else{
            res.status(401).send("Un authorized user")
        }
    }  catch (error) {
        res.status(400).send('Invalid user')
    }
}

export {checkUserBuyer,checkUserSeller,checkUserAdmin} 