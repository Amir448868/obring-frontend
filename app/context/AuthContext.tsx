
import { router } from 'expo-router';
import { jwtDecode } from 'jwt-decode';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { getStorageItem, removeStorageItem, setStorageItem } from '../../base/utils/utils';
import { API_AUTH_URL } from '../../config';


export interface User {
    id: string;
    username?: string;
    password?: string;
    token?: string;
    roles?: string[];
}

interface AuthContextProps {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    roles: string[];
    login: (username: string, password: string) => any;
    logout: () => Promise<void>;
    updateUserInfo: (userData: Partial<User> | null) => void;
}

interface TokenData {
    sub: string;
    exp: number;
    email?: string;
    preferred_username?: string;
    realm_access?: {
        roles: string[];
    };
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

interface AuthProviderProps {
    children: ReactNode;
}

export const clearAuthStorage = async () => {
    await removeStorageItem('accessToken');
    await removeStorageItem('username');
    await removeStorageItem('roles');
    await removeStorageItem('refreshToken');
};

export const getAuthStorage = async () => {
    const accessToken = await getStorageItem('accessToken');
    const username = await getStorageItem('username');
    const roles = await getStorageItem('roles');
    const refreshToken = await getStorageItem('refreshToken');


    return {
        accessToken,
        username,
        roles,
        refreshToken
    };
};

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {

    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true)
    const [roles, setRoles] = useState();

    const setAuthStorage = async (response: any) => {
            await setStorageItem('accessToken', response.access_token);
            await setStorageItem('username', response.username);
            await setStorageItem('roles', response.roles);
            await setStorageItem('refreshToken', response.refresh_token);
    };

    const checkAuth = async () => {
        try {

            const storageData = await getAuthStorage()

            if (storageData.accessToken) {

                const tokenData = jwtDecode<TokenData>(storageData.accessToken);

                const currentTime = Date.now() / 1000;

                if (tokenData.exp && tokenData.exp > currentTime) {
                    setUser({
                        id: tokenData.sub,
                        username: storageData.username ?? undefined,
                        roles: tokenData.realm_access?.roles || [],
                    });
                }
                else {
                    await clearAuthStorage();
                    router.push("/login")
                    setUser(null)
                }
            } else {
                setUser(null)
                await clearAuthStorage();
            }
        } catch (error) {
            console.error('Error al verificar autenticación:', error);
            await clearAuthStorage();
        } finally {
            setIsLoading(false)
        }
    };

    useEffect(() => {
        checkAuth();
    }, []);



    const updateUserInfo = async (userData: Partial<User> | null): Promise<void> => {
        const userStorage = await getAuthStorage()

        if (!user || !userStorage.accessToken) {
            setUser(null)
            return;
        };

        const updatedUser = { ...user, ...userData };

        setUser(updatedUser);
    };

    const login = async (username: string, password: string) => {
        try {

            const response = await fetch(API_AUTH_URL + "/login", {
                method: 'POST',
                body: JSON.stringify({
                    username: username,
                    password: password
                }),
                headers: {
                    'Content-Type': 'application/json'
                }
            }); 

            const responseData = await response.json();

            if (response && response.ok) {

                setAuthStorage(responseData);

                const userData: User = {
                    id: "a",
                    username: responseData.username,
                    roles: responseData.roles || [],
                    token: responseData.token
                };

                setUser(userData);
                return responseData;

            } else {
                return responseData;
            }
        } catch (error: any) {
            throw new Error(error.message || 'Error al iniciar sesión');
        }
    };


    const logout = async (): Promise<void> => {
        await clearAuthStorage();
        setUser(null);
        router.replace('/login');
    };


    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated: !!user,
                isLoading,
                roles: user?.roles || [],
                login,
                logout,
                updateUserInfo
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = (): AuthContextProps => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth debe usarse dentro de un AuthProvider');
    }
    return context;
};