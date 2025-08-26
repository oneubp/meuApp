import React from 'react';
import { View, StyleSheet, Image, TouchableOpacity, Alert, Platform } from 'react-native';
import Constants from 'expo-constants';

import logo from '../assets/adaptive-icon.png';

export default function Cinco() {
  const handlePress = () => {
    console.log('Imagem clicada!');
    if (Platform.OS === 'web') {
      alert('Boa noite!');
    } else {
      Alert.alert('Aviso', 'Boa noite!');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.topo}>
        <View style={styles.lime}>
          <TouchableOpacity onPress={handlePress} activeOpacity={0.7}>
            <Image source={logo} style={styles.image} resizeMode="contain" />
          </TouchableOpacity>
        </View>
        <View style={styles.colunaDireita}>
          <View style={styles.teal}>
            <TouchableOpacity onPress={handlePress} activeOpacity={0.7}>
              <Image source={logo} style={styles.image} resizeMode="contain" />
            </TouchableOpacity>
          </View>
          <View style={styles.skyblue}>
            <TouchableOpacity onPress={handlePress} activeOpacity={0.7}>
              <Image source={logo} style={styles.image} resizeMode="contain" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <View style={styles.baixo}>
        <TouchableOpacity onPress={handlePress} activeOpacity={0.7}>
          <Image source={logo} style={styles.image} resizeMode="contain" />
        </TouchableOpacity>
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
    width: 64,
    height: 64,
  },
});
