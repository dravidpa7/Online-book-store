import Inputbox from '../components/Inputbox';
import Button from '../components/Button';
import '../index.css'
import ErrorLabel from '../components/ErrorLabel';
import Dropdown from '../components/DropDown';

function SignUp({
        setterFunction,
        userDetail,
        setUserDetail,
        visible,
    }){


  return (
    <>
        <h3 className='mb-4'>Please Fill out form to Register!</h3>
          <Inputbox
              inputType = {"text"}
              placeHolder = {"Enter user name"}
              intialValue = {userDetail}
              setterFunction = {setUserDetail}
              id= "name"
              labelData = "Username"
          />
          <ErrorLabel
              type={visible.name}
              text="Enter valid user name"
          />

          <Inputbox
              inputType = {"email"}
              placeHolder = {"Enter email id"}
              intialValue = {userDetail}
              setterFunction = {setUserDetail}
              id= "email"
              labelData="Email"
          />
          <ErrorLabel
              type={visible.email}
              text="Enter valid email id ex: sample@gmail.com"
          />
          
          <Dropdown 
            name='role'
            labelName="select role"
            id='role'
            initialValue={userDetail}
            setterFunction={setUserDetail} 
            />

          <ErrorLabel
                type={visible.role}
                text="Role should not default"
            />

          <Inputbox
              inputType = {"password"}
              placeHolder = {"Enter your password"}
              intialValue = {userDetail}
              setterFunction = {setUserDetail}
              id= {"password"}
              labelData={"Password"}
          />
          <ErrorLabel
              type={visible.password}
              text="Enter valid password"
              info={`* Password should contain min 8 charecter
                    constrain min  - 1 capital letter
                                   - 1 small letter
                                   - 1 number
                                   - 1 special charecter`}
          />


          <Inputbox
              inputType = {"password"}
              placeHolder = {"Re Enter your password"}
              intialValue = {userDetail}
              setterFunction = {setUserDetail}
              labelData={"Re enter password"}
              id= {"rePassword"}
          />
        
            <ErrorLabel
                type={visible.rePassword}
                text="password does not matched"
            />

          <Button buttonName="Sign up" />
          <p className='m-2'>Yes I have an account ? <span className='fw-bold text-primary' role="button" onClick={()=> setterFunction(false)}> Login </span></p>   
    </>

  );

}

export default SignUp