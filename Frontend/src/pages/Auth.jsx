import { useState } from "react"
import { isValidPassword, isValidUserName,isDropDownDefault,isValidEmail } from "../utils/formValidation";
import { useNavigate } from 'react-router-dom';
import SignIn from "./SignIn";
import SignUp from "./SignUp";
import instance from "../config/axios.config";

function  Auth(){
    const [showForm,setShowForm] = useState(false)

    const [userDetail, setUserDetail] = useState({
        name:"",
        email:"",
        role:"",
        password:"",
        rePassword:"",
    });

    const [visible, setterVisible] = useState({
        name:false,
        email:false,
        role:false,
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
            const{name,role,email,password,rePassword} = userDetail

            if(!isValidUserName(name)){
                setterVisible({...visible,name:true});
                return ""
            }

            if(!isValidPassword(password)){
                setterVisible({...visible,password:true});
                return ""
            }

            if(!isValidEmail(email)){
                setterVisible({...visible,email:true});
                return ""
            }

            if(password !== rePassword){
                setterVisible({...visible, rePassword : true});
                return ""
            }            
            
            if(!isDropDownDefault(role)){
                setterVisible({...visible, role : true});
                return ""
            }

            setterVisible({
                name:false,
                email:false,
                role:false,
                password:false,
                rePassword:false
            })

            const signupData = {
                name : userDetail.name,
                mail : userDetail.email,
                role : userDetail.role,
                password : userDetail.password
            }

            
            instance.post('/user/signup',signupData)
                .then(()=>{
                    navigate('/');
                })
                .catch((err) => {
                    console.error("Error creating post",err.message);
                });

        }
        else{
            const loginData ={
                mail: validateUser.email,
                password: validateUser.password
            }

            instance.post('/user/login',loginData)
                .then((response)=>{
                        localStorage.setItem('Token',response.data.token)  
                        localStorage.setItem('role',response.data.role)              
                        navigate('/');
                    })
                    .catch((err) => {
                        setterVisible({...visible,email:true});
                        console.log("Error creating post",err.message);
                    });
        }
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