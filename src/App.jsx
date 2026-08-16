import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Agent from "./Agent";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Agent" element={<Agent />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;