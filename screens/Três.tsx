// screens/Um.js
import React from 'react';
import { View, StyleSheet } from 'react-native';
import Constants from 'expo-constants';

export default function Um() {
  return (
    <View style={styles.container}>
      <View style={styles.topo}>
        <View style={styles.lime} />
        <View style={styles.colunaDireita}>
          <View style={styles.teal} />
          <View style={styles.skyblue} />
        </View>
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
  colunaDireita: {
    flex: 0.5,
    flexDirection: 'column',
  },
  teal: {
    flex: 0.5,
    backgroundColor: 'teal',
  },
  skyblue: {
    flex: 0.5,
    backgroundColor: 'skyblue',
  },
  baixo: {
    flex: 0.5,
    backgroundColor: 'salmon',
  },
});
