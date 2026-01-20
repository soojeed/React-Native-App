import React, { useState } from 'react';
import { View, Text, TextInput, Alert, Image, TouchableOpacity} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggIn, setIsLoggIn] = useState(false);
  const [isRegister, setIsRegister] = useState(false);

  const registerUser = async () => {
    if(username === ''|| password === '') {
      Alert.alert('Error', 'Username and password are required.');
      return;
    }
    try {
      await AsyncStorage.setItem('username', username);
      await AsyncStorage.setItem('password', password);
      Alert.alert('Success', 'User registered successfully.');
    } catch (error) {
      Alert.alert('Error', 'Failed to register user.');
    }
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
        <Text style={{
          color: 'white', fontSize: 26, width: '150px', shadowRadius: 20,  fontWeight: 'bold', textAlign: 'center'
        }}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity  style={{
        backgroundColor: 'orange',height: 50,marginTop: 10,justifyContent: 'center'
      }}>
        <Text  style={{
          color: 'white', fontSize: 26, width: '150px', shadowRadius: 20, fontWeight: 'bold', textAlign: 'center'
        }} onPress={registerUser}>Register </Text>
      </TouchableOpacity>
    </View>
  );
}
