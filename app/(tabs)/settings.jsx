import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, SafeAreaView, ScrollView, ActivityIndicator, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
// 1. Import your hooks (Ensuring paths match your modular structure)
import { useProfile } from '../../src/modules/profile/services/useProfile';
import { useAuthMutations } from '../../src/modules/auth/services/useAuth';

export default function Settings() {
    const router = useRouter();

    // 2. Fetch the current user profile data
    const { profile, isLoading } = useProfile();

    // 3. Destructure the logout mutation from your Auth hook
    const { logout } = useAuthMutations();

    const handleLogout = () => {
        // Confirmation alert before logging out
        Alert.alert(
            "Logout",
            "Are you sure you want to log out?",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Logout",
                    style: "destructive",
                    onPress: () => {
                        // 4. Trigger the logout endpoint integration
                        logout.mutate(undefined, {
                            onSuccess: () => {
                                // Upon successful POST and cache clear, redirect to landing
                                router.replace('/');
                            },
                            onError: (error) => {
                                const msg = error.response?.data?.message || "Failed to logout properly.";
                                Alert.alert("Error", msg);
                            }
                        });
                    }
                }
            ]
        );
    };

    const SettingItem = ({ icon, label, sublabel, color, showArrow = true, onPress }) => (
        <TouchableOpacity
            style={styles.itemWrapper}
            onPress={onPress}
            disabled={!onPress || logout.isPending}
        >
            <View style={[styles.iconBox, { backgroundColor: `${color}15` }]}>
                <Ionicons name={icon} size={22} color={color} />
            </View>
            <View style={styles.itemTextContent}>
                <Text style={styles.itemLabel}>{label}</Text>
                <Text style={styles.itemSublabel}>{sublabel}</Text>
            </View>
            {showArrow && <Ionicons name="chevron-forward" size={20} color="#CBD5E1" />}
        </TouchableOpacity>
    );

    // Initial fetch loading state
    if (isLoading) {
        return (
            <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
                <ActivityIndicator size="large" color="#27AE60" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <SafeAreaView>
                    <TouchableOpacity style={styles.headerBack} onPress={() => router.back()}>
                        <Ionicons name="arrow-back" size={24} color="white" />
                    </TouchableOpacity>

                    <View style={styles.profileInfo}>
                        <View style={styles.avatar}>
                            <Ionicons name="person-outline" size={40} color="#27AE60" />
                        </View>
                        <View>
                            <Text style={styles.userName}>{profile?.fullName || 'User'}</Text>
                            <Text style={styles.userEmail}>{profile?.email || 'No email provided'}</Text>
                        </View>
                    </View>
                </SafeAreaView>
            </View>

            <ScrollView style={styles.menuContent} showsVerticalScrollIndicator={false}>
                <Text style={styles.sectionTitle}>PROFILE INFORMATION</Text>

                <SettingItem
                    icon="person-outline"
                    label="Edit Profile"
                    sublabel="Update your information"
                    color="#27AE60"
                    onPress={() => router.push('/edit-profile')}
                />

                <SettingItem
                    icon="call-outline"
                    label="Phone Number"
                    sublabel={profile?.phoneNumber || "Add phone number"}
                    color="#2980B9"
                    onPress={() => router.push('/edit-number')}
                />

                <Text style={styles.sectionTitle}>PREFERENCES</Text>
                <SettingItem icon="notifications-outline" label="Notifications" sublabel="Manage alerts & updates" color="#F39C12" />

                <Text style={styles.sectionTitle}>SECURITY</Text>
                <View style={styles.activeBorder}>
                    <SettingItem
                        icon="lock-closed-outline"
                        label="Change Password"
                        sublabel="Update your security credentials"
                        color="#2980B9"
                        onPress={() => router.push('/change-password')}
                    />
                </View>

                {/* 5. Integrated Logout Button with loading sync */}
                <TouchableOpacity
                    style={[
                        styles.logoutBtn,
                        logout.isPending && { opacity: 0.6 } // Dim button when processing
                    ]}
                    onPress={handleLogout}
                    disabled={logout.isPending}
                >
                    {logout.isPending ? (
                        <ActivityIndicator color="#E74C3C" />
                    ) : (
                        <>
                            <Ionicons name="exit-outline" size={22} color="#E74C3C" />
                            <Text style={styles.logoutText}>LOGOUT</Text>
                        </>
                    )}
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    header: { backgroundColor: '#27AE60', paddingBottom: 30 },
    headerBack: { marginHorizontal: 20, marginTop: 10, width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' },
    profileInfo: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 30, marginTop: 20 },
    avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center', marginRight: 20 },
    userName: { color: '#fff', fontSize: 24, fontWeight: '800' },
    userEmail: { color: 'rgba(255,255,255,0.8)', fontSize: 14, fontWeight: '600' },
    menuContent: { flex: 1, paddingHorizontal: 25, marginTop: 20 },
    sectionTitle: { fontSize: 12, fontWeight: '800', color: '#94A3B8', marginTop: 25, marginBottom: 15, letterSpacing: 1 },
    itemWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F8FAFC', padding: 15, borderRadius: 20, marginBottom: 12 },
    iconBox: { width: 45, height: 45, borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
    itemTextContent: { flex: 1, marginLeft: 15 },
    itemLabel: { fontSize: 15, fontWeight: '800', color: '#1E293B' },
    itemSublabel: { fontSize: 13, color: '#64748B', marginTop: 2 },
    activeBorder: { borderWidth: 2, borderColor: '#2980B950', borderRadius: 22, padding: 2 },
    logoutBtn: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', height: 65, borderRadius: 25, borderWidth: 1, borderColor: '#FF000030', backgroundColor: '#FFF5F5', marginTop: 30, marginBottom: 50 },
    logoutText: { color: '#FF0000', fontSize: 16, fontWeight: '900', marginLeft: 10 }
});