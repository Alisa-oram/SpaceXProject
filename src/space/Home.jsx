import section1 from "../assets/section1.mp4";
import section2 from "../assets/section2.jpg";
import section3 from "../assets/section3.mp4";
import section4 from "../assets/section4.jpg";
import section5 from "../assets/section5.mp4";
import Navbar from "./Navbar"
import CardSection from "./CardSection"
import Footer from "./Foot";

let sections=[
    {
        heading:"Making life multiplanetary",
        p_text:"SpaceX was founded under the belief that a future where humanity is out exploring the stars is fundamentally more exciting than one where we are not.",
        btn_text:"exlpore",
        img_url:null,
        vid_url:section1,
        position:"middle"
    },
    {
        heading:"Revolutionizing space technology",
        p_text:"SpaceX’s Starship spacecraft and Super Heavy rocket is a fully reusable transportation system designed to carry both crew and cargo to Earth orbit, the Moon, Mars, and beyond.",
        btn_text:"learn more",
        img_url:section2,
        vid_url:null,
        position:"right"
    },
    {
        heading:"World’s leading launch service provider",
        p_text:"SpaceX leads the world in launches with its reliable, reusable rockets and is developing the fully and rapidly reusable rockets necessary to transform humanity’s ability to access space into something as routine as air travel.",
        btn_text:"reserve your ride",
        img_url:null,
        vid_url:section3,
        position:"left"
    },
    {
        heading:"Advancing human spaceflight",
        p_text:"Since returning human spaceflight capabilities to the United States in 2020, SpaceX is helping build a new era where not just hundreds of people, but thousands and ultimately millions will be able to explore space.",
        btn_text:"join a mission",
        img_url:section4,
        vid_url:null,
        position:"right"
    },
    {
        heading:"Delivering high-speed internet from space",
        p_text:"Starlink is the world’s most advanced satellite constellation in low-Earth orbit, delivering reliable broadband internet capable of supporting streaming, online gaming, video calls, and more.",
        btn_text:"order now",
        img_url:null,
        vid_url:section5,
        position:"left-last"
    },

]

const Home=()=>{
    return(
        <div>
            <Navbar/>
        {
            sections.map((obj)=>{
                return <CardSection data={obj}/>

            })
        }
        <Footer/>

        </div>
        
    )
}
export default Home