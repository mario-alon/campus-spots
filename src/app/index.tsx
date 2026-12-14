import { ScrollView, StyleSheet, Text } from "react-native";
import { SpotCard } from "@/components/spot-card";
import { CATEGORY_EMOJI, Category, SPOTS } from "@/data/spots";

const PLURAL: Record<Category, string> = {
  sight: "sights",
  food: "food",
  park: "parks",
  museum: "museums",
  campus: "campuses",
  bar: "bars",
};

const categories = Object.keys(CATEGORY_EMOJI) as Category[];

const summary = categories
  .map((category) => ({
    category,
    count: SPOTS.filter((spot) => spot.category === category).length,
  }))
  .filter((item) => item.count > 0)
  .map((item) => `${item.count} ${item.count === 1 ? item.category : PLURAL[item.category]}`)
  .join(" · ");

export default function Index() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.subtitle}>{SPOTS.length} places worth visiting</Text>
      <Text style={styles.summary}>{summary}</Text>
      {SPOTS.map((spot) => (
        <SpotCard key={spot.id} spot={spot} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f6f6f4",
  },
  content: {
    padding: 16,
  },
  subtitle: {
    marginBottom: 4,
    color: "#666",
  },
  summary: {
    marginBottom: 16,
    color: "#666",
  },
});