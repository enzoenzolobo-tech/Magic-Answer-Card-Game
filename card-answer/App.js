import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ImageBackground,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import Constans from 'expo-constants';

export default () => {
  const [resposta, setResposta] = useState('?');
  const [caixaTexto, setCaixaTexto] = useState('');

  const handleResposta = () => {
    if (!caixaTexto) {
      alert('Escreva sua pergunta');
      return;
    }

    let num = Math.floor(Math.random() * 3);

    if (num == 0) {
      setResposta('SIM');
    } else if (num == 1) {
      setResposta('NÃO');
    } else if (num == 2) {
      setResposta('TALVEZ');
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS == 'ios' ? 'padding' : 'height'}
      style={{flex:1, paddingBottom: 20}}>
      <ScrollView style={{ flex: 1 }}>
        <View style={style.header}>
          <Text style={style.textHeader}>Magic Answer Card</Text>
          <Text>Tenha respostas perguntando a carta magica.</Text>
        </View>

        <View style={style.card}>
          <ImageBackground
            source={require('./assets/magic_starABC.png')}
            style={style.imageCard}>
            <View style={style.answer}>
              <Text style={style.textAnswer}>{resposta}</Text>
            </View>
          </ImageBackground>
        </View>

        <TextInput
          placeholder="Qual é a sua pergunta?"
          style={style.input}
          multiline
          value={caixaTexto}
          onChangeText={(e) => setCaixaTexto(e)}
        />

        <View style={style.btnDiv}>
          <TouchableOpacity style={style.btn} onPress={handleResposta}>
            <Text style={{ color: 'white', fontSize: 18 }}>Responder</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const style = StyleSheet.create({
  header: {
    padding: 20,
    paddingTop: 50,
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  textHeader: {
    fontSize: 20,
    fontWeight: 700,
  },
  card: {
    backgroundColor: '#303030',
    flex: 4,
    minWidth: 230,
    borderRadius: 20,
    marginHorizontal: 'auto',
    minHeight: 299,
    marginTop: 20,
  },
  imageCard: {
    backgroundColor: '#1a1a1a',
    borderColor: '#555',
    borderWidth: 2,
    flex: 1,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 15,
    height: 240,
    width: 'auto',
  },
  answer: {
    backgroundColor: '#000',
    paddingHorizontal: 40,
    padding: 15,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#555',
    height: 60,
    minWidth: 130,
    alignItems: 'center',
  },
  textAnswer: {
    color: 'yellow',
    fontSize: 20,
    textAlign: 'center',
    fontWeight: 600,
  },
  input: {
    borderWidth: 2,
    borderColor: '#999',
    margin: 15,
    marginTop: 30,
    marginHorizontal: 40,
    borderRadius: 12,
    color: '#777',
    textAlign: 'center',
    textAlignVertical: 'top',
    minHeight: 120,
    paddingTop: 20,
  },
  btnDiv: {
    flex: 1,
    alignItems: 'center',
  },
  btn: {
    paddingHorizontal: 50,
    padding: 20,
    backgroundColor: '#8b6f47',
    borderRadius: 10,
    marginTop: 20,
  },
});
