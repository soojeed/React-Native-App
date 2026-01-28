import React, { useState } from 'react';
import { View, Text, TextInput, Alert, Image, TouchableOpacity, StyleSheet} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggIn, setIsLoggIn] = useState(false);
  const [isRegister, setIsRegister] = useState(false);

  const registerUser = async  () => {
    if(username === ''|| password === '') {
      alert('Error', 'Username and password are required.');
      return;
    }
    try {
      await AsyncStorage.setItem('username', username);
      await AsyncStorage.setItem('password', password);
      alert('Success', 'User registered successfully.');
      console.log('User registered:', username);
    } catch (error) {
      alert('Error', 'Failed to register user.');
    }
  }

  const loginUser = async () => {
    try {
      const storedUsername = await AsyncStorage.getItem('username');
      const storedPassword = await AsyncStorage.getItem('password');
      
      if (username === storedUsername && password === storedPassword) {
        alert('Success', 'Login successful.');
        setIsLoggIn(true);
        console.log('isLoggIn:', isLoggIn);
        console.log('User logged in:', username, "and password", password);
      } else {
        alert('Error', 'Invalid username or password.');
      }
    } catch (error) {
      alert('Error', 'Failed to login user.');
    }
  }

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0b3ebd",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: "85%",
    backgroundColor: "#fff",
    padding: 25,
    borderRadius: 15,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
  },
  title: {
    fontSize: 60,
    fontWeight: "700",
    color: "#333",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 40,
    color: "#777",
    marginBottom: 25,
    textAlign: "center",
  },
  logoutBtn: {
    backgroundColor: "#E53935",
    paddingVertical: 20,
    paddingHorizontal: 30,
    borderRadius: 10,
  },
  logoutText: {
    color: "#fff",
    fontSize: 25,
    fontWeight: "600",
  },
});

 if(isLoggIn) {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Welcome Back 👋</Text>
        <Text style={styles.subtitle}>
          You are successfully logged in {username}!
        </Text>

    <TouchableOpacity style={styles.logoutBtn} onPress={()=> {
          setIsLoggIn(false);
          setUsername('');
          setPassword('');
    }}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}




  return (
    <View style={{
      flex: 1,justifyContent: 'flex-start', alignItems: 'center', padding: 30, backgroundColor: '#030e4b', paddingTop: 110,
    }}> 
      <Image source={require("./assets/splash-icon.png")}
        style={{ width: 180, height: 180, alignSelf: 'center', borderRadius: 90 }} />
      <Text style={{
        fontSize: 28, textAlign: 'center', marginBottom: 20,
        color: 'white', fontWeight: 'bold', marginTop: 20
      }}>
        Login Information
      </Text>

      <TextInput 
        placeholder="Username"  value={username} onChangeText={setUsername}
        style={{ backgroundColor: 'white', width: '50%', alignItems: 'center', marginBottom: 10, padding: 10, fontSize: 20 }}
      />

      <TextInput
        placeholder="Password" secureTextEntry  value={password} onChangeText={setPassword}
        style={{ backgroundColor: 'white', width: '50%', marginBottom: 15, padding: 10, fontSize: 20 }}
      />

      <TouchableOpacity  
      style={{
        backgroundColor: 'lime',
        height: 50,
        justifyContent: 'center'
      }}>
        <Text onPress={loginUser} style={{
          color: 'white', fontSize: 26, width: '150px',   fontWeight: 'bold', textAlign: 'center'
        }}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity  style={{
        backgroundColor: 'orange',height: 50,marginTop: 10,justifyContent: 'center'
      }}>
        <Text onPress={registerUser}  style={{
          color: 'white', fontSize: 26, width: '150px',  fontWeight: 'bold', textAlign: 'center'
        }} >Register </Text>
      </TouchableOpacity>
    </View>
  );
}
