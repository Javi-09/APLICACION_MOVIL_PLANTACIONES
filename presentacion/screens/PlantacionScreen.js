// Ruta: presentacion/screens/PlantacionScreen.js
import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';

const PlantacionScreen = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Primera imagen con título */}
      <View style={styles.imageContainer}>
        <Text style={styles.title}>FRUTO CACAO</Text>
        <Image
          source={require('../../assets/cacao.png')}
          style={styles.image}
          resizeMode="cover"
        />
        {/* Texto debajo de la primera imagen */}
        <Text style={styles.text}>Es el fruto del árbol llamado Theobroma cacao, originario de América Central y América del Sur. Sus semillas son la materia prima para la producción de chocolate. El cacao contiene compuestos como teobromina, que proporciona propiedades estimulantes, y es apreciado tanto por su sabor como por sus beneficios nutricionales. Los países productores principales incluyen Costa de Marfil, Ghana y Ecuador.</Text>
      </View>
      
      {/* Segunda imagen con título */}
      <View style={styles.imageContainer}>
        <Text style={styles.title}>ENFERMEDAD ESCOBA DE BRUJA</Text>
        <Image
          source={require('../../assets/escoba_bruja.jpg')}
          style={styles.image}
          resizeMode="cover"
        />
        {/* Texto debajo de la segunda imagen */}
        <Text style={styles.text}>Es una enfermedad causada por el hongo Moniliophthora perniciosa. Esta enfermedad afecta los brotes y frutos del cacao, llevando a la formación de estructuras anormales que se asemejan a una "escoba de bruja". La enfermedad reduce significativamente el rendimiento del cacao y ha tenido un impacto económico importante en las regiones productoras de cacao.</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  imageContainer: {
    alignItems: 'center', // Alinea el contenido al centro
    marginBottom: 20, // Espaciado inferior entre las secciones
  },
  image: {
    width: 200,
    height: 200,
    marginVertical: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 10,
  },
  text: {
    fontSize: 16,
    marginVertical: 10,
    textAlign: 'justify',
  },
});

export default PlantacionScreen;
