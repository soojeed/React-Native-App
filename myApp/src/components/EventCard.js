import React from "react";
import { View, Text, TouchableOpacity } from "react-native";

export default function EventCard({ item, navigation }) {
  return (
    <TouchableOpacity
      style={{
        padding: 15,
        marginBottom: 10,
        backgroundColor: "#fff",
        borderRadius: 10,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 3
      }}
      onPress={() => navigation.navigate("EventDetails", { item })}
    >
      <Text style={{ fontSize: 18, fontWeight: "bold" }}>{item.title}</Text>
      <Text style={{ color: "#666" }}>{item.date}</Text>
    </TouchableOpacity>
  );
}