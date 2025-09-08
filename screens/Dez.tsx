import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  TextInput,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Switch,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function Dez() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmaSenha, setConfirmaSenha] = useState('');
  const [role, setRole] = useState('manager'); // valor padrão
  const [keepConnected, setKeepConnected] = useState(false); // switch
  const [dadosLogados, setDadosLogados] = useState<any>(null);

  const handleLogin = () => {
    if (!email || !senha || !confirmaSenha) {
      Alert.alert('Erro', 'Preencha todos os campos');
      return;
    }
    if (senha !== confirmaSenha) {
      Alert.alert('Erro', 'Senha e confirmação não conferem');
      return;
    }
    setDadosLogados({ email, senha, role, keepConnected });
  };

  const handleCadastro = () => {
    Alert.alert('Cadastro', 'Função de cadastro não implementada');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.moldura}>
        <Text style={styles.textoExtra}>Cadastro</Text>

        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          autoComplete="email"
          autoCorrect={false}
          keyboardType="email-address"
        />
        <TextInput
          style={styles.input}
          placeholder="Senha"
          value={senha}
          onChangeText={setSenha}
          secureTextEntry={true}
          maxLength={8}
        />
        <TextInput
          style={styles.input}
          placeholder="Confirme a Senha"
          value={confirmaSenha}
          onChangeText={setConfirmaSenha}
          secureTextEntry={true}
          maxLength={8}
        />

        {/* Campo de seleção perfil */}
        <Text style={styles.label}>Selecione o perfil:</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={role}
            onValueChange={(itemValue) => setRole(itemValue)}
            style={styles.picker}
            dropdownIconColor="white"
          >
            <Picker.Item label="Administrador" value="admin" />
            <Picker.Item label="Gestor" value="manager" />
            <Picker.Item label="Usuário" value="user" />
          </Picker>
        </View>

        {/* Switch manter conectado */}
        <View style={styles.switchContainer}>
          <Text style={styles.switchLabel}>Manter-me conectado</Text>
          <Switch
            value={keepConnected}
            onValueChange={setKeepConnected}
            trackColor={{ false: '#767577', true: '#dbab0b' }}
            thumbColor={keepConnected ? '#f5dd4b' : '#f4f3f4'}
          />
        </View>

        <View style={styles.buttonsContainer}>
          <TouchableOpacity style={styles.button} onPress={handleCadastro}>
            <Text style={styles.buttonText}>Cadastrar-se</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>Logar</Text>
          </TouchableOpacity>
        </View>

        {dadosLogados && (
          <View style={styles.resultContainer}>
            <Text>Email: {dadosLogados.email}</Text>
            <Text>Senha: {dadosLogados.senha}</Text>
            <Text>Perfil: {dadosLogados.role}</Text>
            <Text>
              Manter conectado: {dadosLogados.keepConnected ? 'Sim' : 'Não'}
            </Text>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',  
    alignItems: 'center',      
    padding: 20,
    backgroundColor: '#2f2f2f'
  },
  moldura: {
    width: '100%',
    maxWidth: 270,
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    padding: 15,
    backgroundColor: '#2f2f2f',
  },
  input: {
    borderColor: '#999',
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 15,
    paddingHorizontal: 10,
    paddingVertical: 12,
    fontSize: 16,
    color: 'white'
  },
  label: {
    color: 'white',
    fontSize: 14,
    marginBottom: 5,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 5,
    marginBottom: 15,
    overflow: 'hidden',
  },
  picker: {
    color: 'white',
    backgroundColor: '#2f2f2f',
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  switchLabel: {
    color: 'white',
    fontSize: 14,
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  button: {
    backgroundColor: '#dbab0bff',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 5,
    flex: 1,
    marginHorizontal: 5,
  },
  buttonText: {
    color: 'black',
    fontWeight: '600',
    fontSize: 16,
    textAlign: 'center',
  },
  resultContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  textoExtra: {
    fontSize: 16,
    color: '#cecb11ff',
    marginBottom: 10,
    textAlign: 'center',
  },
});
