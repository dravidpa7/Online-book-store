import { instance } from "../config/axios.config";

export const postRequest =  function () {
    instance.post('http://localhost:3000/api/v1/user/order')
        .then((response)=>{
            console.log(response); 
        })
        .catch((err) => {
            console.info("Error creating post",err.message);
        });
}