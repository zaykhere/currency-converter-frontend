import { Outlet } from "react-router-dom";
import Navbar from "../components/common/Navbar";

export default function MainLayout() {
  return (
    <>
      <div className="container py-4">

        <Navbar />

        <Outlet />

      </div>
    </>
  );
}