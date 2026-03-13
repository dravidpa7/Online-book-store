
export default function Inputbox(
        {
        inputType ,
        placeHolder ,
        intialValue,
        setterFunction , 
        id,
        acceptType
        }
    )
{

   return (
    <div className="my-2 text-start">
        <input id={id} type={inputType} value={intialValue.id} placeholder={placeHolder} autoComplete="off"  accept={acceptType}
               className="form-control border-0 border-bottom text-black" onChange={(e)=>setterFunction(prev => ({...prev, [id]: e.target.value}))} required /> 
    </div>
   )

}