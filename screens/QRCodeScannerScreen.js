import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, Dimensions, Animated, Easing, Alert } from 'react-native';
import { BarCodeScanner } from 'expo-barcode-scanner';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');
const scannerSize = width * 0.7;

const QRCodeScannerScreen = ({ navigation }) => {
  const [hasPermission, setHasPermission] = useState(null);
  const [scanned, setScanned] = useState(false);
  const [torchOn, setTorchOn] = useState(false);
  const [linePosition] = useState(new Animated.Value(0));

  useEffect(() => {
    (async () => {
      const { status } = await BarCodeScanner.requestPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  useEffect(() => {
    const animateLine = () => {
      linePosition.setValue(0);
      Animated.timing(linePosition, {
        toValue: 1,
        duration: 2000,
        easing: Easing.linear,
        useNativeDriver: true,
      }).start(animateLine);
    };
    animateLine();
  }, []);

  const handleBarCodeScanned = ({ type, data }) => {
    setScanned(true);
    Alert.alert(
      'QR Code Scanned',
      `Type: ${type}\nData: ${data}`,
      [{ text: 'OK', onPress: () => setScanned(false) }],
      { cancelable: false }
    );
  };

  const translateY = linePosition.interpolate({
    inputRange: [0, 1],
    outputRange: [0, scannerSize - 4],
  });

  if (hasPermission === null) {
    return (
      <View style={styles.container}>
        <Text style={styles.permissionText}>Requesting camera permission...</Text>
      </View>
    );
  }

  if (hasPermission === false) {
    return (
      <View style={styles.container}>
        <Text style={styles.permissionText}>No access to camera</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Scanner */}
      <BarCodeScanner
        onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
        style={StyleSheet.absoluteFillObject}
        barCodeTypes={[BarCodeScanner.Constants.BarCodeType.qr]}
        torchMode={torchOn
          ? BarCodeScanner.Constants.TorchMode.on
          : BarCodeScanner.Constants.TorchMode.off}
      />

      {/* Overlay */}
      <View style={styles.overlay}>
        {/* Top Bar */}
        <View style={styles.topBar}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <MaterialIcons name="arrow-back" size={28} color="#FFF" />
          </TouchableOpacity>
          <Text style={styles.title}>Scan QR Code</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Scanner Frame */}
        <View style={styles.scannerFrame}>
          <View style={[styles.corner, styles.cornerTopLeft]} />
          <View style={[styles.corner, styles.cornerTopRight]} />
          <Animated.View
            style={[
              styles.scannerLine,
              { transform: [{ translateY }], backgroundColor: '#00FF00' },
            ]}
          />
          <View style={[styles.corner, styles.cornerBottomLeft]} />
          <View style={[styles.corner, styles.cornerBottomRight]} />
        </View>

        {/* Bottom Controls */}
        <View style={styles.bottomControls}>
          <TouchableOpacity style={styles.controlButton} onPress={() => setTorchOn(!torchOn)}>
            <MaterialCommunityIcons
              name={torchOn ? 'flashlight-off' : 'flashlight'}
              size={28}
              color="#FFF"
            />
            <Text style={styles.controlText}>Light</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.controlButton} onPress={() => setScanned(false)}>
            <MaterialCommunityIcons name="qrcode-scan" size={28} color="#FFF" />
            <Text style={styles.controlText}>Scan Again</Text>
          </TouchableOpacity>
        </View>

        {/* Help Text */}
        <View style={styles.helpContainer}>
          <Text style={styles.helpText}>Point your camera at a QR code to scan</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center' },
  overlay: { flex: 1, justifyContent: 'space-between' },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: { color: '#FFF', fontSize: 20, fontWeight: 'bold' },
  scannerFrame: {
    width: scannerSize,
    height: scannerSize,
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    backgroundColor: 'transparent',
    position: 'relative',
  },
  corner: { position: 'absolute', width: 30, height: 30, borderColor: '#FFF' },
  cornerTopLeft: { top: 0, left: 0, borderTopWidth: 4, borderLeftWidth: 4 },
  cornerTopRight: { top: 0, right: 0, borderTopWidth: 4, borderRightWidth: 4 },
  cornerBottomLeft: { bottom: 0, left: 0, borderBottomWidth: 4, borderLeftWidth: 4 },
  cornerBottomRight: { bottom: 0, right: 0, borderBottomWidth: 4, borderRightWidth: 4 },
  scannerLine: { height: 4, width: scannerSize - 20, alignSelf: 'center' },
  bottomControls: { flexDirection: 'row', justifyContent: 'space-around', paddingBottom: 40 },
  controlButton: { alignItems: 'center' },
  controlText: { color: '#FFF', marginTop: 8, fontSize: 14 },
  helpContainer: { position: 'absolute', bottom: 120, alignSelf: 'center' },
  helpText: { color: '#FFF', fontSize: 16, textAlign: 'center' },
  permissionText: { fontSize: 18, textAlign: 'center', color: '#FFF' },
});

export default QRCodeScannerScreen;
