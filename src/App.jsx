import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import { Toaster } from "react-hot-toast";
// import HomePage from "./HomePage";

export default function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-center" reverseOrder={true} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<h1 className="">404 ERROR</h1>} />
      </Routes>
    </BrowserRouter>
  );
}
