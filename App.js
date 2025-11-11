import React, { useState } from 'react';
import { Image, StyleSheet, Text, View, TouchableOpacity, TextInput, FlatList } from 'react-native';


export default function App(props) {
  const { greeting = 'Welcome', name = 'TENSAOUI' } = props;
  const [currentGreeting, setCurrentGreeting] = useState(greeting);
  const [inputText, setInputText] = useState('');
  const [items, setItems] = useState([]);

  const toggleGreeting = () => {
    setCurrentGreeting(currentGreeting === 'Welcome' ? 'Hello' : 'Welcome');
  };

  const addItem = () => {
    if (inputText.trim()) {
      setItems([...items, inputText.trim()]);
      setInputText('');
    }
  };
  return (
    <View style={styles.container}>
     
      <View style={styles.header}>
        <Image
          source={require('./assets/emsi.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.schoolName}>EMSI ORANGERS</Text>
      </View>
      
      <Text style={styles.greeting}>{currentGreeting}, {name}!</Text>

     
      <TouchableOpacity style={styles.button} onPress={toggleGreeting}>
        <Text style={styles.buttonText}>Change Greeting</Text>
      </TouchableOpacity>

     
      <View style={styles.info}>
        <Text style={styles.label}>
          Nom : <Text style={styles.value}>TENSAOUI</Text>
        </Text>
        <Text style={styles.label}>
          Prénom : <Text style={styles.value}>{name}</Text>
        </Text>
        <Text style={styles.label}>
          Année universitaire : <Text style={styles.value}>2025 / 2026</Text>
        </Text>
      </View>

      {/* Input and Button */}
      <TextInput
        style={styles.input}
        placeholder="Enter item"
        value={inputText}
        onChangeText={setInputText}
      />
      <TouchableOpacity style={styles.button} onPress={addItem}>
        <Text style={styles.buttonText}>Add Item</Text>
      </TouchableOpacity>

      {/* FlatList */}
      <FlatList
        data={items}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <Text style={styles.listItem}>{item}</Text>}
        style={styles.list}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f6f7fb',
  },
  header: {
    flexDirection: 'row',       // logo + texte alignés horizontalement
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: 30,           // espace entre header et infos
  },
  logo: {
    width: 200,
    height: 200,
  },
  schoolName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1f2937',
    marginLeft: 20,             // espace entre logo et texte
  },
  info: {
    paddingHorizontal: 20,
  },
  label: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 5,
  },
  value: {
    fontWeight: 'normal',
    color: '#4b5563',
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#1f2937',
    padding: 10,
    borderRadius: 5,
    marginBottom: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#1f2937',
    padding: 10,
    width: 200,
    marginBottom: 10,
    borderRadius: 5,
    backgroundColor: '#fff',
  },
  list: {
    width: 200,
    marginTop: 20,
  },
  listItem: {
    fontSize: 16,
    padding: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
});
