
function ErrorLabel(prop){

    return(
        <>
            {prop.type && <p className="text-danger"><i className="bi bi-exclamation-triangle"></i> {prop.text}</p>}
            {prop.type && <p className="text-primary">{prop.info}</p>}
        </>
    )
}

export default ErrorLabel