import React from 'react';
import Oito from './screens/Oito';
import { StatusBar } from 'react-native';


export default function App() {
  return (
    <>
      <StatusBar hidden />
      <Oito />
    </>
  );
}
