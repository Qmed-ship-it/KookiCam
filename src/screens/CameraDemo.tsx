import React, { useEffect, useRef, useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { Camera, CameraType } from 'expo-camera';

export default function CameraDemo({ navigation }: any) {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [type, setType] = useState(CameraType.back);
  const cameraRef = useRef<Camera | null>(null);

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  if (hasPermission === null) {
    return <View style={styles.container}><Text>Requesting camera permission...</Text></View>;
  }
  if (hasPermission === false) {
    return <View style={styles.container}><Text>No access to camera</Text></View>;
  }

  return (
    <View style={styles.container}>
      <Camera style={styles.camera} type={type} ref={(r) => (cameraRef.current = r)} />
      <View style={styles.controls}>
        <Button
          title="Flip"
          onPress={() => setType(type === CameraType.back ? CameraType.front : CameraType.back)}
        />
        <Button title="Take Photo" onPress={async () => {
          if (!cameraRef.current) return;
          const photo = await cameraRef.current.takePictureAsync();
          navigation.navigate('PhotoPreview', { photo });
        }} />
        <Button title="Back" onPress={() => navigation.goBack()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  camera: { flex: 1 },
  controls: { padding: 12, backgroundColor: '#fff' },
});
