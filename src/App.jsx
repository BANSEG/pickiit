// import { BrowserRouter, Routes, Route } from "react-router-dom"
// import MainLayout from "./Layout/MainLayout"
// import HomePage from "./component/Home/HomePage"

// const App = () => {
//   return (
//     <BrowserRouter>
//     <Routes>
//       <Route path="/" element={<MainLayout />}>
//       <Route index element={<HomePage/>}/>
//       </Route>
//     </Routes>
//     </BrowserRouter>
//   )
// }

// export default App



// In App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./Layout/MainLayout"; // Make sure this path is correct
import HomePage from "./component/Home/HomePage";
import NotFoundPage from "./component/ui/NotFoundPage";
import ProductPage from "./component/product/ProductPage";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="products/:slug" element={<ProductPage />} />
          <Route path="*" element={<NotFoundPage/>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;






