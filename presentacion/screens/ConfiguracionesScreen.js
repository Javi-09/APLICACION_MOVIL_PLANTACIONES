// Ruta: presentacion/screens/ConfiguracionesScreen.js
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image, TextInput, Modal, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';

const ConfiguracionesScreen = () => {
  const [selectedImage, setSelectedImage] = useState(require('../../assets/perfil.png'));
  const [name, setName] = useState('Mariana');
  const [email, setEmail] = useState('johndoe@example.com');
  const [birthdate, setBirthdate] = useState('01/01/1990');
  const [country, setCountry] = useState('');
  const [openDatePicker, setOpenDatePicker] = useState(false);

  const handleImageSelection = async () => {
    try {
      let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.All,
        allowsEditing: true,
        aspect: [4, 4],
        quality: 1,
      });

      if (!result.cancelled) {
        setSelectedImage({ uri: result.uri });
      }
    } catch (error) {
      console.error('Error selecting image:', error);
    }
  };

  const saveChanges = () => {
    // Implementa tu lógica para guardar los cambios
    console.log('Cambios guardados!');
  };

  const inputFields = [
    { label: 'Name', value: name, onChangeText: setName },
    { label: 'Email', value: email, onChangeText: setEmail },
    { label: 'Birthdate', value: birthdate, onChangeText: setBirthdate, onPress: () => setOpenDatePicker(true) },
    { label: 'Country', value: country, onChangeText: setCountry },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollViewContainer}>
        <TouchableOpacity onPress={handleImageSelection}>
          <Image source={selectedImage} style={styles.profileImage} />
          <View style={styles.cameraIconContainer}>
            <MaterialIcons name="photo-camera" size={32} color="yellow" />
          </View>
        </TouchableOpacity>

        <View style={styles.inputContainer}>
          {inputFields.map((field) => (
            <InputField key={field.label} {...field} />
          ))}
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={saveChanges}>
          <Text style={styles.saveButtonText}>Guardar Cambios</Text>
        </TouchableOpacity>

        <Modal animationType="slide" transparent={true} visible={openDatePicker}>
          <View style={styles.modalContainer}>
            {/* Componente DatePicker */}
            {/* ... */}
            <TouchableOpacity onPress={() => setOpenDatePicker(false)}>
              <Text style={styles.closeButton}>Cerrar</Text>
            </TouchableOpacity>
          </View>
        </Modal>
      </ScrollView>
    </SafeAreaView>
  );
};

const InputField = ({ label, value, onChangeText, onPress }) => (
  <View style={styles.inputFieldContainer}>
    <Text style={styles.inputLabel}>{label}</Text>
    <View style={styles.textInputContainer}>
      <TextInput style={styles.textInput} value={value} onChangeText={onChangeText} editable={label !== 'Birthdate'} />
      {label === 'Birthdate' && (
        <TouchableOpacity style={styles.datePickerButton} onPress={onPress}>
          <Text style={styles.datePickerButtonText}>Seleccionar Fecha</Text>
        </TouchableOpacity>
      )}
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 22,
    backgroundColor: '#80E47E',
  },
  scrollViewContainer: {
    alignItems: 'center',
    marginVertical: 22,
  },
  profileImage: {
    height: 170,
    width: 170,
    borderRadius: 85,
    borderWidth: 2,
    borderColor: 'blue',
  },
  cameraIconContainer: {
    position: 'absolute',
    bottom: 0,
    right: 10,
    zIndex: 9999,
  },
  inputContainer: {
    width: '100%',
    marginTop: 20,
  },
  inputFieldContainer: {
    marginBottom: 15,
  },
  inputLabel: {
    fontSize: 16,
    marginBottom: 6,
  },
  textInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 44,
    width: '100%',
    borderColor: 'black',
    borderWidth: 1,
    borderRadius: 4,
    marginVertical: 6,
    justifyContent: 'space-between',
    paddingLeft: 8,
  },
  textInput: {
    flex: 1,
  },
  datePickerButton: {
    padding: 8,
  },
  datePickerButtonText: {
    fontSize: 12,
    color: 'blue',
  },
  saveButton: {
    backgroundColor: 'red',
    height: 44,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  saveButtonText: {
    fontSize: 18,
    color: 'white',
  },
  modalContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButton: {
    fontSize: 18,
    color: 'blue',
  },
});

export default ConfiguracionesScreen;
