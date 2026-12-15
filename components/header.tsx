import { useState } from "react";
import { StyleSheet, TextInput, View } from "react-native";

import { usePalette } from "@/hooks/use-palette";
import Clock from "./clock";
import Button from "./ui/button";

interface HeaderProps {
  onAddTask: (text: string) => void;
}

export default function Header({ onAddTask }: HeaderProps) {
  const [text, setText] = useState("");
  const palette = usePalette();
  const canAdd = text.trim().length > 0;

  const submit = () => {
    if (!canAdd) return;
    onAddTask(text);
    setText("");
  };

  return (
    <View style={styles.container}>
      <Clock />
      <View style={[styles.form, { backgroundColor: palette.card }]}>
        <TextInput
          value={text}
          onChangeText={setText}
          onSubmitEditing={submit}
          placeholder="New Task..."
          placeholderTextColor={palette.mutedText}
          returnKeyType="done"
          accessibilityLabel="New task"
          style={[
            styles.input,
            { borderColor: palette.border, color: palette.text },
          ]}
        />
        <Button
          text="Add"
          color={palette.primary}
          disabled={!canAdd}
          onPress={submit}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 8 },
  form: {
    flexDirection: "row",
    gap: 4,
    borderRadius: 5,
    padding: 10,
  },
  input: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
  },
});
