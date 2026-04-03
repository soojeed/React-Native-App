// src/navigation/BottomTabs.js

import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import EventsScreen from "../screens/EventsScreen";
import AddEventScreen from "../screens/AddEventScreen";
import ProfileScreen from "../screens/ProfileScreen";

const Tab = createBottomTabNavigator();

export default function BottomTabs({ route }) {
  const user = route.params.user;

  return (
    <Tab.Navigator>
      <Tab.Screen name="Events" component={EventsScreen} />

      {user.role === "admin" && (
        <Tab.Screen name="Admin" component={AddEventScreen} />
      )}

      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}