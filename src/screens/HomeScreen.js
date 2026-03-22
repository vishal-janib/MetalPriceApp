import React, { useState, useEffect } from "react";
import { View, FlatList, ActivityIndicator } from "react-native";
import MetalCard from "../components/MetalCard";
import { metals } from "../data/metals";

export default function HomeScreen({ navigation }) {
  const [data, setData] = useState([]);
  const [loadingMap, setLoadingMap] = useState({});

  useEffect(() => {
    metals.forEach((metal) => {
      setLoadingMap((prev) => ({ ...prev, [metal.id]: true }));

      setTimeout(() => {
        setData((prev) => [...prev, metal]);
        setLoadingMap((prev) => ({ ...prev, [metal.id]: false }));
      }, 1000);
    });
  }, []);

  return (
    <View>
      <FlatList
        data={metals}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          if (loadingMap[item.id]) {
            return <ActivityIndicator size="large" />;
          }

          const metalData = data.find((m) => m.id === item.id);

          return (
            <MetalCard
              metal={metalData || item}
              onPress={() =>
                navigation.navigate("Details", { metal: metalData || item })
              }
            />
          );
        }}
      />
    </View>
  );
}
