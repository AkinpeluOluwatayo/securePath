import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../../../shared/api/client';
import { AuthResponse } from '../types';

const AUTH_BASE = '/api/v1/auth';

export const useAuthMutations = () => {
    const queryClient = useQueryClient();

    // 1. Register
    const registerMutation = useMutation({
        mutationFn: async (data: any) => {
            const response = await apiClient.post<AuthResponse>(`${AUTH_BASE}/register`, data);
            return response.data;
        },
    });

    // 2. Login
    const loginMutation = useMutation({
        mutationFn: async (credentials: any) => {
            const response = await apiClient.post<AuthResponse>(`${AUTH_BASE}/login`, credentials);
            return response.data;
        },
        onSuccess: (data) => {
            // Logic to save token to your 'store' or AsyncStorage goes here
            console.log('User Logged In:', data.user.fullName);
        },
    });

    // 3. Logout
    const logoutMutation = useMutation({
        mutationFn: async () => {
            await apiClient.post(`${AUTH_BASE}/logout`);
        },
        onSuccess: () => {
            queryClient.clear(); // Clear all cached data on logout
        },
    });

    // 4. Forgot Password
    const forgotPasswordMutation = useMutation({
        mutationFn: async (email: string) => {
            const response = await apiClient.post(`${AUTH_BASE}/forgot-password`, { email });
            return response.data;
        },
    });

    // 5. Reset Password
    const resetPasswordMutation = useMutation({
        mutationFn: async (data: any) => {
            const response = await apiClient.post(`${AUTH_BASE}/reset-password`, data);
            return response.data;
        },
    });

    return {
        register: registerMutation,
        login: loginMutation,
        logout: logoutMutation,
        forgotPassword: forgotPasswordMutation,
        resetPassword: resetPasswordMutation,
    };
};