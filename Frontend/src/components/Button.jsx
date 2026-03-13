
function Button({buttonName}){

    return(
        <div className="text-center mt-2 container-fluid">
            <button className="btn container-fluid text-white bg-primary" type="submit">{buttonName}</button>
        </div>
    )
}

export default Button