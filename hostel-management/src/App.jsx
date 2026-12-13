import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./component/Navbar";
import ProtectedRoute from "./component/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Hostel from "./pages/Hostel";
function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Navbar />
        <main className="container">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/hostel"
              element={
                <ProtectedRoute>
                  <Hostel />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<Navigate to="/hostel" replace />} />
          </Routes>
        </main>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;