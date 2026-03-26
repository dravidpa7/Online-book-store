function Dropdown(props) {
    return(
        <div className="my-2">
            <label htmlFor='roleSelction' id="dropdownMenuButton" className="form-label mx-2">{props.labelName}</label>
            <select name="role" id="roleSelction" className='ms-2' 
                    onChange={(e)=>props.setterFunction(prev => ({...prev, [props.id]: e.target.value}))} required>
                <option value="select">select role</option>  
                <option value="buyer">buyer</option>  
                <option value="seller">seller</option>
            </select> 
        </div>
    )
    
}

export default Dropdown