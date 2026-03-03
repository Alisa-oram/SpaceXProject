const Footlist=()=>{
    let list=["careers","updates","privacy policy","suppliers"]
    return(
        <div className="footlist">
            {
                 list.map((data)=>{
                    return(
                        <p>{data}</p>
                    )
                   
                 })

            }
        </div>
       
    )
}
export default Footlist