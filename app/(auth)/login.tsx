import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';
import { useAuth, AppRole } from '../../context/AuthContext';
import Button from '../../components/ui/Button';

export default function LoginScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState<AppRole>('member');
  const [errors, setErrors] = useState<{ email?: string; password?: string; general?: string }>({});

  const validate = () => {
    const e: typeof errors = {};
    if (!email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Please enter a valid email address';
    if (!password.trim()) e.password = 'Password is required';
    else if (password.length < 6) e.password = 'Password must be at least 6 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleLogin = async () => {
    if (!validate()) return;
    setLoading(true);
    const result = await signIn(email, password, role);
    setLoading(false);
    if (result.success) router.replace('/(tabs)');
    else setErrors({ general: result.error });
  };

  return (
    <KeyboardAvoidingView style={[styles.container, { backgroundColor: colors.surface }]} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView contentContainerStyle={styles.scrollContent} bounces={false}>
        <View style={[styles.topSection, { backgroundColor: colors.accentBlue }]}>
          <Image source={require('../../assets/fbla-logo.png')} style={styles.logo} resizeMode="contain" />
          <Text style={styles.brandName}>FBLA Connect</Text>
        </View>
        <View style={[styles.bottomSection, { backgroundColor: colors.surface }]}>
          <Text style={[styles.heading, { color: colors.textPrimary }]}>Welcome Back</Text>
          <Text style={[styles.subheading, { color: colors.textSecondary }]}>Sign in to your account</Text>

          {errors.general && (
            <View style={[styles.errorBanner, { backgroundColor: '#2E0A0A' }]}>
              <Ionicons name="alert-circle" size={16} color={colors.error} />
              <Text style={[styles.errorBannerText, { color: colors.error }]}>{errors.general}</Text>
            </View>
          )}

          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: colors.textPrimary }]}>Email</Text>
            <View style={[styles.inputContainer, { borderColor: errors.email ? colors.error : colors.border, backgroundColor: colors.surfaceElevated }]}>
              <Ionicons name="mail-outline" size={18} color={colors.textMuted} />
              <TextInput style={[styles.input, { color: colors.textPrimary }]} placeholder="you@school.edu" placeholderTextColor={colors.textMuted} keyboardType="email-address" autoCapitalize="none" autoCorrect={false} value={email} onChangeText={(t) => { setEmail(t); setErrors((e) => ({ ...e, email: undefined })); }} accessibilityLabel="Email address" />
            </View>
            {errors.email && <Text style={[styles.errorText, { color: colors.error }]}>{errors.email}</Text>}
          </View>

          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: colors.textPrimary }]}>Password</Text>
            <View style={[styles.inputContainer, { borderColor: errors.password ? colors.error : colors.border, backgroundColor: colors.surfaceElevated }]}>
              <Ionicons name="lock-closed-outline" size={18} color={colors.textMuted} />
              <TextInput style={[styles.input, { color: colors.textPrimary }]} placeholder="Enter your password" placeholderTextColor={colors.textMuted} secureTextEntry={!showPassword} value={password} onChangeText={(t) => { setPassword(t); setErrors((e) => ({ ...e, password: undefined })); }} accessibilityLabel="Password" />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Ionicons name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={20} color={colors.textMuted} />
              </TouchableOpacity>
            </View>
            {errors.password && <Text style={[styles.errorText, { color: colors.error }]}>{errors.password}</Text>}
          </View>

          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: colors.textPrimary }]}>Sign in as</Text>
            <View style={[styles.roleToggle, { backgroundColor: colors.surfaceElevated, borderColor: colors.border }]}>
              {(['member', 'admin'] as AppRole[]).map((r) => (
                <TouchableOpacity key={r} style={[styles.roleOption, role === r && { backgroundColor: colors.primaryGold }]} onPress={() => setRole(r)}>
                  <Text style={[styles.roleText, { color: role === r ? '#1A1A2E' : colors.textSecondary }]}>{r === 'admin' ? 'Admin' : 'Member'}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <Button title="Log In" onPress={handleLogin} loading={loading} style={styles.loginButton} size="large" />
          <Button title="Continue with Google" onPress={() => Alert.alert('Demo Mode', 'Google sign-in is not available in demo mode.')} variant="outline" style={styles.googleButton} icon={<Ionicons name="logo-google" size={18} color={colors.primaryBlue} />} />

          <TouchableOpacity style={styles.toggleContainer} onPress={() => router.push('/(auth)/signup')}>
            <Text style={[styles.toggleText, { color: colors.textSecondary }]}>Don't have an account? <Text style={{ color: colors.primaryBlue, fontWeight: '600' }}>Sign Up</Text></Text>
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
  topSection: { paddingTop: 80, paddingBottom: 50, alignItems: 'center' },
  logo: { width: 90, height: 90, marginBottom: 12 },
  brandName: { fontSize: 22, fontWeight: '700', color: '#FFFFFF' },
  bottomSection: { flex: 1, borderTopLeftRadius: 24, borderTopRightRadius: 24, marginTop: -20, paddingHorizontal: 24, paddingTop: 32 },
  heading: { fontSize: 26, fontWeight: '700', marginBottom: 4 },
  subheading: { fontSize: 15, marginBottom: 24 },
  errorBanner: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 10, borderRadius: 8, marginBottom: 16, gap: 8 },
  errorBannerText: { fontSize: 13, flex: 1 },
  inputGroup: { marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '600', marginBottom: 6 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', borderWidth: 1.5, borderRadius: 10, paddingHorizontal: 12, height: 48, gap: 8 },
  input: { flex: 1, fontSize: 15 },
  errorText: { fontSize: 12, marginTop: 4, marginLeft: 4 },
  roleToggle: { flexDirection: 'row', borderRadius: 8, borderWidth: 1, padding: 3 },
  roleOption: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 6 },
  roleText: { fontSize: 14, fontWeight: '600' },
  loginButton: { marginTop: 8, marginBottom: 12 },
  googleButton: { marginBottom: 20 },
  toggleContainer: { alignItems: 'center', marginBottom: 16 },
  toggleText: { fontSize: 14 },
  terms: { fontSize: 12, textAlign: 'center', marginBottom: 32 },
});
