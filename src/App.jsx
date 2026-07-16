import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/home";
import Splash from "./pages/splash";
import History from "./pages/history";
import GameScreen from "./pages/gamescreen";
import Win from "./pages/win";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/splash" element={<Splash />} />
        <Route path="/history" element={<History />} />
        <Route path="/game" element={<GameScreen />} />
        <Route path="/win" element={<Win />} />
      </Routes>
    </>
  );
}

export default App;