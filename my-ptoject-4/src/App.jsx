import Header from "./HeaderComponent/Header";
import Navbar from "./NavbarComponent/Navbar";
import { Routes, Route } from "react-router-dom";
import Product from "./ProductComponent/Product";

function App() {
 
  return (
    <>

      <Navbar />
      <Routes>
        <Route path="/" element={<Header />}  />
        <Route path="/product" element={<Product />} />
      </Routes>
    </>
  );
}

export default App;
