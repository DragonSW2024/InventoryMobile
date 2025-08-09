import React, { useState, useContext } from 'react';
import {
  View,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Animated
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ThemeContext } from '../theme/ThemeContext';

const SignupScreen = ({ navigation }) => {
  const { colors } = useContext(ThemeContext);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [secureTextEntry, setSecureTextEntry] = useState(true);
  const [loading, setLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastOpacity] = useState(new Animated.Value(0));

  const showToast = (message) => {
    setToastMessage(message);
    Animated.timing(toastOpacity, {
      toValue: 1,
      duration: 200,
      useNativeDriver: true,
    }).start(() => {
      setTimeout(() => {
        Animated.timing(toastOpacity, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }).start();
      }, 2000);
    });
  };

  const handleSignup = async () => {
    if (!name || !email || !password || !confirmPassword) {
      showToast('Please fill in all fields');
      return;
    }

    if (password !== confirmPassword) {
      showToast('Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      const existingUser = await AsyncStorage.getItem('userData');
      if (existingUser) {
        const parsedData = JSON.parse(existingUser);
        if (parsedData.email === email) {
          showToast('User with this email already exists');
          setLoading(false);
          return;
        }
      }

      const userData = { name, email, password };
      await AsyncStorage.setItem('userData', JSON.stringify(userData));
      showToast('Account created successfully!');
      setTimeout(() => navigation.goBack(), 1500);
    } catch (error) {
      showToast('Something went wrong');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.keyboardAvoidingView}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.logoContainer}>
          <Text style={[styles.title, { color: colors.text }]}>Create Account</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Join us to get started
          </Text>
        </View>

        {/* Full Name */}
        <TextInput
          style={[styles.input, { borderColor: colors.primary, color: colors.text }]}
          placeholder="Full Name"
          placeholderTextColor={colors.textSecondary}
          value={name}
          onChangeText={setName}
        />

        {/* Email */}
        <TextInput
          style={[styles.input, { borderColor: colors.primary, color: colors.text }]}
          placeholder="Email"
          placeholderTextColor={colors.textSecondary}
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        {/* Password */}
        <View style={styles.passwordWrapper}>
          <TextInput
            style={[
              styles.input,
              styles.passwordInput,
              { borderColor: colors.primary, color: colors.text },
            ]}
            placeholder="Password"
            placeholderTextColor={colors.textSecondary}
            secureTextEntry={secureTextEntry}
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity
            style={styles.eyeButton}
            onPress={() => setSecureTextEntry(!secureTextEntry)}
          >
            <Text style={{ color: colors.primary }}>
              {secureTextEntry ? '👁️‍🗨️' : '👁️'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Confirm Password */}
        <TextInput
          style={[styles.input, { borderColor: colors.primary, color: colors.text }]}
          placeholder="Confirm Password"
          placeholderTextColor={colors.textSecondary}
          secureTextEntry={secureTextEntry}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />

        {/* Sign Up Button */}
        <TouchableOpacity
          style={[styles.button, { backgroundColor: colors.primary }]}
          onPress={handleSignup}
          disabled={loading}
        >
          <Text style={styles.buttonLabel}>
            {loading ? 'Creating...' : 'Sign Up'}
          </Text>
        </TouchableOpacity>

        {/* Footer */}
        <Text style={[styles.footerText, { color: colors.textSecondary }]}>
          Already have an account?{' '}
          <Text
            style={[styles.link, { color: colors.primary }]}
            onPress={() => navigation.goBack()}
          >
            Login
          </Text>
        </Text>

        {/* Toast */}
        {toastMessage ? (
          <Animated.View
            style={[
              styles.toast,
              { opacity: toastOpacity, backgroundColor: colors.error },
            ]}
          >
            <Text style={styles.toastText}>{toastMessage}</Text>
          </Animated.View>
        ) : null}
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  keyboardAvoidingView: { flex: 1 },
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  logoContainer: { alignItems: 'center', marginBottom: 30 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 5 },
  subtitle: { fontSize: 16, marginBottom: 20 },
  input: {
    borderWidth: 1,
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
    fontSize: 16,
  },
  passwordWrapper: { position: 'relative' },
  passwordInput: { paddingRight: 45 },
  eyeButton: { position: 'absolute', right: 10, top: 12 },
  button: {
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonLabel: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  footerText: { marginTop: 20, textAlign: 'center' },
  link: { fontWeight: 'bold' },
  toast: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    right: 20,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  toastText: { color: '#fff', fontSize: 14 },
});

export default SignupScreen;
