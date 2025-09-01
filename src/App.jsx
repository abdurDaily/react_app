import React from "react";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import { Outlet } from "react-router";

const App = () => {
  return (
    <div>
      <Header />
      <Outlet />
      <Footer />
      {/* lkj */}
    </div>
  );
};

export default App;
