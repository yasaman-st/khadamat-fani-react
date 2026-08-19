import {BrowserRouter as Router, Routes, Route} from "react-router-dom"
import Home from "../pages/Home"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import AboutUs from "../pages/AboutUs"
import ContactUs from "../pages/ContactUs"
import Service from "../pages/Service"
import Agent from "../pages/Agent"
import Request from "../pages/Request"
const AppRouter = () => {
    return(
        <Router>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />}/> 
                <Route path="/aboutUs" element={<AboutUs />}/> 
                <Route path="/contactUs" element={<ContactUs />}/> 
                <Route path="/service" element={<Service />}/> 
                <Route path="/agent" element={<Agent />}/> 
                <Route path="/request" element={<Request />}/> 
            </Routes>
            <Footer />
        </Router>
    )
}
export default AppRouter