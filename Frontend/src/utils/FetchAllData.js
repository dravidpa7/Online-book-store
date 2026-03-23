import axios from "axios";

function FetchAllData(END_POINT){
    let data = null
    async function fetchData() {
        axios.get(import.meta.env.VITE_BASE_URL+END_POINT,{
                headers:{
                    'Authorization':ACCESS_TOKEN
                }
            })
            .then((response)=>{
                setProducts(response.data);
            })
            .catch((err) => {
                console.info("Error creating post",err.message);
            });
    
    fetchData();

    return data
}

export default FetchAllData