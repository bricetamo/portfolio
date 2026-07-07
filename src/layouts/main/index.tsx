import React from "react";
import { Outlet } from "react-router";
// import Footer from "./Footer";
import Header from "./Header";

const MainLayout: React.FC = () => {
  return (
    <>
      <Header />
      <main className="min-s-screen">
        <Outlet />
      </main>
      {/* <Footer/> */}
    </>
  );
};

export default MainLayout;
