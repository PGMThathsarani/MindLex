import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import GameOverview from "./pages/GameOverview";
import GameScreen from "./pages/GameScreen";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Unauthorized from "./pages/Unauthorized";
import History from "./pages/History";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>

      {/* ==================== */}
      {/* PUBLIC ROUTES */}
      {/* ==================== */}

      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/game/:gameId"
        element={<GameOverview />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/unauthorized"
        element={<Unauthorized />}
      />

      {/* ==================== */}
      {/* PROTECTED ROUTES */}
      {/* ==================== */}

      <Route
        path="/game/:gameId/play"
        element={
          <ProtectedRoute>
            <GameScreen />
          </ProtectedRoute>
        }
      />

      <Route
        path="/history"
        element={
          <ProtectedRoute>
            <History />
          </ProtectedRoute>
        }
      />

    </Routes>
  );
}

export default App;