import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import Header from "./components/Header.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";

import Home from "./pages/Home.jsx";
import Etudiants from "./pages/Etudiants.jsx";
import DetailEtudiant from "./pages/DetailEtudiant.jsx";
import Contact from "./pages/Contact.jsx";
import NotFound from "./pages/NotFound.jsx";

import { StudentProvider } from "./context/StudentProvider.jsx";

function App() {
  return (
    <StudentProvider>
      <BrowserRouter>
        <div className="app">
          <Header />
          <Navbar />

          <main className="page">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/etudiants" element={<Etudiants />} />
              <Route path="/etudiants/:id" element={<DetailEtudiant />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </BrowserRouter>
    </StudentProvider>
  );
}

export default App;