import React from "react";
import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Home from "./pages/Home";
import ProjectDetails from "./pages/ProjectDetails";
import Nav from "./components/Nav";
import { ThemeProvider } from "./context/ThemeContext";
import { useTheme } from "./context/useTheme";

function AppShell() {
  const { theme } = useTheme();

  return (
    <div>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug" element={<ProjectDetails />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <ToastContainer
        theme={theme}
        position={
          typeof window !== "undefined" && window.innerWidth < 640
            ? "top-center"
            : "top-right"
        }
        autoClose={2800}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        style={{ zIndex: 99999, top: "80px" }}
      />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppShell />
    </ThemeProvider>
  );
}

export default App;
