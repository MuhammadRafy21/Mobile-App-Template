import { View, Text, StyleSheet } from "react-native";

export default function UserDashboard() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>👤 User Dashboard</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#dbeafe" },
  title: { fontSize: 22, fontWeight: "bold", color: "#1e40af" }
});