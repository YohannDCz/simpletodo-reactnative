import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Header from "@/components/header";
import TaskItem from "@/components/task";
import { usePalette } from "@/hooks/use-palette";
import { useTasks } from "@/hooks/use-tasks";

export default function HomeScreen() {
  const { tasks, addTask, toggleTask, deleteTask } = useTasks();
  const palette = usePalette();

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: palette.background }]}>
      <FlatList
        data={tasks}
        keyExtractor={(task) => task.id}
        renderItem={({ item }) => (
          <TaskItem task={item} onToggle={toggleTask} onDelete={deleteTask} />
        )}
        ListHeaderComponent={<Header onAddTask={addTask} />}
        ListEmptyComponent={
          <Text style={[styles.empty, { color: palette.mutedText }]}>
            No tasks yet. Add one above.
          </Text>
        }
        ItemSeparatorComponent={Separator}
        ListHeaderComponentStyle={styles.header}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
      />
    </SafeAreaView>
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  list: {
    width: "100%",
    maxWidth: 420,
    alignSelf: "center",
    padding: 16,
  },
  header: { marginBottom: 8 },
  separator: { height: 8 },
  empty: { textAlign: "center", marginTop: 16 },
});
