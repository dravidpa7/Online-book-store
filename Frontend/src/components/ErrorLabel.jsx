
function ErrorLabel(prop){

    return(
        <>
            {prop.type && <p className="text-danger"><i class="bi bi-exclamation-triangle"></i> {prop.text}</p>}
        </>
    )
}

export default ErrorLabel