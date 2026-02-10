import { useState } from "react";
import { Text, View, TextInput, Button, FlatList} from "react-native";

export default function App() {
  const [text, setText] = useState("");
  const [items, setItems] = useState([]);

  const addItem = () => {
    if (text.trim()) {
      setItems([...items, text]);
      setText("");
    }
  };

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: "center", alignItems: "center", paddingTop: 100 }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>My Item List</Text>
      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="Enter item"
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />
      <Button title="Add Item" onPress={addItem} />
      <FlatList
        data={items}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={{ padding: 10, borderBottomWidth: 1 }}>
            <Text>{index+1}{item}</Text>
          </View>
        )}
      />
    </View>
  );
}