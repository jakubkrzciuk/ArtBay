import { useState } from 'react';
import {
    View, Text, TextInput, TouchableOpacity,
    StyleSheet, KeyboardAvoidingView, Platform,
    ActivityIndicator, Alert, ScrollView,
} from 'react-native';
import { Link, useRouter } from 'expo-router';
import { supabase } from '@/lib/supabase';
import { Colors, Typography, Spacing, Radius } from '@/lib/colors';

export default function RegisterScreen() {
    const router = useRouter();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleRegister = async () => {
        if (!name || !email || !password) {
            Alert.alert('Uzupełnij dane', 'Wszystkie pola są wymagane.');
            return;
        }
        if (password.length < 8) {
            Alert.alert('Słabe hasło', 'Hasło musi mieć minimum 8 znaków.');
            return;
        }
        setLoading(true);
        const { error } = await supabase.auth.signUp({
            email,
            password,
            options: { data: { name } },
        });
        setLoading(false);
        if (error) {
            Alert.alert('Błąd rejestracji', error.message);
        } else {
            Alert.alert(
                'Sprawdź email',
                'Wysłaliśmy link weryfikacyjny na podany adres.',
                [{ text: 'OK', onPress: () => router.replace('/(auth)/login') }]
            );
        }
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
                <View style={styles.brand}>
                    <Text style={styles.logoText}>ArtBay</Text>
                    <Text style={styles.tagline}>Dołącz do społeczności kolekcjonerów</Text>
                </View>

                <View style={styles.form}>
                    <TextInput
                        style={styles.input}
                        placeholder="Imię i nazwisko"
                        placeholderTextColor={Colors.mutedText}
                        value={name}
                        onChangeText={setName}
                        autoCapitalize="words"
                        autoComplete="name"
                    />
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
                        placeholder="Hasło (min. 8 znaków)"
                        placeholderTextColor={Colors.mutedText}
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                        autoComplete="new-password"
                    />

                    <TouchableOpacity
                        style={[styles.button, loading && styles.buttonDisabled]}
                        onPress={handleRegister}
                        disabled={loading}
                    >
                        {loading
                            ? <ActivityIndicator color={Colors.background} />
                            : <Text style={styles.buttonText}>Utwórz konto Kolekcjonera</Text>
                        }
                    </TouchableOpacity>

                    {/* Artist apply CTA */}
                    <TouchableOpacity
                        onPress={() => router.push('/(auth)/artist-apply')}
                        style={styles.artistButton}
                    >
                        <Text style={styles.artistButtonText}>Jestem artystą – zgłoś się →</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.footer}>
                    <Text style={styles.footerText}>Masz już konto? </Text>
                    <Link href="/(auth)/login" style={styles.footerLink}>Zaloguj się</Link>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    scroll: {
        flexGrow: 1,
        justifyContent: 'center',
        paddingHorizontal: Spacing.xl,
        paddingVertical: Spacing.xxl,
    },
    brand: { alignItems: 'center', marginBottom: Spacing.xxl },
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
        textAlign: 'center',
    },
    form: { gap: Spacing.sm },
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
    buttonDisabled: { opacity: 0.6 },
    buttonText: {
        fontFamily: Typography.sansBold,
        fontSize: Typography.base,
        color: Colors.background,
    },
    artistButton: { alignItems: 'center', paddingVertical: Spacing.sm },
    artistButtonText: {
        fontFamily: Typography.sansMedium,
        fontSize: Typography.sm,
        color: Colors.accentLight,
    },
    footer: { flexDirection: 'row', justifyContent: 'center', marginTop: Spacing.xxl },
    footerText: { fontFamily: Typography.sans, fontSize: Typography.sm, color: Colors.mutedText },
    footerLink: { fontFamily: Typography.sansMedium, fontSize: Typography.sm, color: Colors.accent },
});
