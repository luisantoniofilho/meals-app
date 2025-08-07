import { FlatList, StyleSheet, Text, View } from "react-native";

export default function List({ data, scrollEnabled = true }) {
  return (
    <FlatList
      data={data}
      keyExtractor={(item) => item}
      renderItem={({ item }) => (
        <View style={styles.listItem}>
          <Text style={styles.itemText}>{item}</Text>
        </View>
      )}
      scrollEnabled={scrollEnabled}
      style={{ flexGrow: 0 }}
    />
  );
}

const styles = StyleSheet.create({
  listItem: {
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginVertical: 4,
    marginHorizontal: 12,
    backgroundColor: "#e2b497",
  },
  itemText: {
    color: "#351401",
    textAlign: "center",
  },
});
