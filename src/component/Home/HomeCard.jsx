import { BASE_URL } from '../../api';
import "./HomeCard.css"
import {Link} from "react-router-dom";

const HomeCard = ({product}) => {
  return (
    <div className={`col-md-3 col`}>
        <Link to={`/products/${product.slug}`} className={`link`}>
        <div className={`card`}>
            <div className={`cardImgWrapper`}>
                <img
                 src={`${BASE_URL}${product.image}`} 
                 className={`cardImgTop`}
                  alt="Product Image"
                   />
            </div>
            <div className={`cardBody`}>
                <h5 className={`${`cardTitle`} mb-1`}>{product.name}</h5>
                <h6 className={`cardText`}>{`$${product.price}`}</h6>
            </div>
        </div>
        </Link>
    </div>
  )
}

export default HomeCard;









// import React from 'react';
// import { BASE_URL } from '../../api';
// import { Link } from 'react-router-dom';
// import styles from "./HomeCard.module.css";
// import styles from "./HomeCard.module.css"; // Uncomment when CSS file is created

// const HomeCard = ({ product }) => {
//   return (
//     <div className="col-md-6 col-lg-4 mb-4">
//       <Link to={`product/${product.slug}`} className={styles.link}>
//         <div className="card h-100 shadow-sm border-0" style={{ borderRadius: '12px', overflow: 'hidden' }}>
//           <img 
//             src={`${BASE_URL}${product.image}`} 
//             className="card-img-top" 
//             alt={product?.name || 'Product'}
//             style={{ 
//               height: '200px', 
//               objectFit: 'cover',
//               transition: 'transform 0.3s ease'
//             }}
//             onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
//             onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
//           />
//           <div className="card-body d-flex flex-column" style={{ padding: '1.5rem' }}>
//             <h5 className="card-title" style={{ fontSize: '1.25rem', fontWeight: '600', color: '#333' }}>
//               {product?.name || 'Product Name'}
//             </h5>
//             <p className="card-text flex-grow-1" style={{ color: '#666' }}>
//               {product?.description || 'Product description goes here. This is a sample description for the product.'}
//             </p>
//             <div className="mt-auto">
//               <p className="h4 text-primary mb-3" style={{ fontWeight: 'bold' }}>
//                 ${product?.price || '99.99'}
//               </p>
//               <button 
//                 className="btn btn-primary w-100"
//                 style={{
//                   background: 'linear-gradient(45deg, #007bff, #0056b3)',
//                   border: 'none',
//                   borderRadius: '25px',
//                   padding: '0.75rem 1.5rem',
//                   transition: 'all 0.3s ease'
//                 }}
//                 onMouseOver={(e) => {
//                   e.target.style.transform = 'translateY(-2px)';
//                   e.target.style.boxShadow = '0 4px 12px rgba(0, 123, 255, 0.3)';
//                 }}
//                 onMouseOut={(e) => {
//                   e.target.style.transform = 'translateY(0)';
//                   e.target.style.boxShadow = 'none';
//                 }}
//               >
//                 Add to Cart
//               </button>
//             </div>
//           </div>
//         </div>
//       </Link>
//     </div>
//   );
// };

// export default HomeCard;