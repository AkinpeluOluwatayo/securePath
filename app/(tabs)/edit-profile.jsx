import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, SafeAreaView, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function EditProfile() {
    const router = useRouter();
    const [fullName, setFullName] = useState('John Okafor');

    const handleUpdate = () => {
        if (fullName.trim().length < 2) {
            Alert.alert("Invalid Name", "Please enter a valid full name.");
            return;
        }
        Alert.alert("Success", "Profile updated successfully!", [{ text: "OK", onPress: () => router.back() }]);
    };

    return (
        <View style={styles.container}>
            <View style={styles.backgroundHeader}>
                <SafeAreaView>
                    <View style={styles.bgInfo}>
                        <View style={styles.avatarSmall}>
                            <Ionicons name="person-outline" size={24} color="#27AE60" />
                        </View>
                        <Text style={styles.bgText}>Edit Personal Info</Text>
                    </View>
                </SafeAreaView>
            </View>

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.modal}>
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Text style={styles.title}>Edit Profile</Text>
                        <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()}>
                            <Ionicons name="arrow-back" size={20} color="#64748B" />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Full Name</Text>
                        <View style={styles.inputWrapper}>
                            <Ionicons name="person-outline" size={20} color="#94A3B8" />
                            <TextInput
                                style={styles.input}
                                value={fullName}
                                onChangeText={setFullName}
                                placeholder="Enter your full name"
                            />
                        </View>
                    </View>

                    <TouchableOpacity style={styles.updateBtn} onPress={handleUpdate}>
                        <Text style={styles.updateText}>UPDATE PROFILE</Text>
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#14532D' },
    backgroundHeader: { paddingBottom: 60, opacity: 0.6 },
    bgInfo: { flexDirection: 'row', alignItems: 'center', padding: 25 },
    avatarSmall: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center', marginRight: 15 },
    bgText: { color: '#fff', fontSize: 18, fontWeight: '700' },
    modal: { flex: 1, justifyContent: 'flex-end' },
    card: { backgroundColor: '#fff', borderTopLeftRadius: 35, borderTopRightRadius: 35, padding: 30, height: '70%' },
    cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 40 },
    title: { fontSize: 24, fontWeight: '800', color: '#1E293B' },
    closeBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#F1F5F9', justifyContent: 'center', alignItems: 'center' },
    inputGroup: { marginBottom: 30 },
    label: { fontSize: 14, fontWeight: '700', color: '#475569', marginBottom: 10 },
    inputWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F8FAFC', height: 65, borderRadius: 20, paddingHorizontal: 20, borderWidth: 1, borderColor: '#F1F5F9' },
    input: { flex: 1, marginLeft: 15, fontSize: 16, fontWeight: '600', color: '#1E293B' },
    updateBtn: { backgroundColor: '#27AE60', height: 65, borderRadius: 25, justifyContent: 'center', alignItems: 'center', marginTop: 10 },
    updateText: { color: '#fff', fontSize: 16, fontWeight: '800' }
});