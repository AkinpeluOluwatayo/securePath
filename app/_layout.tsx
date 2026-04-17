import { Stack } from 'expo-router';
import { QueryClient, QueryClientProvider, focusManager } from '@tanstack/react-query';
import { AppState, AppStateStatus, Platform } from 'react-native';
import { useEffect } from 'react';

// 1. Initialize the QueryClient
const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: 2,
            staleTime: 1000 * 60 * 5, // Data stays "fresh" for 5 mins
        },
    },
});

export default function RootLayout() {

    // 2. Handle Focus Management (Mobile Specific)
    // This ensures queries refetch when the user re-opens the app
    useEffect(() => {
        const subscription = AppState.addEventListener('change', (status: AppStateStatus) => {
            if (Platform.OS !== 'web') {
                focusManager.setFocused(status === 'active');
            }
        });

        return () => subscription.remove();
    }, []);

    return (
        <QueryClientProvider client={queryClient}>
            <Stack
                screenOptions={{
                    headerShown: false,
                    contentStyle: { backgroundColor: '#fff' },
                }}
            >
                {/* Your index.js landing page is the initial route by default */}
                <Stack.Screen name="index" />

                {/* Auth Group */}
                <Stack.Screen name="(auth)" options={{ animation: 'fade' }} />

                {/* Tabs Group */}
                <Stack.Screen name="(tabs)" options={{ animation: 'slide_from_right' }} />

                {/* Modals */}
                <Stack.Screen name="(modals)" options={{ presentation: 'modal' }} />
            </Stack>
        </QueryClientProvider>
    );
}