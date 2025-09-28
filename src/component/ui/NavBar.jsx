// import { FaCartShopping } from 'react-icons/fa6';
// import { Link } from 'react-router-dom'
// import styles from "./NavBar.module.css"

// const NavBar = () => {
//   return (
//     <nav className={'navbar navbar-expand-lg navbar-light bg-white shadow-sm py-3 ${styles.}'}></>
//     <div className="container"></div>
//         <Link className='navbar-brand fw-bold text-uppercase' to="/">PICKIIT</Link>
//         <button
//             className="navbar-toggler"
//         >

//         </button>

//   )
// }

// export default NavBar


// import { FaCartShopping } from 'react-icons/fa6';
// import { Link } from 'react-router-dom';
// import styles from "./NavBar.module.css"
// import NavBarLink from './NavBarLink';


// const NavBar = () => {
//   return (
//     <nav className={`navbar navbar-expand-lg navbar-light bg-white shadow-sm py-3 ${styles.stickyNavbar}`}>
//       <div className="container">
//         <Link className="navbar-brand fw-bold text-uppercase" to="/">PICKIIT</Link>
//         <button
//           className="navbar-toggler"
//           type="button"
//           data-bs-toggle="collapse"
//           data-bs-target="#navbarContent"
//           aria-controls="navbarContent"
//           aria-expanded="false"
//           aria-label="Toggle navigation"
//         >
//           <span className="navbar-toggler-icon"></span>
//         </button>
        
//         <div className="collapse navbar-collapse" id="navbarContent">
//           <NavBarLink />
//           <Link 
//             to="/cart" 
//             className={`btn btn-dark ms-3 rounded-pill position-relative ${styles.responsiveCart}`}
//           >
//             <FaCartShopping />
//             <span 
//               className="position-absolute top-0 start-100 translate-middle badge rounded-pill"
//               style={{ fontSize: '0.85rem', padding: '0.5em 0.65em', backgroundColor: '#60500C' }}
//             >
//               12
//             </span>
//           </Link>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default NavBar;








import React from 'react';
import { FaCartShopping } from 'react-icons/fa6';
import { Link } from 'react-router-dom';
import NavBarLink from './NavBarLink';

const NavBar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm py-3 sticky-top">
      <div className="container">
        <Link className="navbar-brand fw-bold text-uppercase" to="/">PICKIIT</Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarContent">
          <NavBarLink />
          <Link 
            to="/cart" 
            className="btn btn-dark ms-3 rounded-pill position-relative d-flex align-items-center"
          >
            <FaCartShopping className="me-1" />
            <span>Cart</span>
            <span 
              className="position-absolute top-0 start-100 translate-middle badge rounded-pill"
              style={{ 
                fontSize: '0.75rem', 
                padding: '0.25em 0.5em', 
                backgroundColor: '#dc3545',
                color: 'white'
              }}
            >
              12
            </span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;