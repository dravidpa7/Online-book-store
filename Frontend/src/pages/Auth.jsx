import { useState } from "react"
import { isValidPassword, isValidUserName } from "../utils/formValidation";
import { useNavigate } from 'react-router-dom';
import SignIn from "./SignIn";
import SignUp from "./SignUp";


function  Auth(){
    const [showForm,setShowForm] = useState(false)

    const [userDetail, setUserDetail] = useState({
        name:"",
        email:"",
        password:"",
        rePassword:"",
    });

    const [visible, setterVisible] = useState({
        name:false,
        email:false,
        password:false,
        rePassword:false,
    });

    const [validateUser, setValidateUser] = useState({
        email:"",
        password:""
    })
    
    
    const navigate = useNavigate();

    function handelSubmit(event,showForm){
        event.preventDefault();

        if(showForm){
            const{name,password,rePassword} = userDetail

            if(!isValidUserName(name)){
                setterVisible({...visible,name:true});
                return ""
            }

            if(!isValidPassword(password)){
                setterVisible({...visible,password:true});
                return ""
            }

            if(password !== rePassword){
                setterVisible({...visible, rePassword : true});
                return ""
            }
            
            setterVisible({
                name:false,
                email:false,
                password:false,
                rePassword:false
            })

            navigate('/home');
        }
        // else{
        //     console.log("working")
        // }


    }

    return(
        <div className='d-flex justify-content-center align-items-center' style={{ height: "100vh", backgroundColor: 'white' }}>
        <form onSubmit={(event)=>handelSubmit(event,showForm)}  className='container bg-white  p-4 p-md-5  rounded-5 col-md-4 col-sm-12 col-md-6 shadow-lg'>
              {
                showForm ? 
                <SignUp 
                    setterFunction={setShowForm} 
                    userDetail={userDetail} 
                    setUserDetail={setUserDetail} 
                    visible={visible} 
                    setterVisible={setterVisible}
                /> 
                : <SignIn 
                    setterFunction={setShowForm} 
                    validateUser={validateUser} 
                    setValidateUser={setValidateUser}
                    visible={visible} /> 
            }
            </form>
        </div>  
    )
}


export default Auth