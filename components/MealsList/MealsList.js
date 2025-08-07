import { FlatList, StyleSheet, View } from "react-native";
import MealItem from "./MealItem";
import { useNavigation } from "@react-navigation/native";

export default function MealsList({ items }) {
  const navigation = useNavigation();

  function renderMealItem(itemData) {
    function pressHandler() {
      navigation.navigate("MealDetail", {
        mealId: itemData.item.id,
      });
    }

    const item = itemData.item;

    const mealItemProps = {
      title: item.title,
      imageUrl: item.imageUrl,
      affordability: item.affordability,
      complexity: item.complexity,
      duration: item.duration,
      onPress: pressHandler,
    };
    return <MealItem {...mealItemProps} />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={renderMealItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});
