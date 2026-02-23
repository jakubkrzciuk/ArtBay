import { Stack } from 'expo-router';

export default function ArtistLayout() {
    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="dashboard" />
            <Stack.Screen name="add-artwork" options={{ presentation: 'modal' }} />
        </Stack>
    );
}
