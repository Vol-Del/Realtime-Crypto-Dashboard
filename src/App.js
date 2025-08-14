import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./Components/Header";
import Homepage from "./Pages/Homepage";
import CoinPage from "./Pages/CoinPage";
import { Box } from "@mui/material";
import CryptoContext from "./CryptoContext"; // ✅ Import the provider

function App() {
    return (
        <CryptoContext> {/* ✅ Wrap the whole app */}
            <BrowserRouter>
                <Box
                    sx={{
                        backgroundColor: '#14161a',
                        color: 'white',
                        minHeight: '100vh',
                    }}
                >
                    <Header />
                    <Routes>
                        <Route path="/" element={<Homepage />} />
                        <Route path="/coins/:id" element={<CoinPage />} />
                    </Routes>
                </Box>
            </BrowserRouter>
        </CryptoContext>
    );
}

export default App;
