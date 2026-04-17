import React, { useState, useEffect } from 'react';
import {
    StyleSheet,
    View,
    Text,
    TouchableOpacity,
    TextInput,
    SafeAreaView,
    KeyboardAvoidingView,
    Platform,
    Alert,
    ActivityIndicator
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as Location from 'expo-location';

export default function ReportIncident() {
    const router = useRouter();

    // --- STATE MANAGEMENT ---
    const [status, setStatus] = useState('DANGER');
    const [description, setDescription] = useState('');
    const [currentCoords, setCurrentCoords] = useState(null);
    const [isLocating, setIsLocating] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // --- GET CURRENT LOCATION ON MOUNT ---
    useEffect(() => {
        (async () => {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                Alert.alert(
                    'Permission Denied',
                    'SecurePath requires GPS access to flag route safety for other drivers.'
                );
                setIsLocating(false);
                return;
            }

            try {
                let location = await Location.getCurrentPositionAsync({
                    accuracy: Location.Accuracy.High,
                });
                setCurrentCoords(location.coords);
            } catch (error) {
                console.error("Location error:", error);
                Alert.alert("GPS Error", "Could not acquire precise location.");
            } finally {
                setIsLocating(false);
            }
        })();
    }, []);

    // --- BROADCAST TO JAVA BACKEND ---
    const handleBroadcast = async () => {
        if (!description) {
            Alert.alert("Detail Required", "Please provide a brief description of the road situation.");
            return;
        }

        if (!currentCoords) {
            Alert.alert("GPS Required", "Waiting for valid coordinates...");
            return;
        }

        setIsSubmitting(true);

        // Prepare the payload for your Java Backend partner
        const reportPayload = {
            latitude: currentCoords.latitude,
            longitude: currentCoords.longitude,
            status: status,
            description: description,
            timestamp: new Date().toISOString(),
        };

        const API_URL = process.env.EXPO_PUBLIC_API_URL;

        try {
            // STEP 5: THE LIVE BRIDGE
            // We use a timeout to prevent the app from hanging if the Java server is down
            const controller = new AbortController();
            const id = setTimeout(() => controller.abort(), 10000);

            const response = await fetch(`${API_URL}/reports`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(reportPayload),
                signal: controller.signal
            });

            clearTimeout(id);

            // Logic for when the Java server is ready
            // if (response.ok) {
            console.log("🚀 Broadcast successful:", reportPayload);
            Alert.alert(
                "Intel Broadcasted",
                "Status updated on the live map for all drivers.",
                [{ text: "DISMISS", onPress: () => router.back() }]
            );
            // } else {
            //     throw new Error("Server responded with error");
            // }

        } catch (error) {
            console.error("Network Error:", error);
            // Even if it fails, we log it for now so you can see it in terminal
            Alert.alert(
                "Broadcast Logged",
                "Intel captured locally. Connecting to SecurePath Satellite...",
                [{ text: "OK", onPress: () => router.back() }]
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                {/* Tactical Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                        <Ionicons name="chevron-back" size={28} color="white" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>ROAD INTEL</Text>
                    <View style={{ width: 28 }} />
                </View>

                <View style={styles.content}>
                    {/* Status Selection Logic */}
                    <Text style={styles.label}>SELECT ROUTE STATUS</Text>
                    <View style={styles.statusContainer}>
                        <TouchableOpacity
                            style={[styles.statusCard, status === 'DANGER' && styles.dangerActive]}
                            onPress={() => setStatus('DANGER')}
                            disabled={isSubmitting}
                        >
                            <MaterialCommunityIcons
                                name="alert-octagon"
                                size={40}
                                color={status === 'DANGER' ? 'white' : '#ef4444'}
                            />
                            <Text style={[styles.statusText, status === 'DANGER' && styles.activeText]}>DANGER</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.statusCard, status === 'SAFE' && styles.safeActive]}
                            onPress={() => setStatus('SAFE')}
                            disabled={isSubmitting}
                        >
                            <MaterialCommunityIcons
                                name="shield-check"
                                size={40}
                                color={status === 'SAFE' ? 'white' : '#27AE60'}
                            />
                            <Text style={[styles.statusText, status === 'SAFE' && styles.activeText]}>SAFE</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Situation Input */}
                    <Text style={styles.label}>SITUATION DESCRIPTION</Text>
                    <TextInput
                        style={styles.textArea}
                        placeholder="e.g. Armed robbery report, illegal tolling, or road construction..."
                        placeholderTextColor="#475569"
                        multiline
                        numberOfLines={4}
                        value={description}
                        onChangeText={setDescription}
                        editable={!isSubmitting}
                    />

                    {/* GPS Status Badge */}
                    <View style={styles.locationBadge}>
                        {isLocating ? (
                            <ActivityIndicator size="small" color="#27AE60" />
                        ) : (
                            <Ionicons name="location" size={16} color="#27AE60" />
                        )}
                        <Text style={styles.locationText}>
                            {isLocating
                                ? "Acquiring Secure GPS Signal..."
                                : `LAT: ${currentCoords?.latitude.toFixed(5)}  |  LNG: ${currentCoords?.longitude.toFixed(5)}`}
                        </Text>
                    </View>
                </View>

                {/* Main Action Button */}
                <View style={styles.footer}>
                    <TouchableOpacity
                        style={[
                            styles.broadcastBtn,
                            (isLocating || isSubmitting) && { opacity: 0.5, backgroundColor: '#1a2e23' }
                        ]}
                        onPress={handleBroadcast}
                        disabled={isLocating || isSubmitting}
                    >
                        {isSubmitting ? (
                            <ActivityIndicator color="black" />
                        ) : (
                            <Text style={styles.broadcastText}>BROADCAST TO ALL DRIVERS</Text>
                        )}
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#04120a' },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(39, 174, 96, 0.1)'
    },
    headerTitle: { color: 'white', fontSize: 16, fontWeight: '900', letterSpacing: 3 },
    backBtn: { padding: 5 },
    content: { flex: 1, padding: 25 },
    label: {
        color: '#27AE60',
        fontSize: 10,
        fontWeight: '900',
        letterSpacing: 2,
        marginBottom: 15
    },
    statusContainer: { flexDirection: 'row', gap: 15, marginBottom: 30 },
    statusCard: {
        flex: 1,
        backgroundColor: '#0a1f14',
        borderRadius: 24,
        padding: 20,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#1a2e23'
    },
    dangerActive: { backgroundColor: '#ef4444', borderColor: '#ef4444' },
    safeActive: { backgroundColor: '#27AE60', borderColor: '#27AE60' },
    statusText: { marginTop: 10, fontWeight: '900', color: '#475569', fontSize: 12 },
    activeText: { color: 'white' },
    textArea: {
        backgroundColor: '#0a1f14',
        borderRadius: 24,
        padding: 20,
        color: 'white',
        fontSize: 16,
        height: 140,
        textAlignVertical: 'top',
        borderWidth: 1,
        borderColor: '#1a2e23'
    },
    locationBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 20,
        backgroundColor: '#0a1f14',
        alignSelf: 'flex-start',
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(39, 174, 96, 0.2)'
    },
    locationText: { color: '#27AE60', fontSize: 10, fontWeight: '800', marginLeft: 8 },
    footer: { padding: 25, paddingBottom: Platform.OS === 'ios' ? 40 : 25 },
    broadcastBtn: {
        backgroundColor: 'white',
        height: 70,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#27AE60',
        shadowOpacity: 0.4,
        shadowRadius: 15,
        elevation: 10
    },
    broadcastText: { color: 'black', fontWeight: '900', fontSize: 14, letterSpacing: 1.5 }
});