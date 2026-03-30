import { StyleSheet, View, Text, Image, Button } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Image source={require('../../assets/tsai.logo.png')} style={styles.logo} />
      
      <Text style={styles.titulo}>Tsai Technology</Text>
      <Text style={styles.descricao}>Inovação Oriental ao seu alcance</Text>

      <View style={styles.areaBotoes}>
        <Button title="Ver Produtos" color="#A81509" onPress={() => navigation.navigate('Produtos')} />
        <View style={{ height: 15 }} />
        <Button title="Contato" color="#D4AF37" onPress={() => navigation.navigate('Contato')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({

  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFF' },
  logo: { width: 220, height: 220, marginBottom: 20, resizeMode: 'contain' },
  titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  descricao: { fontSize: 16, color: '#666', marginBottom: 40, fontStyle: 'italic' },
  areaBotoes: { width: '80%' }
});