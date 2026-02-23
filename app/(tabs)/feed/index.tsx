import { useCallback, useRef, useState } from 'react';
import {
    View, FlatList, StyleSheet, Dimensions,
    RefreshControl, ActivityIndicator, Text,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing } from '@/lib/colors';
// Components
// import { ArtworkCard } from '@/components/feed/ArtworkCard';
// import { SmartFilters } from '@/components/feed/SmartFilters';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

/**
 * Feed – główny ekran Discovery.
 * Infinite scroll pionowy, zdjęcia 4:5 lub 9:16.
 * Filtrowanie: kategoria, rozmiar, kolor, oprawa.
 */
export default function FeedScreen() {
    const [refreshing, setRefreshing] = useState(false);

    const onRefresh = useCallback(async () => {
        setRefreshing(true);
        // TODO: refetch feed
        setTimeout(() => setRefreshing(false), 1000);
    }, []);

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.logo}>ArtBay</Text>
                {/* SmartFilters will be here */}
            </View>

            {/* Feed list – placeholder until ArtworkCard is built */}
            <FlatList
                data={[]}
                keyExtractor={(item: any) => item.id}
                renderItem={({ item }) => null /* <ArtworkCard artwork={item} /> */}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        tintColor={Colors.accent}
                    />
                }
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyTitle}>Wkrótce pierwsze dzieła</Text>
                        <Text style={styles.emptySubtitle}>
                            Trwają weryfikacje artystów. Sprawdź za chwilę.
                        </Text>
                    </View>
                }
                onEndReachedThreshold={0.5}
            // onEndReached={() => fetchNextPage()} // TODO: infinite scroll
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
        borderBottomWidth: 0.5,
        borderBottomColor: Colors.border,
    },
    logo: {
        fontFamily: Typography.serif,
        fontSize: Typography.xl,
        color: Colors.accent,
        letterSpacing: 3,
    },
    emptyState: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: SCREEN_HEIGHT * 0.3,
        paddingHorizontal: Spacing.xl,
    },
    emptyTitle: {
        fontFamily: Typography.serif,
        fontSize: Typography.xl,
        color: Colors.text,
        textAlign: 'center',
        marginBottom: Spacing.sm,
    },
    emptySubtitle: {
        fontFamily: Typography.sans,
        fontSize: Typography.sm,
        color: Colors.subtleText,
        textAlign: 'center',
        lineHeight: 20,
    },
});
