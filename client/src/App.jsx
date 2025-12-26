import { Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Home from "./pages/Home";
import Vision from "./pages/Vision";
import Belief from "./pages/Belief";
import WhoFor from "./pages/WhoFor";
import Training from "./pages/Training";
import Curriculum from "./pages/Curriculum";
import Interview from "./pages/Interview";
import Mernians from "./pages/Mernians";
import Apply from "./pages/Apply";
import NotFound from "./pages/NotFound";
import MernFullStack from "./pages/courses/MernFullStack";
import FrontendMastery from "./pages/courses/FrontendMastery";
import BackendMastery from "./pages/courses/BackendMastery";




export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/vision" element={<Vision />} />
        <Route path="/belief" element={<Belief />} />
        <Route path="/who-for" element={<WhoFor />} />
        <Route path="/training" element={<Training />} />
        <Route path="/curriculum" element={<Curriculum />} />
        <Route path="/interview-readiness" element={<Interview />} />
        <Route path="/mernians" element={<Mernians />} />
        <Route path="/apply" element={<Apply />} />
        <Route path="/courses/mern-fullstack" element={<MernFullStack />} />
        <Route path="/courses/frontend-mastery" element={<FrontendMastery />} />
        <Route path="/courses/backend-mastery" element={<BackendMastery />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
}
