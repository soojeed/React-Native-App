import { useState } from "react";

import { Text } from "react-native";
import { TouchableOpacity } from "react-native";
import { View } from "react-native";


export default function App() { 
  
  const [text, setText] = useState("");

  const Button = ({ title, color = "#ccc", action }) => (
    <TouchableOpacity onPress={action} style={{ backgroundColor: color, padding: 10, margin: 5 }}>
      <Text style={{ color: "white", fontSize: 16 }}>{title}</Text>

    </TouchableOpacity>
  );

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>{text || ""}</Text>
      <Button 
        title="Change Text " 
        color="#007BFF" 
        action={() => setText("Text Changed!")} 
      />


     <View style={{flexDirection: 'row', justifyContent: 'space-between', marginTop: 20}}>
    <Button 
        title="C" 
        color="#f51d1d" 
        action={() => setText("")} 
      />
      {/* <Button 
        title="Set to Hello" 
        color="#FFC107" 
        action={() => setText("Hello!")} 
      /> */}

      <Button title="⌫" color="orange" action={() => setText(text.slice(0, -1))}/>

      
     </View>


    </View>
  );
}
 