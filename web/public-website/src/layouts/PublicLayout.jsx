import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function PublicLayout() {
  return (
    <div className="public-layout">

      <Navbar />

      <main style={{ minHeight: "75vh" }}>
        <Outlet />
      </main>

      <Footer />

    </div>
  );
}