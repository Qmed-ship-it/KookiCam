import React from 'react';
import { Button, Image, StyleSheet, View } from 'react-native';

export default function PhotoPreview({ route, navigation }: any) {
  const { photo } = route.params || {};
  if (!photo) return <View style={styles.container}><Button title="Back" onPress={() => navigation.goBack()} /></View>;

  return (
    <View style={styles.container}>
      <Image source={{ uri: photo.uri }} style={styles.image} resizeMode="contain" />
      <Button title="Back" onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center' },
  image: { width: '100%', height: '80%' },
});
