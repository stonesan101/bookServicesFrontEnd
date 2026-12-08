import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Catalog from "./pages/Catalog.jsx";
import ManageBooks from "./pages/ManageBooks.jsx";
import Navigation from "./components/Navigation.jsx";
import SignIn from "./pages/signIn.jsx";

function App() {
    return (
        <BrowserRouter>
            <Navigation />
            <Routes>
                <Route path="/" element={<Catalog />} />
                <Route path="/manage" element={<ManageBooks />} />
                <Route path="/signin" element={<SignIn />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;

