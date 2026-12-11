import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LenisProvider } from './hooks/useLenis';
import { ThemeProvider } from './hooks/useTheme';
import SvgGooeyFilter from './components/common/SvgGooeyFilter';
import CustomCursor from './components/common/CustomCursor';
import VisitorBadge from './components/common/VisitorBadge';
import ThemeBurnOverlay from './components/common/ThemeBurnOverlay';
import Header from './components/Header/Header';
import Home from './pages/Home/Home';
import Projects from './pages/Projects/Projects';

export default function App() {
    return (
        <BrowserRouter>
            <ThemeProvider>
                <LenisProvider>
                    <SvgGooeyFilter />
                    <Header />
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/index.php" element={<Navigate to="/" replace />} />
                        <Route path="/projects" element={<Projects />} />
                        <Route path="/project.php" element={<Navigate to="/projects" replace />} />
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                    <VisitorBadge />
                    <CustomCursor />
                    <ThemeBurnOverlay />
                </LenisProvider>
            </ThemeProvider>
        </BrowserRouter>
    );
}

