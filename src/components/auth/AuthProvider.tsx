import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { type User } from "../../types/User";

type AuthProviderProps = {
    children: ReactNode;
}

type AuthContextValue = {
    user: User | null;
    loading: boolean;
    login: (token: string) => Promise<void>;
    logout: () => void; 
}

const TOKEN_KEY = 'auth_token';
const AuthContext = createContext<AuthContextValue | null>(null);

async function fetchUser(token: string): Promise<User> {
    const response = await fetch('http://127.0.0.1:8080/api/auth/me', {
        headers: { Authorization: `Bearer ${token}`}
    });

    if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
            localStorage.removeItem(TOKEN_KEY);            
        }
        throw new Error(`Authentication failed (${response.status})`)
    }

    return response.json();
}

export function AuthProvider({children}: AuthProviderProps) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem(TOKEN_KEY);

        if (!token) {
            setLoading(false);
            return;
        }

        fetchUser(token)
            .then(setUser)
            .catch(() => setUser(null))
            .finally(() => setLoading(false));
    }, []);

    async function login(token: string) {
        localStorage.setItem(TOKEN_KEY, token);
        setUser(await fetchUser(token));
    }

    function logout() {
        localStorage.removeItem(TOKEN_KEY);
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuth must be used within AuthProvider");
    return context;
}