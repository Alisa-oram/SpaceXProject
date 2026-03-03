const List=()=>{
    let list=["Vehicles","Launches","Human Spaceflight","Rideshare","Starlink","Starshield","XMLSerializer","Company","shop"]
    return(
        <div className="list">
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
export default List