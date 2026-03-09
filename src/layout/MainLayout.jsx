import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";

function MainLayout() {
  return (

    <div className="
    min-h-screen
    w-full
    bg-gradient-to-br from-[#6b7bc0] to-[#4c5c91]
    ">

      {/* Navbar */}
      <Navbar />

      {/* Page Content */}
      <div className="pt-[150px]">

        <Outlet />
       <Footer/>


      </div>

    </div>

  );
}

export default MainLayout;