import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Button, FlatList, TextInput } from 'react-native';

export default function App() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const handleAddTask = () => {
    if (task.trim() === '') return;
    
    if (editingIndex !== null) {
      const updatedTasks = [...tasks];
      updatedTasks[editingIndex] = task;
      setTasks(updatedTasks);
      setEditingIndex(null);
    } else {
      setTasks([...tasks, task]);
    }

    setTask('');
  };

  const handleEditTask = (index) => {
    setTask(tasks[index]);
    setEditingIndex(index);
  };

  const handleDeleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
    if (editingIndex === index) {
      setTask('');
      setEditingIndex(null);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📝 Lista de Tarefas</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite uma tarefa"
        value={task}
        onChangeText={setTask}
        placeholderTextColor={task.length === 0 ? 'rgba(0,0,0,0.4)' : 'rgba(0,0,0,1)'}
      />

      <Button
        title={editingIndex !== null ? 'Salvar Edição' : 'Adicionar Tarefa'}
        onPress={handleAddTask}
        color='#0f721fff'
      />

      <FlatList
        data={tasks}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.taskItem}>
            <Text style={styles.taskText}>{item}</Text>
            <View style={styles.buttons}>
              <TouchableOpacity onPress={() => handleEditTask(index)}>
                <Text style={styles.edit}>✏</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => handleDeleteTask(index)}>
                <Text style={styles.delete}>🗑</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eae2ceff',
    padding: 20,
    marginTop: 50,
  },
  title: {
    fontSize: 24,
    marginBottom: 10,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  input: {
    borderWidth: 2,
    borderColor: '#000',
    padding: 10,
    marginBottom: 10,
    borderRadius: 6,
  },
  taskItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems:'center',
    paddign: 10,
    borderBottomWidth: 1,
    borderColor: 'rgba(0,0,0,0.6)',
  },
  taskText: {
    fontSize: 16,
    fontFamily: 'Georgia',
    fontStyle: 'italic',
  },
  buttons: {
    flexDirection: 'row',
    gap: 10,
  },
  edit: {
    fontSize: 24,
    marginRight: 10,
    color: 'gray',
  },
  delete: {
    fontSize: 24,
    color: 'red',
  },
});
