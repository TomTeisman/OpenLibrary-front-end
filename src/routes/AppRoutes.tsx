import { Route, Routes } from 'react-router-dom';
import HomePage from '../components/pages/HomePage';

function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/wishlist" element={<HomePage />} />
            <Route path="/account" element={<HomePage />} />
        </Routes>
    );
}

export default AppRoutes;