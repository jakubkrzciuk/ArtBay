import { useState } from 'react';
import {
    View, Text, TextInput, TouchableOpacity,
    StyleSheet, KeyboardAvoidingView, Platform,
    ActivityIndicator, Alert,
} from 'react-native';
import { Link, useRouter } from 'expo-router';
import { supabase } from '@/lib/supabase';
import { Colors, Typography, Spacing, Radius } from '@/lib/colors';

export default function LoginScreen() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert('Uzupełnij dane', 'Podaj email i hasło.');
            return;
        }
        setLoading(true);
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        setLoading(false);
        if (error) {
            Alert.alert('Błąd logowania', error.message);
        } else {
            router.replace('/(tabs)/feed');
        }
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            {/* Logo / Brand */}
            <View style={styles.brand}>
                <Text style={styles.logoText}>ArtBay</Text>
                <Text style={styles.tagline}>Kuratorowana sztuka rzemieślnicza</Text>
            </View>

            {/* Form */}
            <View style={styles.form}>
                <TextInput
                    style={styles.input}
                    placeholder="Email"
                    placeholderTextColor={Colors.mutedText}
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoComplete="email"
                />
                <TextInput
                    style={styles.input}
                    placeholder="Hasło"
                    placeholderTextColor={Colors.mutedText}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    autoComplete="current-password"
                />

                <TouchableOpacity
                    style={[styles.button, loading && styles.buttonDisabled]}
                    onPress={handleLogin}
                    disabled={loading}
                    accessibilityRole="button"
                    accessibilityLabel="Zaloguj się"
                >
                    {loading
                        ? <ActivityIndicator color={Colors.background} />
                        : <Text style={styles.buttonText}>Zaloguj się</Text>
                    }
                </TouchableOpacity>

                {/* Guest browse */}
                <TouchableOpacity
                    onPress={() => router.replace('/(tabs)/feed')}
                    style={styles.guestButton}
                >
                    <Text style={styles.guestText}>Przeglądaj jako gość →</Text>
                </TouchableOpacity>
            </View>

            {/* Footer links */}
            <View style={styles.footer}>
                <Text style={styles.footerText}>Nie masz konta? </Text>
                <Link href="/(auth)/register" style={styles.footerLink}>
                    Zarejestruj się
                </Link>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
        justifyContent: 'center',
        paddingHorizontal: Spacing.xl,
    },
    brand: {
        alignItems: 'center',
        marginBottom: Spacing.xxl,
    },
    logoText: {
        fontFamily: Typography.serif,
        fontSize: Typography.display,
        color: Colors.accent,
        letterSpacing: 6,
    },
    tagline: {
        fontFamily: Typography.sans,
        fontSize: Typography.sm,
        color: Colors.subtleText,
        marginTop: Spacing.xs,
        letterSpacing: 1,
        textTransform: 'uppercase',
    },
    form: {
        gap: Spacing.sm,
    },
    input: {
        backgroundColor: Colors.inputBg,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: Radius.md,
        paddingHorizontal: Spacing.md,
        paddingVertical: 14,
        color: Colors.text,
        fontFamily: Typography.sans,
        fontSize: Typography.base,
    },
    button: {
        backgroundColor: Colors.accent,
        borderRadius: Radius.md,
        paddingVertical: 16,
        alignItems: 'center',
        marginTop: Spacing.xs,
    },
    buttonDisabled: {
        opacity: 0.6,
    },
    buttonText: {
        fontFamily: Typography.sansBold,
        fontSize: Typography.base,
        color: Colors.background,
        letterSpacing: 0.5,
    },
    guestButton: {
        alignItems: 'center',
        paddingVertical: Spacing.sm,
    },
    guestText: {
        fontFamily: Typography.sans,
        fontSize: Typography.sm,
        color: Colors.subtleText,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: Spacing.xxl,
    },
    footerText: {
        fontFamily: Typography.sans,
        fontSize: Typography.sm,
        color: Colors.mutedText,
    },
    footerLink: {
        fontFamily: Typography.sansMedium,
        fontSize: Typography.sm,
        color: Colors.accent,
    },
});
