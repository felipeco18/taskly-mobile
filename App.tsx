
import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  StyleSheet, 
  FlatList, 
  Alert, 
  Pressable, 
  Image 
} from 'react-native';
import TaskItem from './components/TaskItem';

/**
 * Definición de la estructura de una tarea.
 */
interface Task {
  id: string;
  text: string;
}

/**
 * Componente principal de la aplicación TodoApp.
 * Maneja el estado de las tareas, permite agregar nuevas tareas y eliminarlas.
 */
export default function App() {
  // Estado para almacenar la lista de tareas
  const [tasks, setTasks] = useState<Task[]>([]);
  // Estado para controlar el texto del input
  const [inputText, setInputText] = useState('');

  /**
   * Función para agregar una nueva tarea.
   * Valida que el input no esté vacío y agrega la tarea a la lista.
   */
  const addTask = () => {
    if (inputText.trim().length === 0) {
      Alert.alert("Error", "Por favor ingresa una tarea");
      return;
    }
    const newTask: Task = {
      id: Math.random().toString(), // Genera un id único para cada tarea
      text: inputText,
    };
    // Actualiza el estado agregando la nueva tarea al inicio de la lista
    setTasks(currentTasks => [newTask, ...currentTasks]);
    // Limpia el input
    setInputText('');
  };

  /**
   * Función para eliminar una tarea por su id.
   * Actualiza el estado filtrando la tarea eliminada.
   */
  const deleteTask = (taskId: string) => {
    setTasks(currentTasks => currentTasks.filter(task => task.id !== taskId));
  };

  return (
    <View style={styles.container}>
      {/* Encabezado con el logo y título */}
      <View style={styles.header}>
         <Image source={require('./assets/logo.png')} style={styles.logo} />
         <Text style={styles.title}>Todo App</Text>
      </View>
      
      {/* Contenedor para el TextInput y el botón con imagen para agregar tareas */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Ingresa una tarea..."
          value={inputText}
          onChangeText={setInputText}
        />
        <Pressable onPress={addTask} style={styles.addButton}>
           <Image source={require('./assets/agregar.png')} style={styles.addIcon} />
        </Pressable>
      </View>
      
      {/* Lista de tareas utilizando FlatList */}
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskItem 
            taskText={item.text} 
            onDelete={() => deleteTask(item.id)} 
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,         // Espacio en la parte superior
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',   // Organiza el logo y título en fila
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  logo: {
    width: 50,              // Ancho del logo
    height: 50,             // Alto del logo
    resizeMode: 'contain',
    marginRight: 10,
  },
  title: {
    fontSize: 24,           // Tamaño del título
    fontWeight: 'bold',     // Negrita
  },
  inputContainer: {
    flexDirection: 'row',   // Organiza el input y el botón en fila
    marginHorizontal: 16,
    marginBottom: 20,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    borderColor: '#cccccc',
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    marginRight: 10,
  },
  addButton: {
    padding: 10,
  },
  addIcon: {
    width: 40,              // Tamaño adecuado para el icono de agregar
    height: 40,
    resizeMode: 'contain',
  },
});
