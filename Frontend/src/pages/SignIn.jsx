import Inputbox from '../components/Inputbox';
import Button from '../components/Button';
import ErrorLabel from "../components/ErrorLabel";

function SignIn({
        setterFunction,
        validateUser,
        setValidateUser,
        visible,
    }){

    return(
        <>
            <h4>Welcome Back!</h4>
            <Inputbox
                inputType = {"email"}
                placeHolder = {"Email id"}
                intialValue = {validateUser}
                setterFunction = {setValidateUser}
                id= {"email"}
                labelData={"email"}
            />

            <Inputbox
                inputType = {"password"}
                placeHolder = {"Password"}
                intialValue = {validateUser}
                setterFunction = {setValidateUser}
                id= "password"
                labelData="password"
            />

            <ErrorLabel
                type={visible.email}
                text="check user id or email"
            />

            <Button buttonName={'Login'} />
            <p className='m-2'>Don't have an account?<span className='fw-bold text-primary' role="button" onClick={()=> setterFunction(true)}> Register </span></p>   

        </>
    )

}

export default SignIn