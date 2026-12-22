import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { SearchProvider } from "./context/SearchContext";
import ScrollToTopButton from "./components/utilities/ScrollToTopButton";

import IntroPage from "./components/screens/IntroPage";
import Home from "./components/screens/Home";
import ProductDetails from "./components/screens/ProductDetails";
import Description from "./components/screens/Description";

const App = () => {
  return (
    <BrowserRouter>
      <SearchProvider>
        <Routes>
          <Route path="/" element={<IntroPage />} />
          <Route path="/products" element={<Home />} />
          <Route path="/productdetails/:slug" element={<ProductDetails />} />
          <Route path="/description/:slug" element={<Description />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ScrollToTopButton />
      </SearchProvider>
    </BrowserRouter>
  );
};

export default App;