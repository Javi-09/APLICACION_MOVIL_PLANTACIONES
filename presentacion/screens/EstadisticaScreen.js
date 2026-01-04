// Ruta: presentacion/screens/EstadisticaScreen.js
import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { BarChart } from 'react-native-chart-kit';

const EstadisticaScreen = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    generateRandomData();
  }, []);

  const generateRandomData = () => {
    const newData = Array.from({ length: 10 }, (_, index) => ({
      humedad: Math.floor(Math.random() * 100) + 1,
      enfermedad: Math.floor(Math.random() * 100) + 1,
    }));
    setData(newData);
  };

  const chartConfig = {
    backgroundGradientFrom: '#ffffff',
    backgroundGradientTo: '#ffffff',
    color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    fillShadowGradient: '#3498db',
    fillShadowGradientOpacity: 0.5,
  };

  const chartData = {
    labels: data.map((_, index) => `${index + 1}`),
    datasets: [
      {
        data: data.map((item) => item.humedad),
        color: (opacity = 1) => `rgba(52, 152, 219, ${opacity})`,
      },
      {
        data: data.map((item) => item.enfermedad),
        color: (opacity = 1) => `rgba(231, 76, 60, ${opacity})`,
      },
    ],
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Estadísticas</Text>
      <BarChart
        style={styles.chart}
        data={chartData}
        width={350}
        height={200}
        yAxisLabel="Valores"
        chartConfig={chartConfig}
        verticalLabelRotation={-10}
        showBarTops
        showValuesOnTopOfBars={false}
        withVerticalLabels
        withHorizontalLabels
        fromZero
        decorator={() => (
          <View style={styles.labelContainer}>
            <Text style={styles.label}>Unidades</Text>
          </View>
        )}
        onDataPointClick={({ index, value, dataset }) => {
          console.log(`Clicked on index ${index} with value ${value} from dataset ${dataset}`);
        }}
      />
      <Button title="Generar Nuevos Datos" onPress={generateRandomData} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    marginBottom: 20,
  },
  chart: {
    borderRadius: 16,
    marginVertical: 8,
  },
  labelContainer: {
    position: 'absolute',
    top: 0,
    right: 0,
  },
  label: {
    color: 'rgba(0, 0, 0, 0.5)',
    fontSize: 10,
  },
});

export default EstadisticaScreen;
