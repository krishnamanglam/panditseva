import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import PanditListPage from "./pages/PanditListPage";
import PanditDetailPage from "./pages/PanditDetailPage";
import BookingPage from "./pages/BookingPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/pandits" element={<PanditListPage />} />
        <Route path="/pandit/:id" element={<PanditDetailPage />} />
        <Route path="/book/:id" element={<BookingPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
