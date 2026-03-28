import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function Settings() {
    const router = useRouter();

    const SettingItem = ({ icon, label, sublabel, color, showArrow = true, onPress }) => (
        <TouchableOpacity style={styles.itemWrapper} onPress={onPress} disabled={!onPress}>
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
                            <Text style={styles.userName}>John Okafor</Text>
                            <Text style={styles.userEmail}>john.okafor@example.com</Text>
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

                {/* LINKED TO edit-number.jsx */}
                <SettingItem
                    icon="call-outline"
                    label="Phone Number"
                    sublabel="+234 801 234 5678"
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

                <TouchableOpacity style={styles.logoutBtn} onPress={() => router.replace('/')}>
                    <Ionicons name="exit-outline" size={22} color="#E74C3C" />
                    <Text style={styles.logoutText}>LOGOUT</Text>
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