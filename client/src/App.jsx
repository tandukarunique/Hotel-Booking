import React, { useEffect } from "react";
import Navbar from "./components/Navbar";
import { Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import AllRooms from "./pages/AllRooms";
import RoomDetails from "./pages/RoomDetails";
import MyBookings from "./pages/MyBookings";
import HotelReg from "./components/HotelReg";
import Layout from "./pages/HotelOwner/Layout";
import DashBoard from "./pages/HotelOwner/DashBoard";
import AddRoom from "./pages/HotelOwner/AddRoom";
import ListRoom from "./pages/HotelOwner/ListRoom";

const App = () => {
  const isOwnerPath = useLocation().pathname.includes("owner");

  useEffect(() => {
    // Set the config variables that the widget script expects
    window.CHATGURU_WIDGET_KEY = "pk_live_95c46c391a64";
    window.CHATGURU_API_URL = "https://api.chatdrill.com";

    // Create and append the widget loader script
    const widgetScript = document.createElement("script");
    widgetScript.type = "text/javascript";
    widgetScript.src = "https://api.chatdrill.com/widget-loader/widget.js";
    widgetScript.async = true;
    document.body.appendChild(widgetScript);

    return () => {
      document.body.removeChild(widgetScript);
      delete window.CHATGURU_WIDGET_KEY;
      delete window.CHATGURU_API_URL;
    };
  }, []);

  return (
    <div>
      {!isOwnerPath && <Navbar />}
      {false && <HotelReg />}

      <div className="min-h-[70vh]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/rooms" element={<AllRooms />} />
          <Route path="/rooms/:id" element={<RoomDetails />} />
          <Route path="/mybookings" element={<MyBookings />} />

          <Route path="/owner" element={<Layout />}>
            <Route index element={<DashBoard />} />
            <Route path="addroom" element={<AddRoom />} />
            <Route path="listroom" element={<ListRoom />} />
          </Route>
        </Routes>
      </div>

      <Footer />
    </div>
  );
};

export default App;