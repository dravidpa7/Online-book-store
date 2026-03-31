import  instance  from "../config/axios.config";

export const postRequest =  function () {
    instance.post('http://localhost:3000/api/v1/user/order')
        .then((response)=>{
            console.log(response); 
        })
        .catch((err) => {
            console.info("Error creating post",err.message);
        });
}


export const fetchData = async function (queryParamValue,setProducts) {
 instance.get(`/user/search?filter=${queryParamValue}`)
        .then((response)=>{
            setProducts(response.data);
        })
        .catch((err) => {
            console.info("Error creating post",err.message);
        });
    }


export const fetchProductData = async function (setProducts) {
 instance.get(`/products`)
        .then((response)=>{
            console.log("🚀 ~ fetchProductData ~ response:", response.data)
            
            setProducts(response.data);
        })
        .catch((err) => {
            console.info("Error creating post",err.message);
        });
    }