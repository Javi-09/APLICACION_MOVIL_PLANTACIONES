// Ruta: presentacion/screens/InicioScreen.js
import React, { useLayoutEffect } from 'react';
import { View, Text, Button, Image, StyleSheet } from 'react-native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import CacaoScreen from './CacaoScreen';
import CalculosScreen from './IngresoDatos';
import ConfiguracionesScreen from './ConfiguracionesScreen';
import EstadisticaScreen from './EstadisticaScreen';
import PlantacionScreen from './PlantacionScreen';

const Drawer = createDrawerNavigator();

const InicioContent = ({ user }) => (
  <View style={styles.container}>
    <View style={styles.content}>
      <Text style={styles.welcomeText}>Bienvenido, {user?.username || 'Usuario'}!</Text>
      {/* Agrega más contenido de la pantalla de inicio según sea necesario */}
    </View>
    <Image
      source={require('../../assets/home_cacao.jpg')} // Reemplaza con la ruta correcta de tu imagen
      style={styles.image}
    />
    <Text style={styles.footer}>© Derecho de Fernando y Luis 2023</Text>
  </View>
);

const InicioScreen = ({ route, navigation }) => {
  const user = route.params?.user;

  useLayoutEffect(() => {
    navigation.setOptions({
      title: 'HOME',
      headerLeft: () => (
        <Button onPress={() => navigation.openDrawer()} title="☰" color="#000" />
      ),
    });
  }, [navigation, user?.username]);

  return <InicioContent user={user} />;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    marginBottom: 20,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  image: {
    width: 200, // Ajusta el ancho de acuerdo a tus necesidades
    height: 200, // Ajusta la altura de acuerdo a tus necesidades
    marginBottom: 20,
  },
  footer: {
    fontSize: 12,
    color: 'gray',
    marginTop: 20,
  },
});

export default InicioScreen;
