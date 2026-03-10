import { useState } from "react";
import Inputbox from '../components/Inputbox';
import Button from '../components/Button';


function SignIn({
        setterFunction,
        visible,
    }){
    const [validateUser, setValidateUser] = useState({
        email:"",
        password:""
    })
    
    const handleUserInput = (id,e) =>{
        setterFunction(prev => ({...prev, [id]: e}))
    }

    return(
        <>
            <h4>Welcome Back!</h4>
            <Inputbox
                inputType = {"text"}
                placeHolder = {"User name"}
                intialValue = {validateUser}
                setterFunction = {setValidateUser}
                id= {"userName"}
                labelData={"userName"}
                handleFunction = {handleUserInput}
            />
            {visible.name && <p className="text-danger"> <i className="bi bi-exclamation-triangle"></i> Enter valid user name</p>}

            <Inputbox
                inputType = {"password"}
                placeHolder = {"Password"}
                intialValue = {validateUser}
                setterFunction = {setValidateUser}
                id= "password"
                labelData="password"
            />
            {visible.name && <p className="text-danger"> <i className="bi bi-exclamation-triangle"></i> Enter valid user name</p>}


            <Button buttonName={'Login'} />
            <p className='m-2'>Don't have an account?<span className='fw-bold text-primary' role="button" onClick={()=> setterFunction(true)}> Register </span></p>   

        </>
    )

}

export default SignIn