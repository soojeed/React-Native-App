import { View, Text, Switch, Button } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [isOn, setIsOn] = useState(false);

  return (
    <View style={{ padding: 20 }}>
      
      <Text style={{ fontSize: 18, marginBottom: 10 }}>
        Switch waa: {isOn ? 'ON' : 'OFF'}
      </Text>

      <Switch
        value={isOn}
        onValueChange={(value) => setIsOn(value)}
      />

      <View style={{ marginTop: 20 }}>
        <Button
          title="Riix Button"
          onPress={() => alert(isOn ? 'Switch On' : 'Switch OFF')}
        />
      </View>

    </View>
  );
}