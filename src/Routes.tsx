import { BrowserRouter, Route, Routes } from "react-router-dom";
import App from "./App";
import Home from "./Components/Home";
import Nav from "./Components/Nav";
import About from "./Components/About";
import Contact from "./Components/Contact";
import Work from "./Components/Work";


function AppRoutes() {
    return (
        <BrowserRouter>
        <Nav/>
            <Routes>
                <Route index element={<App />} />
                <Route path="Home" element={<App/>}/>
                <Route path="Home" element={<Home />} />
                <Route path="About" element={<About />} />
                <Route path="Work" element={<Work />} />
                <Route path="Contact" element={<Contact />} />
            </Routes>
        </BrowserRouter>
    )
}
export default AppRoutes;