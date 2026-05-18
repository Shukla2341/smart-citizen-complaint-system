import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import AddEmployee from "./pages/AddEmployee";
import EmployeeList from "./pages/EmployeeList";
import AIRecommendation from "./pages/AIRecommendation";

function App() {

  return (

    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={<AddEmployee />}
        />

        <Route
          path="/employees"
          element={<EmployeeList />}
        />

        <Route
          path="/ai"
          element={<AIRecommendation />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;