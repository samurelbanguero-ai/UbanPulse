import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  ScrollView, KeyboardAvoidingView, Platform, Alert, Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../src/context/AuthContext';
import { COLORS, SIZES, SHADOWS } from '../../src/constants/theme';
import { Input, Button } from '../../src/components/UI';

export default function RegisterScreen() {
  const router = useRouter();
  const { register } = useAuth();

  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!nombre.trim()) e.nombre = 'El nombre es requerido';
    if (!email.trim()) e.email = 'El email es requerido';
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = 'Email inválido';
    if (!password) e.password = 'La contraseña es requerida';
    else if (password.length < 6) e.password = 'Mínimo 6 caracteres';
    if (password !== confirmPassword) e.confirmPassword = 'Las contraseñas no coinciden';
    if (!accepted) e.accepted = 'Debes aceptar los términos';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleRegister() {
    if (!validate()) return;
    setLoading(true);
    try {
      await register(nombre.trim(), email.trim().toLowerCase(), password);
      // Navegar a verificación OTP
      router.push({ pathname: '/(auth)/verify-otp', params: { email: email.trim() } });
    } catch (err) {
      const msg = err?.response?.data?.msg || err?.response?.data?.error || err.message || 'Error al registrarse';
      Alert.alert('Error', msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={26} color={COLORS.text} />
          </TouchableOpacity>
          <Image 
            source={require('../../assets/icon.png')} 
            style={styles.logoMiniImage} 
            resizeMode="contain"
          />
        </View>

        {/* Título */}
        <View style={styles.titleSection}>
          <Text style={styles.title}>CREA TU CUENTA</Text>
          <Text style={styles.subtitle}>Crea una cuenta para acceder a todos los servicios</Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <Input
            label="Nombre completo"
            value={nombre}
            onChangeText={(t) => { setNombre(t); setErrors(p => ({ ...p, nombre: '' })); }}
            placeholder="Tu nombre"
            autoCapitalize="words"
            error={errors.nombre}
            leftIcon={<Ionicons name="person-outline" size={18} color={COLORS.textSecondary} />}
          />

          <Input
            label="Email"
            value={email}
            onChangeText={(t) => { setEmail(t); setErrors(p => ({ ...p, email: '' })); }}
            placeholder="tu@email.com"
            keyboardType="email-address"
            error={errors.email}
            leftIcon={<Ionicons name="mail-outline" size={18} color={COLORS.textSecondary} />}
          />

          <Input
            label="Contraseña"
            value={password}
            onChangeText={(t) => { setPassword(t); setErrors(p => ({ ...p, password: '' })); }}
            placeholder="••••••••"
            secureTextEntry={!showPass}
            error={errors.password}
            leftIcon={<Ionicons name="lock-closed-outline" size={18} color={COLORS.textSecondary} />}
            rightIcon={
              <TouchableOpacity onPress={() => setShowPass(!showPass)}>
                <Ionicons name={showPass ? 'eye-off-outline' : 'eye-outline'} size={20} color={COLORS.textSecondary} />
              </TouchableOpacity>
            }
          />

          <Input
            label="Confirmar contraseña"
            value={confirmPassword}
            onChangeText={(t) => { setConfirmPassword(t); setErrors(p => ({ ...p, confirmPassword: '' })); }}
            placeholder="••••••••"
            secureTextEntry={!showConfirm}
            error={errors.confirmPassword}
            leftIcon={<Ionicons name="lock-closed-outline" size={18} color={COLORS.textSecondary} />}
            rightIcon={
              <TouchableOpacity onPress={() => setShowConfirm(!showConfirm)}>
                <Ionicons name={showConfirm ? 'eye-off-outline' : 'eye-outline'} size={20} color={COLORS.textSecondary} />
              </TouchableOpacity>
            }
          />

          {/* Checkbox términos */}
          <View style={styles.checkRow}>
            <TouchableOpacity
              onPress={() => { setAccepted(!accepted); setErrors(p => ({ ...p, accepted: '' })); }}
              activeOpacity={0.7}
              hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}
            >
              <View style={[styles.checkbox, accepted && styles.checkboxChecked]}>
                {accepted && <Ionicons name="checkmark" size={14} color={COLORS.white} />}
              </View>
            </TouchableOpacity>
            <Text style={styles.checkText}>
              Al marcar la casilla usted acepta nuestros{' '}
              <Text style={styles.checkLink} onPress={() => router.push('/(auth)/terms')}>
                Términos y Condiciones
              </Text>
            </Text>
          </View>
          {errors.accepted && <Text style={styles.errorSmall}>{errors.accepted}</Text>}
        </View>

        <Button
          title="SIGUIENTE"
          onPress={handleRegister}
          loading={loading}
          style={styles.registerBtn}
          size="lg"
        />

        {/* Separador */}
        <View style={styles.separator}>
          <View style={styles.separatorLine} />
          <Text style={styles.separatorText}>continuar con</Text>
          <View style={styles.separatorLine} />
        </View>

        {/* Social */}
        <View style={styles.socialRow}>
          <TouchableOpacity style={styles.socialBtn}>
            <Ionicons name="logo-google" size={20} color="#DB4437" />
            <Text style={styles.socialText}>Google</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialBtn}>
            <Ionicons name="logo-facebook" size={20} color="#1877F2" />
            <Text style={styles.socialText}>Facebook</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.loginLink} onPress={() => router.replace('/(auth)/login')}>
          <Text style={styles.loginLinkText}>
            ¿Ya eres miembro?{' '}
            <Text style={styles.loginLinkBold}>Iniciar sesión</Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  scroll: { flexGrow: 1, paddingHorizontal: SIZES.p6, paddingBottom: 40 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingTop: 56,
    marginBottom: 10,
  },
  backBtn: {
    width: 40, height: 40,
    borderRadius: 12,
    marginTop: 20,
    backgroundColor: COLORS.inputBg,
    alignItems: 'center', justifyContent: 'center',
  },
  logoMiniImage: {
    width: 120, height: 120,
    marginTop: 20,
  },
  titleSection: { marginBottom: 28, marginTop: -20 },
  title: { fontSize: SIZES.xxl, fontWeight: '800', color: COLORS.text, letterSpacing: 1, marginBottom: 8 },
  subtitle: { fontSize: SIZES.base, color: COLORS.textSecondary, lineHeight: 22 },
  form: { marginBottom: 8 },
  checkRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 8, gap: 10 },
  checkbox: {
    width: 20, height: 20, borderRadius: 5,
    borderWidth: 2, borderColor: COLORS.border,
    alignItems: 'center', justifyContent: 'center',
    marginTop: 2, flexShrink: 0,
  },
  checkboxChecked: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  checkText: { flex: 1, fontSize: SIZES.sm, color: COLORS.textSecondary, lineHeight: 18 },
  checkLink: { color: COLORS.primary, fontWeight: '600' },
  errorSmall: { color: COLORS.error, fontSize: SIZES.xs, marginTop: 2, marginBottom: 8 },
  registerBtn: { borderRadius: SIZES.radiusMd, marginBottom: 28, marginTop: 8 },
  separator: { flexDirection: 'row', alignItems: 'center', marginBottom: 20, gap: 12 },
  separatorLine: { flex: 1, height: 1, backgroundColor: COLORS.border },
  separatorText: { fontSize: SIZES.sm, color: COLORS.textSecondary },
  socialRow: { flexDirection: 'row', gap: 12, marginBottom: 28 },
  socialBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 8, paddingVertical: 14,
    borderRadius: SIZES.radiusMd, borderWidth: 1.5, borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    ...SHADOWS.small,
  },
  socialText: { fontSize: SIZES.sm, fontWeight: '600', color: COLORS.text },
  loginLink: { alignItems: 'center' },
  loginLinkText: { fontSize: SIZES.base, color: COLORS.textSecondary },
  loginLinkBold: { color: COLORS.primary, fontWeight: '700' },
});