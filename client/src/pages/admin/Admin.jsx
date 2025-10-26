
import { Link } from 'react-router-dom';
import './admin.css';

const AdminPage = () => {
  return (
    <div className='admin-dashboard'>
        <p>Select a section to manage services and customers.</p>
     <ol className='admin-header'>
     <li className='header-nav-item'><Link to="/customer">Customers</Link></li>
     <li className='header-nav-item'><Link to="/serviceproviders">Service Providers</Link></li>
     <li className='header-nav-item'><Link to="/bookings">Orders</Link></li>
      
        <h1>Welcome to the Admin Dashboard</h1>
       
        </ol>
    </div>
  );
};


export default AdminPage;
