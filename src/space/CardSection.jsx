import { FaArrowRight } from "react-icons/fa"

const CardSection=({data})=>{
    const{heading,p_text,btn_text,img_url,vid_url,position}=data
    return(
        <div className="section">
            {
                img_url==null ?(
                    <video src={vid_url} autoPlay muted loop />
                ):(
                <img src={img_url} alt="" />
                )
            }
            <div className={`textarea ${position=="left"?"left":(position=="right"?"right":(position=="middle"?"middle":(position=="left-last"?"left-last":"textarea")))}`}>
                <h1>{heading}</h1>
                <p>{p_text}</p>
                <button>{btn_text} <span><FaArrowRight /></span></button>

            </div>

        </div>
    )
}
export default CardSection
