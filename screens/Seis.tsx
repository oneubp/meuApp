import React, { useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';

export default function Seis() {
  const [nome, setNome] = useState('');
  const [idade, setIdade] = useState('');
  const [dadosSalvos, setDadosSalvos] = useState(null);

  const salvar = () => {
    if (nome.trim() === '' || idade.trim() === '') {
      alert('Por favor, preencha os dois campos.');
      return;
    }
    setDadosSalvos({ nome, idade });
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <TextInput
        placeholder="Nome"
        style={styles.input}
        value={nome}
        onChangeText={setNome}
      />
      <TextInput
        placeholder="Idade"
        style={styles.input}
        value={idade}
        onChangeText={setIdade}
        keyboardType="numeric"
      />
      <Button title="Salvar" onPress={salvar} />

      {dadosSalvos && (
        <View style={styles.resultado}>
          <Text>Nome: {dadosSalvos.nome}</Text>
          <Text>Idade: {dadosSalvos.idade}</Text>
        </View>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: 'white',
  },
  input: {
    borderColor: '#999',
    borderWidth: 1,
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
  },
  resultado: {
    marginTop: 20,
    alignItems: 'center',
  },
});
