import { Redirect } from 'expo-router';

/**
 * Root index – przekierowuje od razu do głównego Feeda.
 * Guard ról w _layout.tsx zadba o to, żeby niezalogowani
 * widzieli Feed jako goście (nie są wyrzucani na login).
 */
export default function Index() {
    return <Redirect href="/(tabs)/feed" />;
}
