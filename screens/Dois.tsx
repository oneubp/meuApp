import React from 'react';
import { View, StyleSheet } from 'react-native';
import Constants from 'expo-constants';

export default function Um() {
  return (
    <View style={styles.container}>
      <View style={styles.topo}>
        <View style={styles.lime} />
        <View style={styles.aquamarine} />
      </View>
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
    flexDirection: 'row', 
    backgroundColor: 'crimson', 
  },
  lime: {
    flex: 0.5,
    backgroundColor: 'lime',
  },
  aquamarine: {
    flex: 0.5,
    backgroundColor: 'aquamarine',
  },
  baixo: {
    flex: 0.5,
    backgroundColor: 'salmon',
  },
});
