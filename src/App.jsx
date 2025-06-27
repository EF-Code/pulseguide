import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing.jsx";
import Menu from "./pages/Menu.jsx";
import Advice from "./pages/Advice.jsx";
import About from "./pages/About.jsx";
import AuthPage from "./pages/AuthPage.jsx"; // New combined auth page
import { AuthProvider } from "./context/AuthContext.jsx";
import PrivateRoute from "./components/PrivateRoute.jsx";

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/about" element={<About />} />
        
        {/* Protected routes */}
        <Route
          path="/menu"
          element={
            <PrivateRoute>
              <Menu />
            </PrivateRoute>
          }
        />
        <Route
          path="/advice"
          element={
            <PrivateRoute>
              <Advice />
            </PrivateRoute>
          }
        />
      </Routes>
    </AuthProvider>
  );
}
