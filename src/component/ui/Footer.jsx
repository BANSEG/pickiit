import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";


const Footer = () => {
  return (
   <footer className="py-3" style={{ backgroundColor: '#6050DC', color: 'white' }}>
    <div className='container text-center'>
        {/* Quick Links Section */}
        <div className='mb-2'>
            <a href="#" className='text-white text-decoration-none mx-2'>Home</a>
            <a href="#" className='text-white text-decoration-none mx-2'>About</a>
            <a href="#" className='text-white text-decoration-none mx-2'>Shop</a>
            <a href="#" className='text-white text-decoration-none mx-2'>Contact</a>
        </div>


        {/* Social Media Icons Section */}
        <div className='mb-2'>
            <a href="#" className='text-white mx-2'><FaFacebook/></a>
            <a href="#" className='text-white mx-2'><FaTwitter/></a>
            <a href="#" className='text-white mx-2'><FaInstagram/></a>
        </div>

        {/* Copyright Section*/}
        <p className='small mb-0'>&copy; 2025 Pickiit</p>

    </div>
   </footer>
  )
}

export default Footer





// import React from 'react';
// import { Link } from 'react-router-dom';

// const Footer = () => {
//   return (
//     <footer className="bg-dark text-light mt-5">
//       <div className="container py-4">
//         <div className="row">
//           <div className="col-md-4 mb-4">
//             <h5 className="text-uppercase fw-bold mb-3">PICKIIT</h5>
//             <p className="mb-3">
//               Your one-stop destination for quality products at amazing prices. 
//               Shop with confidence and enjoy fast delivery.
//             </p>
//           </div>
          
//           <div className="col-md-4 mb-4">
//             <h6 className="text-uppercase fw-bold mb-3">Quick Links</h6>
//             <ul className="list-unstyled">
//               <li className="mb-2">
//                 <Link to="/" className="text-light text-decoration-none">Home</Link>
//               </li>
//               <li className="mb-2">
//                 <Link to="/products" className="text-light text-decoration-none">Products</Link>
//               </li>
//               <li className="mb-2">
//                 <Link to="/about" className="text-light text-decoration-none">About</Link>
//               </li>
//               <li className="mb-2">
//                 <Link to="/contact" className="text-light text-decoration-none">Contact</Link>
//               </li>
//             </ul>
//           </div>
          
//           <div className="col-md-4 mb-4">
//             <h6 className="text-uppercase fw-bold mb-3">Contact Info</h6>
//             <ul className="list-unstyled">
//               <li className="mb-2">
//                 <i className="fas fa-envelope me-2"></i>
//                 info@pickiit.com
//               </li>
//               <li className="mb-2">
//                 <i className="fas fa-phone me-2"></i>
//                 +1 (555) 123-4567
//               </li>
//               <li className="mb-2">
//                 <i className="fas fa-map-marker-alt me-2"></i>
//                 123 Shopping St, City, State
//               </li>
//             </ul>
//           </div>
//         </div>
        
//         <hr className="my-4" />
        
//         <div className="text-center">
//           <p className="mb-0">&copy; 2024 PICKIIT. All rights reserved.</p>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;