import { StyleSheet, Text, View } from "react-native";
import { Category } from "@/data/spots";

interface Props {
  category: Category;
}

const CATEGORY_COLOR: Record<Category, string> = {
  sight: "#fde2c8",
  food: "#fff1b8",
  park: "#d3efd0",
  museum: "#e1d7f5",
  campus: "#cfe4fb",
  bar: "#f8d0d8",
};

export function CategoryBadge({ category }: Props) {
  return (
    <View style={[styles.badge, { backgroundColor: CATEGORY_COLOR[category] }]}>
      <Text style={styles.label}>{category}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: "flex-start",
    marginTop: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  label: {
    fontSize: 12,
    fontWeight: "600",
    color: "#333",
  },
});
