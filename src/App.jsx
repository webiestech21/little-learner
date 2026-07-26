import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home/Home";
import English from "./pages/English/English";
import Numbers from "./pages/Numbers/Numbers";
import Story from "./pages/Story/Story";
import Parent from "./pages/Parent/Parent";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/english" element={<English />} />
      <Route path="/numbers" element={<Numbers />} />
      <Route path="/story" element={<Story />} />
      <Route path="/parent" element={<Parent />} />
    </Routes>
  );
}