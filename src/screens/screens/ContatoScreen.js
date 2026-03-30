import { StyleSheet, View, Text } from 'react-native';

export default function ContatoScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Contato Tsai</Text>

      <View style={styles.caixaInfo}>
        <Text style={styles.texto}>Tel: (19) 48786922</Text>
        <Text style={styles.texto}>Whats: (19) 98454421</Text>
        <Text style={styles.texto}>Endereço: Avenida Brasil, 500 SP</Text>
        <Text style={styles.texto}>CNPJ: 17.365.687/0008-00</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  caixaInfo: { backgroundColor: '#f9f9f9', padding: 15, borderRadius: 10 },
  texto: { fontSize: 16, marginBottom: 10 }
});