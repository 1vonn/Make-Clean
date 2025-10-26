// import "./ProviderOrder";

import ProviderOrder from "./ProviderOrder";
import ProviderStatus from "./ProviderStatus";
import "./ForProvider.css";
const ForProvider  = () => {
    return(
        <section className="for">
           <div className="subheading"> <h2>View service status and track your order</h2></div>
            <div className="sections"><ProviderStatus/>
            <ProviderOrder/>
            </div>
        </section>
    )
}
export default ForProvider;