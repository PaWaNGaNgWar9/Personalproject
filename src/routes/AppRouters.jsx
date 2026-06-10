import { Routes, Route } from "react-router-dom";
import Sevices from '../components/Services'
import Home from "../components/Home";
import About from "../components/About"
import Contact from '../components/Contact'
import Account from  '../components/Account'
import MailingList from '../components/MailingList'
import Events from '../components/Events'
function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/services" element={<Sevices/>}/>
      <Route path="/about" element={<About/>}/>
       <Route path="/contact" element={<Contact/>}/>
        <Route path="/account" element={<Account/>}/>
        <Route path="/mailinglist" element={<MailingList/>}/>
        <Route path="/events" element={<Events/>}/>
    </Routes>
  );
}

export default AppRoutes;