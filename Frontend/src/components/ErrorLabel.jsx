
function ErrorLabel(prop){

    return(
        <>
            {prop.type && <p className="text-danger"><i className="bi bi-exclamation-triangle"></i> {prop.text}</p>}
        </>
    )
}

export default ErrorLabel