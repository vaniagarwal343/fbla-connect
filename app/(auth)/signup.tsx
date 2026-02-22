import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';
import { useAuth, AppRole } from '../../context/AuthContext';
import Button from '../../components/ui/Button';

export default function SignUpScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { signUp } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState<AppRole>('member');
  const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string; general?: string }>({});

  const getPasswordStrength = () => {
    if (!password) return null;
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    if (score <= 1) return { label: 'Weak', color: colors.error, pct: '25%' };
    if (score <= 2) return { label: 'Fair', color: colors.primaryGold, pct: '50%' };
    if (score <= 3) return { label: 'Good', color: colors.success, pct: '75%' };
    return { label: 'Strong', color: colors.success, pct: '100%' };
  };

  const validate = () => {
    const e: typeof errors = {};
    if (!name.trim()) e.name = 'Name is required';
    else if (name.trim().length < 2) e.name = 'Name must be at least 2 characters';
    if (!email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Please enter a valid email address';
    if (!password.trim()) e.password = 'Password is required';
    else if (password.length < 8) e.password = 'Password must be at least 8 characters';
    else if (!/[A-Z]/.test(password)) e.password = 'Must contain an uppercase letter';
    else if (!/[0-9]/.test(password)) e.password = 'Must contain a number';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSignUp = async () => {
    if (!validate()) return;
    setLoading(true);
    const result = await signUp(name, email, password, role);
    setLoading(false);
    if (result.success) router.replace('/(tabs)');
    else setErrors({ general: result.error });
  };

  const strength = getPasswordStrength();

  return (
    <KeyboardAvoidingView style={[styles.container, { backgroundColor: colors.surface }]} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView contentContainerStyle={styles.scrollContent} bounces={false}>
        <View style={[styles.topSection, { backgroundColor: colors.accentBlue }]}>
          <Image source={require('../../assets/fbla-logo.png')} style={styles.logo} resizeMode="contain" />
          <Text style={styles.brandName}>FBLA Connect</Text>
        </View>
        <View style={[styles.bottomSection, { backgroundColor: colors.surface }]}>
          <Text style={[styles.heading, { color: colors.textPrimary }]}>Create Account</Text>
          <Text style={[styles.subheading, { color: colors.textSecondary }]}>Join the FBLA community</Text>

          {errors.general && (
            <View style={[styles.errorBanner, { backgroundColor: '#2E0A0A' }]}>
              <Ionicons name="alert-circle" size={16} color={colors.error} />
              <Text style={{ color: colors.error, fontSize: 13, flex: 1 }}>{errors.general}</Text>
            </View>
          )}

          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: colors.textPrimary }]}>Full Name</Text>
            <View style={[styles.inputContainer, { borderColor: errors.name ? colors.error : colors.border, backgroundColor: colors.surfaceElevated }]}>
              <Ionicons name="person-outline" size={18} color={colors.textMuted} />
              <TextInput style={[styles.input, { color: colors.textPrimary }]} placeholder="John Doe" placeholderTextColor={colors.textMuted} value={name} onChangeText={(t) => { setName(t); setErrors((e) => ({ ...e, name: undefined })); }} />
            </View>
            {errors.name && <Text style={[styles.errorText, { color: colors.error }]}>{errors.name}</Text>}
          </View>

          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: colors.textPrimary }]}>Email</Text>
            <View style={[styles.inputContainer, { borderColor: errors.email ? colors.error : colors.border, backgroundColor: colors.surfaceElevated }]}>
              <Ionicons name="mail-outline" size={18} color={colors.textMuted} />
              <TextInput style={[styles.input, { color: colors.textPrimary }]} placeholder="you@school.edu" placeholderTextColor={colors.textMuted} keyboardType="email-address" autoCapitalize="none" value={email} onChangeText={(t) => { setEmail(t); setErrors((e) => ({ ...e, email: undefined })); }} />
            </View>
            {errors.email && <Text style={[styles.errorText, { color: colors.error }]}>{errors.email}</Text>}
          </View>

          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: colors.textPrimary }]}>Password</Text>
            <View style={[styles.inputContainer, { borderColor: errors.password ? colors.error : colors.border, backgroundColor: colors.surfaceElevated }]}>
              <Ionicons name="lock-closed-outline" size={18} color={colors.textMuted} />
              <TextInput style={[styles.input, { color: colors.textPrimary }]} placeholder="Create a strong password" placeholderTextColor={colors.textMuted} secureTextEntry={!showPassword} value={password} onChangeText={(t) => { setPassword(t); setErrors((e) => ({ ...e, password: undefined })); }} />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Ionicons name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={20} color={colors.textMuted} />
              </TouchableOpacity>
            </View>
            {errors.password && <Text style={[styles.errorText, { color: colors.error }]}>{errors.password}</Text>}
            {strength && (
              <View style={styles.strengthContainer}>
                <View style={[styles.strengthBarBg, { backgroundColor: colors.border }]}>
                  <View style={[styles.strengthBarFill, { backgroundColor: strength.color, width: strength.pct as any }]} />
                </View>
                <Text style={[styles.strengthLabel, { color: strength.color }]}>{strength.label}</Text>
              </View>
            )}
          </View>

          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: colors.textPrimary }]}>Sign up as</Text>
            <View style={[styles.roleToggle, { backgroundColor: colors.surfaceElevated, borderColor: colors.border }]}>
              {(['member', 'admin'] as AppRole[]).map((r) => (
                <TouchableOpacity key={r} style={[styles.roleOption, role === r && { backgroundColor: colors.primaryGold }]} onPress={() => setRole(r)}>
                  <Text style={[styles.roleText, { color: role === r ? '#1A1A2E' : colors.textSecondary }]}>{r === 'admin' ? 'Admin' : 'Member'}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <Button title="Create Account" onPress={handleSignUp} loading={loading} style={styles.signupButton} size="large" />
          <TouchableOpacity style={styles.toggleContainer} onPress={() => router.back()}>
            <Text style={[styles.toggleText, { color: colors.textSecondary }]}>Already have an account? <Text style={{ color: colors.primaryBlue, fontWeight: '600' }}>Log In</Text></Text>
          </TouchableOpacity>
          <Text style={[styles.terms, { color: colors.textMuted }]}>By continuing, you agree to our terms</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { flexGrow: 1 },
  topSection: { paddingTop: 70, paddingBottom: 50, alignItems: 'center' },
  logo: { width: 80, height: 80, marginBottom: 10 },
  brandName: { fontSize: 20, fontWeight: '700', color: '#FFFFFF' },
  bottomSection: { flex: 1, borderTopLeftRadius: 24, borderTopRightRadius: 24, marginTop: -20, paddingHorizontal: 24, paddingTop: 28 },
  heading: { fontSize: 26, fontWeight: '700', marginBottom: 4 },
  subheading: { fontSize: 15, marginBottom: 24 },
  errorBanner: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 10, borderRadius: 8, marginBottom: 16, gap: 8 },
  inputGroup: { marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '600', marginBottom: 6 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', borderWidth: 1.5, borderRadius: 10, paddingHorizontal: 12, height: 48, gap: 8 },
  input: { flex: 1, fontSize: 15 },
  errorText: { fontSize: 12, marginTop: 4, marginLeft: 4 },
  strengthContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 8, gap: 8 },
  strengthBarBg: { flex: 1, height: 4, borderRadius: 2, overflow: 'hidden' },
  strengthBarFill: { height: '100%', borderRadius: 2 },
  strengthLabel: { fontSize: 12, fontWeight: '600' },
  roleToggle: { flexDirection: 'row', borderRadius: 8, borderWidth: 1, padding: 3 },
  roleOption: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 6 },
  roleText: { fontSize: 14, fontWeight: '600' },
  signupButton: { marginTop: 8, marginBottom: 20 },
  toggleContainer: { alignItems: 'center', marginBottom: 16 },
  toggleText: { fontSize: 14 },
  terms: { fontSize: 12, textAlign: 'center', marginBottom: 32 },
});
