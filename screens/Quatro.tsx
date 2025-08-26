import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import Constants from 'expo-constants';

import logo from '../assets/adaptive-icon.png';

export default function Um() {
  return (
    <View style={styles.container}>
      <View style={styles.topo}>
        <View style={styles.lime}>
          <Image source={logo} style={styles.image} resizeMode="contain" />
        </View>
        <View style={styles.colunaDireita}>
          <View style={styles.teal}>
            <Image source={logo} style={styles.image} resizeMode="contain" />
          </View>
          <View style={styles.skyblue}>
            <Image source={logo} style={styles.image} resizeMode="contain" />
          </View>
        </View>
      </View>
      <View style={styles.baixo}>
        <Image source={logo} style={styles.image} resizeMode="contain" />
      </View>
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
    justifyContent: 'center',
    alignItems: 'center',
  },
  colunaDireita: {
    flex: 0.5,
    flexDirection: 'column',
  },
  teal: {
    flex: 0.5,
    backgroundColor: 'teal',
    justifyContent: 'center',
    alignItems: 'center',
  },
  skyblue: {
    flex: 0.5,
    backgroundColor: 'skyblue',
    justifyContent: 'center',
    alignItems: 'center',
  },
  baixo: {
    flex: 0.5,
    backgroundColor: 'salmon',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    flex: 1,
    width: undefined,
    height: undefined,
    alignSelf: 'center',
  },
});
