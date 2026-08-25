import { View, Text, StyleSheet } from "react-native";

export default function AdminDashboard() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🛠️ Admin Dashboard</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fee2e2" },
  title: { fontSize: 22, fontWeight: "bold", color: "#991b1b" }
});