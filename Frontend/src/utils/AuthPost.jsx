import axios from "axios";
import { useNavigate } from 'react-router-dom';


export const authPost=()=> function (END_POINT, data,visible=null,setterVisible=null,){

    const navigate = useNavigate();

    axios({url:(import.meta.env.VITE_BASE_URL + END_POINT),data,method:"POST"})
        .then(()=>{
            navigate('/')
        })
        .catch((err) => {
            setterVisible({...visible,email:true});
            console.error("Error creating post",err.message);
        });

}
