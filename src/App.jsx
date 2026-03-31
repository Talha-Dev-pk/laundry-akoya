import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import About from "./pages/About";
import BookNow from "./pages/BookNow";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import ForgetPassword from "./pages/ForgetPassword";

// Layouts
import MainLayout from "./layouts/MainLayout";
import AuthLayout from "./layouts/AuthLayout";

// Context Provider (now imported from LanguageProvider.jsx)
import { LanguageProvider } from "./context/LanguageProvider";

function App() {
   return (
      <LanguageProvider>
         <BrowserRouter>
            <Routes>
               <Route element={<MainLayout />}>
                  <Route path="/" element={<Home />} />
                  <Route path="/services" element={<Services />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/book-now" element={<BookNow />} />
               </Route>
               <Route element={<AuthLayout />}>
                  <Route path="/login" element={<Login />} />
                  <Route path="/signup" element={<SignUp />} />
                  <Route path="/forgetPassword" element={<ForgetPassword />} />
               </Route>


              
            </Routes>
         </BrowserRouter>
      </LanguageProvider>
   );
}

export default App;
