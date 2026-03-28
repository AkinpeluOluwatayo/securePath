import React from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, SafeAreaView, Dimensions } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const { width, height } = Dimensions.get('window');

export default function Home() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            {/* 1. The Map Layer (Background) */}
            <View style={styles.mapPlaceholder}>
                <View style={styles.gridOverlay} />

                {/* Simulated Path (The Curved Green Line) */}
                <View style={styles.pathCurve} />

                {/* Markers - Safe Routes (Green) */}
                <View style={[styles.marker, { top: '25%', left: '55%' }]}>
                    <Ionicons name="location" size={30} color="#27AE60" />
                </View>
                <View style={[styles.marker, { top: '45%', left: '42%' }]}>
                    <Ionicons name="location" size={30} color="#27AE60" />
                </View>

                {/* Markers - Threats (Orange Triangles) */}
                <View style={[styles.marker, { top: '30%', left: '48%' }]}>
                    <Ionicons name="triangle" size={24} color="#F39C12" />
                </View>
                <View style={[styles.marker, { top: '45%', left: '58%' }]}>
                    <Ionicons name="triangle" size={24} color="#F39C12" />
                </View>
                <View style={[styles.marker, { top: '58%', left: '65%' }]}>
                    <Ionicons name="triangle" size={24} color="#F39C12" />
                </View>

                {/* User Location (Blue Navigation Arrow) */}
                <View style={[styles.userLocation, { top: '55%', left: '32%' }]}>
                    <View style={styles.userCircle}>
                        <MaterialCommunityIcons name="navigation-variant" size={24} color="white" />
                    </View>
                </View>
            </View>

            {/* 2. Top Search & Profile Bar */}
            <SafeAreaView style={styles.topOverlay}>
                <View style={styles.searchContainer}>
                    <View style={styles.searchBar}>
                        <Ionicons name="search" size={20} color="#94a3b8" />
                        <TextInput
                            placeholder="Enter Destination"
                            style={styles.searchInput}
                            placeholderTextColor="#94a3b8"
                        />
                    </View>

                    <TouchableOpacity
                        style={styles.profileButton}
                        onPress={() => router.push('/settings')}
                    >
                        <View style={styles.profileCircle}>
                            <Ionicons name="person" size={24} color="#27AE60" />
                        </View>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>

            {/* 3. Legend (Bottom Left) */}
            <View style={styles.legendCard}>
                <View style={styles.legendItem}>
                    <View style={[styles.dot, { backgroundColor: '#27AE60' }]} />
                    <Text style={styles.legendText}>Safe Route</Text>
                </View>
                <View style={styles.legendItem}>
                    <View style={[styles.triangleIcon, { borderBottomColor: '#F39C12' }]} />
                    <Text style={styles.legendText}>Threat</Text>
                </View>
            </View>

            {/* 4. Report Floating Action Button (FAB) */}
            <TouchableOpacity
                style={styles.fab}
                onPress={() => router.push('/report-incident')}
            >
                <View style={styles.fabContent}>
                    <Ionicons name="shield-outline" size={28} color="white" />
                    {/* FIXED: Added styles. prefix below */}
                    <Text style={styles.fabText}>REPORT</Text>
                </View>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#E0F2F1' },

    // Map Styling
    mapPlaceholder: { flex: 1, backgroundColor: '#e0f2f7', overflow: 'hidden' },
    gridOverlay: {
        ...StyleSheet.absoluteFillObject,
        opacity: 0.1,
        borderWidth: 0.5,
        borderColor: '#000',
    },
    pathCurve: {
        position: 'absolute',
        width: 600,
        height: 800,
        borderLeftWidth: 6,
        borderColor: '#27AE60',
        borderRadius: 300,
        left: '10%',
        top: '10%',
        opacity: 0.6,
    },
    marker: { position: 'absolute' },
    userLocation: { position: 'absolute' },
    userCircle: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#2980B9',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: '#fff',
        elevation: 5,
    },

    // Top Bar UI
    topOverlay: { position: 'absolute', top: 0, width: '100%', zIndex: 10 },
    searchContainer: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        paddingTop: 10,
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    searchBar: {
        flex: 1,
        flexDirection: 'row',
        backgroundColor: '#fff',
        height: 55,
        borderRadius: 25,
        alignItems: 'center',
        paddingHorizontal: 15,
        marginRight: 10,
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 10,
    },
    searchInput: { flex: 1, marginLeft: 10, fontSize: 16, fontWeight: '500' },
    profileButton: {
        width: 55,
        height: 55,
        backgroundColor: '#fff',
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 10,
    },
    profileCircle: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#f1f5f9',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#e2e8f0',
    },

    // Legend UI
    legendCard: {
        position: 'absolute',
        bottom: 120,
        left: 20,
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 20,
        elevation: 5,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 10,
    },
    legendItem: { flexDirection: 'row', alignItems: 'center', marginVertical: 4 },
    legendText: { marginLeft: 10, fontSize: 13, fontWeight: '700', color: '#334155' },
    dot: { width: 12, height: 12, borderRadius: 6 },
    triangleIcon: {
        width: 0,
        height: 0,
        backgroundColor: 'transparent',
        borderStyle: 'solid',
        borderLeftWidth: 6,
        borderRightWidth: 6,
        borderBottomWidth: 12,
        borderLeftColor: 'transparent',
        borderRightColor: 'transparent',
    },

    // FAB UI
    fab: {
        position: 'absolute',
        bottom: 40,
        right: 25,
        backgroundColor: '#27AE60',
        width: 85,
        height: 85,
        borderRadius: 42.5,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 8,
        shadowColor: '#27AE60',
        shadowOpacity: 0.4,
        shadowRadius: 10,
    },
    fabContent: { alignItems: 'center' },
    fabText: { color: 'white', fontSize: 10, fontWeight: '900', marginTop: 2 }
});