import { Routes, Route } from "react-router-dom";
import Sevices from '../components/Services'
import Home from "../components/Home";
import About from "../components/About"
import Contact from '../components/Contact'
import Account from  '../components/Account'
function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/services" element={<Sevices/>}/>
      <Route path="/about" element={<About/>}/>
       <Route path="/contact" element={<Contact/>}/>
        <Route path="/account" element={<Account/>}/>
    </Routes>
  );
}

export default AppRoutes;