import { Route, Routes } from 'react-router-dom';
import ProtectedRoute from '../components/auth/ProtectedRoute';
import LoginPage from '../components/pages/LoginPage/LoginPage';
import LibraryPage from '../components/pages/LibraryPage/LibraryPage';
import WishlistPage from '../components/pages/WishlistPage/WishlistPage';
import AccountPage from '../components/pages/AccountPage/AccountPage';
import RegisterPage from '../components/pages/RegisterPage/RegisterPage';

function AppRoutes() {
    return (
        <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            <Route element={<ProtectedRoute />}>
                <Route path="/" element={<LibraryPage />} />
                <Route path="/wishlist" element={<WishlistPage />} />
                <Route path="/account" element={<AccountPage />} />
            </Route>
        </Routes>
    );
}

export default AppRoutes;