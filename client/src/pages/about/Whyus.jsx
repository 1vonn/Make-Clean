import { MdOutlineCreditScore } from "react-icons/md";
import { MdOutlineEventAvailable } from "react-icons/md";
import { VscWorkspaceTrusted } from "react-icons/vsc";
import './whyus.css'
 const Whyus = () => {
    return(
<div className="whyus">
    <h2>Why Choose Us</h2> 
    <div className="whyus-list">
        <div className="whyus-list1">
            <div className="whyus-icon"><MdOutlineCreditScore /></div>
            <h2>Trusted Proffesionals</h2>
        </div>
        <div className="whyus-list1">
            <div className="whyus-icon"><MdOutlineEventAvailable /></div>
            <h2>Next Day Availability</h2>
        </div>
        <div className="whyus-list1">
            <div className="whyus-icon"><VscWorkspaceTrusted /></div>
            <h2>100% Satisfaction</h2>
        </div>
    </div>
    </div>
    )
 }
 export default Whyus;