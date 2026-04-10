import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import PlanTrip from "./pages/PlanTrip";
import Chat from "./pages/AIchat";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/plan" element={<PlanTrip />} />
        <Route path="/chat" element={<Chat />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;