// Ruta: presentacion/screens/IngresoDatos.js
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const IngresoDatos = () => {
  const [manualData, setManualData] = useState({
    PLANTA: '',
    FRUTO: '',
    INCIDENCIA: '',
    SEVERIDAD: '',
    Rain: '',
    Temperature: '',
    RH: '',
    DewPoint: '',
    WindSpeed: '',
    GustSpeed: '',
    WindDirection: '',
  });

  const handleGuardarDatosManual = () => {
    // Lógica para guardar los datos ingresados manualmente
    console.log('Datos Manuales guardados:', manualData);
    // Puedes agregar la lógica de guardado en una base de datos, API, etc.
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.content}>
          <Text style={styles.title}>Ingreso de Datos Manuales</Text>

          {Object.keys(manualData).map((key) => (
            <TextInput
              key={key}
              style={styles.input}
              placeholder={key}
              value={manualData[key]}
              onChangeText={(text) => setManualData((prevData) => ({ ...prevData, [key]: text }))}
            />
          ))}

          <TouchableOpacity style={styles.button} onPress={handleGuardarDatosManual}>
            <Text style={styles.buttonText}>Guardar Datos Manuales</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  input: {
    height: 40,
    width: '100%',
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 12,
    paddingLeft: 8,
  },
  button: {
    backgroundColor: '#3498db',
    padding: 10,
    borderRadius: 8,
    marginTop: 16,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default IngresoDatos;
