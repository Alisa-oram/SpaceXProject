import Copyright from "../Copyright"
import Footlist from "../Footlist"
import Footlogo from "./Footlogo"

const Footer=()=>{
    return(
        <div className="footer">
            <Footlogo/>
            <Footlist/>
            <Copyright/>

        </div>

    )
}
export default Footer