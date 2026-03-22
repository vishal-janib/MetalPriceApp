import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function DetailsScreen({ route }) {
  const { metal } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{metal.name} Details</Text>
      <Text>Price: ₹{metal.price}</Text>
      <Text>Previous Open: ₹{metal.price - 100}</Text>
      <Text>Previous Close: ₹{metal.price - 50}</Text>
      <Text>Date: 20 March 2026</Text>
      <Text>Time: {metal.timestamp}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
});
