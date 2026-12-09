import { Routes, Route, BrowserRouter } from "react-router-dom";
import Home from './pages/Home'
import Contact from './pages/Contact'
import ProductDetail from "./pages/ProductDetail";
import Machines from "./pages/Machines";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/productdetail" element={<ProductDetail />} />
        <Route path="/machines" element={<Machines />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App