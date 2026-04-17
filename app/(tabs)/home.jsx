import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, SafeAreaView, Dimensions, ActivityIndicator } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import MapView, { UrlTile, Circle } from 'react-native-maps';

const { width, height } = Dimensions.get('window');

export default function Home() {
    const router = useRouter();
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);

    const STADIA_KEY = process.env.EXPO_PUBLIC_STADIA_KEY;
    const API_URL = process.env.EXPO_PUBLIC_API_URL;

    // SYNC STEP: Load real reports from the same Java backend
    useEffect(() => {
        const fetchIntel = async () => {
            try {
                const response = await fetch(`${API_URL}/reports`);
                const data = await response.json();
                setReports(data);
            } catch (error) {
                console.log("Mocking data for now...");
                // Fallback mock data that matches your Report screen logic
                setReports([
                    { latitude: 9.0820, longitude: 8.6753, status: 'DANGER' },
                    { latitude: 9.1500, longitude: 7.5000, status: 'SAFE' }
                ]);
            } finally {
                setLoading(false);
            }
        };
        fetchIntel();
    }, []);

    return (
        <View style={styles.container}>
            {/* 1. REAL STADIA/OSM MAP LAYER */}
            <MapView
                style={StyleSheet.absoluteFillObject}
                initialRegion={{
                    latitude: 9.0820,
                    longitude: 8.6753,
                    latitudeDelta: 5,
                    longitudeDelta: 5,
                }}
                mapType="none"
            >
                <UrlTile
                    urlTemplate={`https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png?api_key=${STADIA_KEY}`}
                    maximumZ={19}
                />

                {/* SYNCED MARKERS: Showing what was reported */}
                {reports.map((report, index) => (
                    <Circle
                        key={index}
                        center={{ latitude: report.latitude, longitude: report.longitude }}
                        radius={15000} // 15km visibility
                        fillColor={report.status === 'DANGER' ? 'rgba(239, 68, 68, 0.4)' : 'rgba(39, 174, 96, 0.4)'}
                        strokeColor={report.status === 'DANGER' ? '#ef4444' : '#27AE60'}
                        strokeWidth={2}
                    />
                ))}
            </MapView>

            {/* 2. Top Search & Profile Bar (Dark Themed) */}
            <SafeAreaView style={styles.topOverlay}>
                <View style={styles.searchContainer}>
                    <View style={styles.searchBar}>
                        <Ionicons name="search" size={20} color="#475569" />
                        <TextInput
                            placeholder="Search Secure Routes"
                            style={styles.searchInput}
                            placeholderTextColor="#475569"
                        />
                    </View>
                    <TouchableOpacity style={styles.profileButton} onPress={() => router.push('/settings')}>
                        <View style={styles.profileCircle}>
                            <Ionicons name="person" size={22} color="#27AE60" />
                        </View>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>

            {/* 3. Tactical Legend */}
            <View style={styles.legendCard}>
                <Text style={styles.legendTitle}>LIVE INTEL</Text>
                <View style={styles.legendItem}>
                    <View style={[styles.dot, { backgroundColor: '#27AE60' }]} />
                    <Text style={styles.legendText}>Verified Safe</Text>
                </View>
                <View style={styles.legendItem}>
                    <View style={[styles.dot, { backgroundColor: '#ef4444' }]} />
                    <Text style={styles.legendText}>Active Threat</Text>
                </View>
            </View>

            {/* 4. SYNCED FAB (Matches Report Screen Theme) */}
            <TouchableOpacity
                style={styles.fab}
                onPress={() => router.push('/report-incident')}
            >
                <View style={styles.fabContent}>
                    <MaterialCommunityIcons name="shield-alert-outline" size={32} color="black" />
                    <Text style={styles.fabText}>REPORT</Text>
                </View>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#04120a' },
    topOverlay: { position: 'absolute', top: 0, width: '100%', zIndex: 10 },
    searchContainer: { flexDirection: 'row', paddingHorizontal: 20, paddingTop: 10, alignItems: 'center' },
    searchBar: {
        flex: 1,
        flexDirection: 'row',
        backgroundColor: '#0a1f14',
        height: 55,
        borderRadius: 20,
        alignItems: 'center',
        paddingHorizontal: 15,
        marginRight: 10,
        borderWidth: 1,
        borderColor: '#1a2e23',
    },
    searchInput: { flex: 1, marginLeft: 10, color: 'white', fontWeight: '600' },
    profileButton: {
        width: 55,
        height: 55,
        backgroundColor: '#0a1f14',
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#1a2e23',
    },
    profileCircle: { width: 35, height: 35, borderRadius: 18, backgroundColor: '#1a2e23', justifyContent: 'center', alignItems: 'center' },
    legendCard: {
        position: 'absolute',
        bottom: 40,
        left: 20,
        backgroundColor: '#0a1f14',
        padding: 15,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#1a2e23',
    },
    legendTitle: { color: '#27AE60', fontSize: 10, fontWeight: '900', marginBottom: 8, letterSpacing: 1 },
    legendItem: { flexDirection: 'row', alignItems: 'center', marginVertical: 3 },
    legendText: { marginLeft: 10, fontSize: 11, fontWeight: '700', color: 'white' },
    dot: { width: 8, height: 8, borderRadius: 4 },
    fab: {
        position: 'absolute',
        bottom: 40,
        right: 25,
        backgroundColor: 'white',
        width: 85,
        height: 85,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 10,
        shadowColor: '#27AE60',
        shadowOpacity: 0.5,
        shadowRadius: 10,
    },
    fabContent: { alignItems: 'center' },
    fabText: { color: 'black', fontSize: 10, fontWeight: '900', marginTop: 2 }
});