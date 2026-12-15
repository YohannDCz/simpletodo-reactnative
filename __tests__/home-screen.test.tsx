import { act, fireEvent, render, screen } from "@testing-library/react-native";

import HomeScreen from "@/app/index";

jest.mock("react-native-safe-area-context", () => {
  const { View } = jest.requireActual("react-native");
  return { SafeAreaView: View };
});

const addTask = (text: string) => {
  fireEvent.changeText(screen.getByLabelText("New task"), text);
  fireEvent.press(screen.getByRole("button", { name: "Add" }));
};

describe("HomeScreen", () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it("shows an empty state", () => {
    render(<HomeScreen />);
    expect(screen.getByText("No tasks yet. Add one above.")).toBeOnTheScreen();
  });

  it("adds a task and clears the input", () => {
    render(<HomeScreen />);
    addTask("Buy milk");
    expect(screen.getByText("Buy milk")).toBeOnTheScreen();
    expect(screen.getByText("Task no 1")).toBeOnTheScreen();
    expect(screen.getByLabelText("New task").props.value).toBe("");
  });

  it("adds a task when the keyboard submits", () => {
    render(<HomeScreen />);
    const input = screen.getByLabelText("New task");
    fireEvent.changeText(input, "Walk dog");
    fireEvent(input, "submitEditing");
    expect(screen.getByText("Walk dog")).toBeOnTheScreen();
  });

  it("disables Add for blank input", () => {
    render(<HomeScreen />);
    fireEvent.changeText(screen.getByLabelText("New task"), "   ");
    expect(screen.getByRole("button", { name: "Add" })).toBeDisabled();
  });

  it("marks a task done and undone", () => {
    render(<HomeScreen />);
    addTask("Buy milk");
    fireEvent.press(screen.getByLabelText("Mark task 1 as done"));
    expect(screen.getByText(/^Done at/)).toBeOnTheScreen();
    fireEvent.press(screen.getByLabelText("Mark task 1 as not done"));
    expect(screen.queryByText(/^Done at/)).toBeNull();
  });

  it("deletes a task", () => {
    render(<HomeScreen />);
    addTask("Buy milk");
    addTask("Walk dog");
    fireEvent.press(screen.getByLabelText("Delete task 1"));
    expect(screen.queryByText("Buy milk")).toBeNull();
    expect(screen.getByText("Walk dog")).toBeOnTheScreen();
  });

  it("keeps the clock ticking and stops it on unmount", () => {
    const { unmount } = render(<HomeScreen />);
    act(() => jest.advanceTimersByTime(3000));
    unmount();
    expect(jest.getTimerCount()).toBe(0);
  });
});
