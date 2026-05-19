import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import ComplaintForm from "./pages/ComplaintForm.jsx";
import ComplaintList from "./pages/ComplaintList.jsx";
import AIRecommendation from "./pages/AIRecommendation.jsx";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<ComplaintForm />} />
        <Route path="/list" element={<ComplaintList />} />
        <Route path="/ai" element={<AIRecommendation />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;