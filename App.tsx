import { useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  FadeInDown,
  FadeInLeft,
  FadeInRight,
  FadeOutLeft,
  FadeOutRight,
} from "react-native-reanimated";

export default function App() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState<string[]>([]);

  const addTodo = () => {
    if (text.trim().length === 0) return;
    setTodos([...todos, text]);
    setText("");
  };

  const deleteTodo = (index: number) => {
    setTodos(todos.filter((todo, i) => i !== index));
  };

  return (
    <View style={styles.container}>
      <Animated.Text entering={FadeInDown.duration(600)} style={styles.title}>
        TodoApp
      </Animated.Text>

      <Animated.View
        entering={FadeInDown.duration(600)}
        style={styles.inputContainer}
      >
        <TextInput
          style={styles.input}
          placeholder="Type something..."
          placeholderTextColor={"#999"}
          value={text}
          onChangeText={setText}
        />

        {text.trim().length > 0 && (
          <Animated.View entering={FadeInRight} exiting={FadeOutLeft}>
            <TouchableOpacity style={styles.addButton} onPress={addTodo}>
              <Text style={styles.addButtonText}>Add</Text>
            </TouchableOpacity>
          </Animated.View>
        )}
      </Animated.View>

      <FlatList
        data={todos}
        keyExtractor={(todo, i) => i.toString()}
        contentContainerStyle={{ marginTop: 20, paddingBottom: 50 }}
        renderItem={({ item, index }) => {
          return (
            <Animated.View
              entering={FadeInLeft}
              exiting={FadeOutRight}
              style={styles.todoItem}
            >
              <Text style={styles.todoText}>{item}</Text>
              <TouchableOpacity>
                <Text
                  style={styles.deleteButton}
                  onPress={() => deleteTodo(index)}
                >
                  ✕
                </Text>
              </TouchableOpacity>
            </Animated.View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 80,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 20,
  },
  inputContainer: {
    backgroundColor: "#f1f1f1",
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  input: {
    color: "#222",
    flex: 1,
    fontSize: 16,
    paddingVertical: 8,
  },
  addButton: {
    backgroundColor: "#007AFF",
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 10,
  },
  addButtonText: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#fff",
  },
  todoItem: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#eaeaea",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    paddingVertical: 16,
    paddingHorizontal: 18,
    borderRadius: 12,
    marginBottom: 12,
  },
  todoText: {
    fontSize: 16,
    color: "#222",
  },
  deleteButton: {
    fontSize: 20,
    color: "red",
  },
});
