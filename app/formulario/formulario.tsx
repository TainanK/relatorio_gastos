import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router'; // Importação correta do router
import { styles } from './style';

export default function FormularioGasto() {

   // const name = "a"
  const router = useRouter();
  
  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');

  const salvarGasto = () => {
    
    if (descricao.trim() === '') {
      alert('A descrição não pode estar vazia!');
      return;
    }

   
    const valorNumerico = parseFloat(valor.replace(',', '.'));
    if (isNaN(valorNumerico) || valorNumerico <= 0) {
      alert('Insira um valor válido maior que zero!');
      return;
    }

    console.log('Salvando:', { descricao, valor: valorNumerico });

   
    router.replace('/lista/lista');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Adicionar um novo gasto</Text>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Descrição</Text>
        <TextInput
          style={styles.input}
          value={descricao}
          onChangeText={setDescricao}
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Valor (R$)</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={valor}
          onChangeText={setValor}
        />
      </View>

      <TouchableOpacity style={styles.buttonSave} onPress={salvarGasto}>
        <Text style={styles.buttonText}>Salvar</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.buttonCancel} 
        onPress={() => router.replace('/lista/lista')} 
      >
        <Text style={styles.cancelText}>Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}
