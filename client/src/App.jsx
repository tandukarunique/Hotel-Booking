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
    const widgetScript = document.createElement("script");
    widgetScript.src = "https://uat.chatboq.com/widget.js";
    widgetScript.setAttribute(
      "data-orgId",
      "e4ef84bd-1bff-43ed-9a99-918cc47322a2",
    );
    widgetScript.async = true;

    const previewScript = document.createElement("script");
    previewScript.src = "https://uat.chatboq.com/live-preview.js";
    previewScript.setAttribute(
      "data-widget-origin",
      "https://uat.chatboq.com/",
    );
    previewScript.async = true;

    document.body.appendChild(widgetScript);
    document.body.appendChild(previewScript);

    return () => {
      document.body.removeChild(widgetScript);
      document.body.removeChild(previewScript);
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