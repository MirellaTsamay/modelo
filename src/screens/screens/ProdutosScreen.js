import { StyleSheet, View, Text, Image, Button, ScrollView, Alert, TextInput } from 'react-native';

export default function ProdutosScreen() {
  const adicionar = () => Alert.alert("Tsai", "Produto adicionado ao carrinho");

  return (
    <ScrollView style={styles.scroll}>
      <View style={styles.container}>
        
    
        <View style={styles.cardProduto}>
          <Image source={require('../../assets/teclado.jpg')} style={styles.foto} />
          <View style={styles.info}>
            <Text style={styles.nome}>Teclado Tsai</Text>
            <Text>R$ 300,00 | PIX: R$ 270,00</Text>
            <TextInput style={styles.input} defaultValue="1" keyboardType="numeric" />
            <Button title="Adicionar" onPress={adicionar} />
          </View>
        </View>

        <View style={styles.cardProduto}>
          <Image source={require('../../assets/mouse.jpg')} style={styles.foto} />
          <View style={styles.info}>
            <Text style={styles.nome}>Mouse Tsai</Text>
            <Text>R$ 150,00 | PIX: R$ 135,00</Text>
            <TextInput style={styles.input} defaultValue="1" keyboardType="numeric" />
            <Button title="Adicionar" onPress={adicionar} />
          </View>
        </View>

       
        <View style={styles.cardProduto}>
          <Image source={require('../../assets/monitor.jpg')} style={styles.foto} />
          <View style={styles.info}>
            <Text style={styles.nome}>Monitor Tsai</Text>
            <Text>R$ 900,00 | PIX: R$ 810,00</Text>
            <TextInput style={styles.input} defaultValue="1" keyboardType="numeric" />
            <Button title="Adicionar" onPress={adicionar} />
          </View>
        </View>

      
        <View style={styles.cardProduto}>
          <Image source={require('../../assets/fone.tsai.jpg')} style={styles.foto} />
          <View style={styles.info}>
            <Text style={styles.nome}>Fone Tsai</Text>
            <Text>R$ 200,00 | PIX: R$ 180,00</Text>
            <TextInput style={styles.input} defaultValue="1" keyboardType="numeric" />
            <Button title="Adicionar" onPress={adicionar} />
          </View>
        </View>

     
        <View style={styles.cardProduto}>
          <Image source={require('../../assets/webcam.jpg')} style={styles.foto} />
          <View style={styles.info}>
            <Text style={styles.nome}>Webcam Tsai</Text>
            <Text>R$ 250,00 | PIX: R$ 225,00</Text>
            <TextInput style={styles.input} defaultValue="1" keyboardType="numeric" />
            <Button title="Adicionar" onPress={adicionar} />
          </View>
        </View>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: '#f0f0f0' },
  container: { padding: 15 },
  cardProduto: { backgroundColor: '#fff', flexDirection: 'row', padding: 10, marginBottom: 10, borderRadius: 8, alignItems: 'center' },
  foto: { width: 70, height: 70 },
  info: { flex: 1, marginLeft: 10 },
  nome: { fontWeight: 'bold', fontSize: 16 },
  input: { borderWidth: 1, borderColor: '#ccc', width: 40, marginVertical: 5, textAlign: 'center' },
});