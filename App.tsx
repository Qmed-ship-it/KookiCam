import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Button, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import CameraDemo from './src/screens/CameraDemo';
import PhotoPreview from './src/screens/PhotoPreview';
import { StatusBar } from 'expo-status-bar';

const Stack = createNativeStackNavigator();

function HomeScreen({ navigation }: any) {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={{ marginBottom: 12 }}>Welcome to KookiCam</Text>
      <Button title="Open Camera Demo" onPress={() => navigation.navigate('CameraDemo')} />
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="CameraDemo" component={CameraDemo} options={{ title: 'Camera' }} />
        <Stack.Screen name="PhotoPreview" component={PhotoPreview} options={{ title: 'Preview' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
