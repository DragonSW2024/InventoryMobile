import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from '@expo/vector-icons';

const HomeScreen = ({ navigation, route }) => {
  const [user, setUser] = useState("Demo User");
  const photoURL = ""
  useEffect(() => {
    const loadUserData = async () => {
      try {
        const userData = await AsyncStorage.getItem('userData');
        if (userData) {
          setUser(JSON.parse(userData));
        }
      } catch (error) {
        console.error('Failed to load user data', error);
      }
    };

    if (!user) {
      loadUserData();
    }
  }, []);

  const openScanner = () => {
    navigation.navigate('QRCodeScanner');
  };

  const getRandomColor = () => {
    const letters = '0123456789ABCDEF';
    let color = '';
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  };

  const generateAvatarUrl = (name) => {
    const firstLetter = name.charAt(0);
    const backgroundColor = getRandomColor();
    const imageSize = 130;
    return `https://ui-avatars.com/api/?background=${backgroundColor}&size=${imageSize}&color=FFF&font-size=0.60&name=${firstLetter}`;
  };

  return (
    // <View style={styles.container}>
    //   {user && (
    //     <View style={styles.userInfo}>
    //       <Text style={styles.welcomeText}>Welcome, {user.name}!</Text>
    //       <Text style={styles.emailText}>Email: {user.email}</Text>
    //     </View>
    //   )}

    //   <View style={styles.scannerButtonContainer}>
    //     <Button title="Open QR Code Scanner" onPress={openScanner} />
    //   </View>
    // </View>
    <ScrollView 
      showsVerticalScrollIndicator={false}
      
    >
      <LinearGradient
        style={{ height: 100, padding: 20 }}
        colors={["#1E88E5", "#1565C0"]}
      >
          <View style={styles.header}>
            <View style={{ flexDirection: "row" }}>
              <Image
                source={photoURL ? { uri: photoURL } : { uri: generateAvatarUrl(user)}}
                style={styles.profileStyle}
              />
              <View style={{ paddingLeft: 10, paddingTop: 5 }}>
                <Text style={{ color: "white" }}>Welcome</Text>
                <Text style={{ fontSize: 16, color: "white" }}>{user}</Text>
              </View>
            </View>
            <TouchableOpacity onPress={openScanner}>
              <MaterialCommunityIcons name="qrcode-scan" size={24} color="white" style={{ top: 10 }} />
              {/* <AntDesign name="message1" size={24} color="white" style={{ top: 10 }} /> */}
            </TouchableOpacity>
          </View>
      </LinearGradient>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  profileStyle: {
    width: 50,
    height: 50,
    borderRadius: 100,
  },
  userInfo: {
    marginTop: 50,
    alignItems: 'center',
    marginBottom: 40,
  },
  welcomeText: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  emailText: {
    fontSize: 16,
    color: 'gray',
  },
  scannerButtonContainer: {
    flex: 1,
    justifyContent: 'center',
  },
});

export default HomeScreen;
