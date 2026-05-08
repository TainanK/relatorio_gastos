import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { styles } from './style';
import { Ionicons } from '@expo/vector-icons';

interface Gasto {
  id: string;
  info: string;
  valor: number;
}

export default function ListaGastos() {
  const router = useRouter();
  

  const [gastos, setGastos] = useState<Gasto[]>([
    { id: '1', info: 'Mercado', valor: 250.50 },
    { id: '2', info: 'Internet', valor: 100.00 },
    { id: '3', info: 'Gasolina', valor: 150.00 },
  ]);

 
  const totalGasto = gastos.reduce((acc, item) => acc + item.valor, 0);


  const excluirItem = (id: string) => {
    setGastos(prev => prev.filter(item => item.id !== id));
  };

  return (
    <View style={styles.container}>
      
      <View style={styles.header}>
        <Text style={styles.title}>Total Gasto</Text>
        <Text style={styles.totalValue}>R$ {totalGasto.toFixed(2)}</Text>
      </View>

      
      <FlatList
        data={gastos}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
        ListHeaderComponent={() => (
          <View style={styles.tableHeader}>
            <Text style={[styles.columnLabel, { flex: 0.5 }]}>Exc.</Text>
            <Text style={[styles.columnLabel, { flex: 2 }]}>Informações</Text>
            <Text style={[styles.columnLabel, { flex: 1, textAlign: 'right' }]}>Valor</Text>
          </View>
        )}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <TouchableOpacity 
              style={{ flex: 0.5 }} 
              onPress={() => excluirItem(item.id)}
            >
              <Ionicons name="close" size={22} color="#ff4444" />
            </TouchableOpacity>

            <Text style={[styles.cellText, { flex: 2 }]}>{item.info}</Text>

            <Text style={[styles.cellValue, { flex: 1 }]}>
              R$ {item.valor.toFixed(2)}
            </Text>
          </View>
        )}
      />


      <TouchableOpacity 
        style={styles.buttonInsert} 
        onPress={() => router.push('/formulario/formulario')}
      >
        
        <Text style={styles.buttonText}>Inserir</Text>
      </TouchableOpacity>
    </View>
  );
}
