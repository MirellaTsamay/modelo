import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// importando as telas q foi pedido
import HomeScreen from "./src/screens/HomeScreen";
import ProdutosScreen from "./src/screens/ProdutosScreen";
import ContatoScreen from "./src/screens/ContatoScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: "Home" }}
        />
        <Stack.Screen 
          name="Produtos" 
          component={ProdutosScreen} 
          options={{ title: "Produtos" }}
        />
        <Stack.Screen 
          name="Contato" 
          component={ContatoScreen} 
          options={{ title: "Contato" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
