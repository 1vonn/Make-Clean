import { BrowserRouter, Routes, Route  } from "react-router-dom";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import Home from "./pages/home/Home";
import About from "./pages/about/About";
import Order from "./pages/Orders/Order";
import ServiceProviderForm from "./pages/serviceprovider/ServiceProvider";
import Ad from "./pages/admin/Ad";
import Users from "./pages/adminUser/Users";
import AdminServiceProviders from "./pages/adminServiceStatus/Service";
import ApprovedServices from "./pages/Services/Aservices";
import BookNow from "./pages/Booking/Book";
import ApprovedService from "./pages/ApprovedServices/Approved";
import RejectedServices from "./pages/RejectedServices/Rejected";
import RateService from "./pages/RatingService/Rating";
import Profile from "./pages/CustomerProfile/Customerprofile";
import AdminOrders from "./pages/adminorders/AdminOrders";
import RatedServices from "./pages/Ratedservices/RatedServices";
import ProviderProfile from "./pages/providerprofile/ProviderProfile";
// import ProviderStatus from "./pages/providerStatus/ProviderStatus"
import ForProvider from "./pages/providerStatus/ForProvider";




function App() {
  return(
    <>
    <BrowserRouter>
    <Header/>
    <Routes>
<Route path="/" element={<Home/>}/>
<Route path="/aboutus" element={<About/>}/>
<Route path="/serviceProvider" element={<ServiceProviderForm/>}/>
<Route path="/admin" element={<Ad/>}/>
<Route path="/customer" element={<Users/>}/>
<Route path="/serviceproviders" element={<AdminServiceProviders/>}/>
<Route path="/services" element={<ApprovedServices/>}/>
<Route path="/booknow" element={<BookNow/>}/>
<Route path="/approvedserviceproviders" element={<ApprovedService/>}/>
<Route path="/rejectedserviceproviders" element={<RejectedServices/>}/>
<Route path="/rateservice/:serviceId" element={<RateService/>}/>
<Route path="/MYprofile" element={<Profile />} />
<Route path="/order" element={<Order />} />
<Route path="/bookings" element={<AdminOrders />} />
<Route path="/ratedservices" element={<RatedServices />} />
<Route path="/my-profile" element={<ProviderProfile />} />
<Route path="/service-status" element={<ForProvider />} />
    </Routes>
    <Footer/>
    </BrowserRouter>
    </>
  )
}
export default App;