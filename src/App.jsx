import { Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div className="h-screen w-full bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900 flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8 overflow-y-auto">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
