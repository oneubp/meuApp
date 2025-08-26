import React from 'react';
import { View, StyleSheet } from 'react-native';
import Constants from 'expo-constants';

export default function Um() {
  return (
    <View style={styles.container}>
      <View style={styles.topo} />
      <View style={styles.baixo} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    paddingTop: Constants.statusBarHeight,
  },
  topo: {
    flex: 0.5,
    backgroundColor: 'crimson',
  },
  baixo: {
    flex: 0.5,
    backgroundColor: 'salmon',
  },
});
