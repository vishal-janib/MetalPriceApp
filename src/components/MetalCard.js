import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function MetalCard({ metal, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.card}>
      <Text style={styles.name}>{metal.name}</Text>
      <Text>Price: ₹{metal.price}</Text>
      <Text>Updated: {metal.timestamp}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 15,
    marginHorizontal: 15,
    marginVertical: 8,
    alignSelf: "flex-start",
    backgroundColor: "#ffffff",
    borderRadius: 12,
    elevation: 3,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },
});
