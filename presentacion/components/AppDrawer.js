// presentacion/components/AppDrawer.js
import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import InicioScreen from '../screens/InicioScreen';
import CacaoScreen from '../screens/CacaoScreen';
import IngresoDatos from '../screens/IngresoDatos';
import ConfiguracionesScreen from '../screens/ConfiguracionesScreen';
import EstadisticaScreen from '../screens/EstadisticaScreen';
import PlantacionScreen from '../screens/PlantacionScreen';

const Drawer = createDrawerNavigator();

const AppDrawer = () => (
  <Drawer.Navigator initialRouteName="Inicio">
    <Drawer.Screen name="Inicio" component={InicioScreen} />
    <Drawer.Screen name="Plantacion" component={PlantacionScreen} />
    <Drawer.Screen name="Estadistica" component={EstadisticaScreen} />
    <Drawer.Screen name="Ingreso de Datos" component={IngresoDatos} />
    <Drawer.Screen name="Configuraciones" component={ConfiguracionesScreen} />
  </Drawer.Navigator>
);

export default AppDrawer;
