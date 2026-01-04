// presentacion/screens/LoginScreen.js
//Pantalla de inicio de sesión, utilizada para la autenticación para verificar las credenciales proporcionadas por el usuario.
//Si las credenciales son correctas, la pantalla utiliza la navegación de React Navigation para pasar a la pantalla de inicio (InicioScreen). Si las credenciales son incorrectas, muestra un mensaje de error.
import React, { useState, useLayoutEffect } from 'react';
import { View, TextInput, Button, Alert, Image, StyleSheet, BackHandler } from 'react-native';
import AuthenticationUseCase from '../../core/useCases/AuthenticationUseCase';

const LoginScreen = ({ navigation }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    const authenticationUseCase = new AuthenticationUseCase();
    const user = await authenticationUseCase.authenticateUser(username, password);

    if (user) {
      navigation.navigate('InicioScreen', { user });
    } else {
      Alert.alert('Error', 'Credenciales incorrectas');
    }
  };

  const handleExitApp = () => {
    Alert.alert(
      'Salir de la aplicación',
      '¿Estás seguro de que quieres salir?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Salir', onPress: () => BackHandler.exitApp() },
      ],
      { cancelable: false }
    );
    return true; // Indica que se manejará el evento
  };

  // Configuración de opciones de navegación usando useLayoutEffect y navigation.setOptions
  useLayoutEffect(() => {
    navigation.setOptions({
      title: 'LOGIN DE APLICACION',
    });

    // Agregar el manejador para el botón físico de "Atrás" en Android
    const backHandler = BackHandler.addEventListener('hardwareBackPress', handleExitApp);

    // Limpiar el manejador al desmontar el componente
    return () => backHandler.remove();
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/usuario.png')} // Ajusta la ruta según tu estructura de archivos
        style={styles.image}
        resizeMode="contain"
      />
      <TextInput
        style={styles.input}
        placeholder="Usuario"
        value={username}
        onChangeText={(text) => setUsername(text)}
      />
      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        secureTextEntry
        value={password}
        onChangeText={(text) => setPassword(text)}
      />
      <Button title="Ingresar" onPress={handleLogin} style={styles.button} />
      <View style={styles.buttonSeparator} />
      <Button title="Salir" onPress={handleExitApp} color="#FF0000" style={styles.button} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  image: {
    width: '80%', // Ajusta el ancho de la imagen según tus preferencias
    height: 150, // Ajusta la altura de la imagen según tus preferencias
    marginTop: -80,
    marginBottom: 40, // Ajusta el margen inferior de la imagen
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
    width: '100%',
  },
  button: {
    marginVertical: 800, // Ajusta el espacio vertical entre los botones
  },
  buttonSeparator: {
    height: 80, // Ajusta el espacio vertical entre los botones
  },
});

export default LoginScreen;
