import Dishwashing1 from '../../assets/Dishwashing1.jpg';
import Housecleaning4 from '../../assets/Housecleaning4.jpg';
import './service.css';
const Services = () =>{
    return(
        <div className="service">
            <h2>Our Services from Diffrent Service Providers</h2>
            <div className="service-list">
                <div className="service-list1">
                <img src={Dishwashing1} alt="image"></img>
            {/* <p>Best dish washing services</p> */}
            <h2>Dish washing services</h2>
            <p>
               <a href="/aboutus">Book Now</a>
            </p>
                </div>
                <div className="service-list2">
                <img src={Housecleaning4} alt="image"></img>
            {/* <p>Best House Cleaning services</p> */}
            <h2>House Cleaning services</h2>
            <p>
               <a href="/aboutus">Book Now</a>
            </p>
                </div>
            </div>
        </div>
    )
}
export default Services