// import NavBar from '../component/ui/NavBar'
// import Footer from '../component/ui/Footer'
// import {Outlet} from 'react-router-dom'

// const MainLayout  = () => {
//   return (
//     <>
//     <NavBar />
//     <Outlet />
//     <Footer />
//     </>
//   )
// }

// export default MainLayout





import React from 'react';
import NavBar from '../component/ui/NavBar';
import Footer from '../component/ui/Footer';
import { Outlet } from 'react-router-dom';

const MainLayout = () => {
  return (
    <div className="min-vh-100 d-flex flex-column">
      <NavBar />
      <main className="flex-grow-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;