import { memo } from "react";
import { StyleSheet, Text, View } from "react-native";

import { usePalette } from "@/hooks/use-palette";
import { formatDateTime, formatTime, Task } from "@/lib/tasks";
import Button from "./ui/button";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  const palette = usePalette();
  const isDone = task.doneAt !== null;

  return (
    <View style={[styles.container, { backgroundColor: palette.card }]}>
      <View style={styles.content}>
        <View style={styles.meta}>
          <Text style={{ color: palette.mutedText }}>
            {formatTime(task.createdAt)}
          </Text>
          <Text style={[styles.number, { color: palette.primary }]}>
            Task no {task.number}
          </Text>
        </View>
        <Text
          style={[
            styles.text,
            { color: palette.accent },
            isDone && styles.textDone,
          ]}
        >
          {task.text}
        </Text>
        {isDone && (
          <Text style={{ color: palette.success }}>
            Done at {formatDateTime(task.doneAt!)}
          </Text>
        )}
      </View>
      <View style={styles.actions}>
        <Button
          text={isDone ? "Undone" : "Done"}
          color={palette.primary}
          accessibilityLabel={`Mark task ${task.number} as ${isDone ? "not done" : "done"}`}
          onPress={() => onToggle(task.id)}
        />
        <Button
          text="Delete"
          color={palette.danger}
          accessibilityLabel={`Delete task ${task.number}`}
          onPress={() => onDelete(task.id)}
        />
      </View>
    </View>
  );
}

export default memo(TaskItem);

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
    padding: 10,
    borderRadius: 10,
    minHeight: 100,
  },
  content: { flex: 1, gap: 4 },
  meta: { flexDirection: "row", gap: 4 },
  number: { textDecorationLine: "underline" },
  text: { fontSize: 16, fontWeight: "bold" },
  textDone: { textDecorationLine: "line-through", opacity: 0.6 },
  actions: { gap: 4 },
});
