
// components/TaskItem.tsx

import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

/**
 * Props que espera el componente TaskItem.
 * @param taskText: El texto de la tarea a mostrar.
 * @param onDelete: Función que se ejecuta cuando se presiona el botón de eliminación.
 */
interface TaskItemProps {
  taskText: string;
  onDelete: () => void;
}

/**
 * Componente funcional para mostrar una tarea individual.
 * Utiliza un <View> contenedor y muestra el texto de la tarea y un botón para eliminarla.
 */
const TaskItem: React.FC<TaskItemProps> = ({ taskText, onDelete }) => {
  return (
    <View style={styles.taskItem}>
      <Text style={styles.taskText}>{taskText}</Text>
      <Button title="Eliminar" onPress={onDelete} color="#d9534f" />
    </View>
  );
};

const styles = StyleSheet.create({
  taskItem: {
    backgroundColor: '#f9f9f9',      // Fondo claro para la tarea
    padding: 15,                   // Espaciado interno
    marginVertical: 8,             // Separación vertical entre tareas
    marginHorizontal: 16,          // Separación horizontal
    borderRadius: 5,               // Bordes redondeados
    flexDirection: 'row',          // Distribución en fila
    justifyContent: 'space-between',// Espacio entre el texto y el botón
    alignItems: 'center',          // Centrado vertical
  },
  taskText: {
    fontSize: 16,                  // Tamaño adecuado para el texto
    color: '#333',                 // Color llamativo pero legible
  },
});

export default TaskItem;
