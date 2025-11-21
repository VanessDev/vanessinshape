import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Proroute from "./components/Proroute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Prolife from "./pages/Prolife";
import Weight from "./pages/weight";
import Board from "./pages/Board";
import "./App.css";


export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/"
          element={
            <Proroute>
              <Board />
            </Proroute>
          }
        />

        <Route
          path="/prolife"
          element={
            <Proroute>
              <Prolife />
            </Proroute>
          }
        />

        <Route
          path="/weight"
          element={
            <Proroute>
              <Weight />
            </Proroute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
