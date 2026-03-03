import Navbut from "../Navbut"
import Baricon from "./baricon"
import List from "./List"
import Logo from "./logo"
const Navbar=()=>{
    return(
        <div className="navbar">
            <Logo/>
            <List/>
            <Navbut/>
            <Baricon/>

        </div>


        
    )
}
export default Navbar