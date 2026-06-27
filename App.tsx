import React, { useEffect, useRef, useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
  Vibration,
} from "react-native";

export default function App() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const [laps, setLaps] = useState<string[]>([]);
  const [history, setHistory] = useState<string[]>([]);

  const [showHistory, setShowHistory] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime((prev) => prev + 10);
      }, 10);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);

  const formatTime = (milliseconds: number) => {
    const minutes = Math.floor(milliseconds / 60000);
    const seconds = Math.floor((milliseconds % 60000) / 1000);
    const ms = Math.floor((milliseconds % 1000) / 10);

    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
      2,
      "0"
    )}:${String(ms).padStart(2, "0")}`;
  };

  const startTimer = () => {
    setIsRunning(true);
  };

  const pauseTimer = () => {
    setIsRunning(false);
  };

  const lapTimer = () => {
    if (isRunning) {
      setLaps((prev) => [...prev, formatTime(time)]);
    }
  };

  const resetTimer = () => {
    if (time > 0) {
      setHistory((prev) => [...prev, formatTime(time)]);
    }

    setIsRunning(false);
    setTime(0);
    setLaps([]);

    Vibration.vibrate(200);
  };

  const clearHistory = () => {
    Alert.alert(
      "Clear History",
      "Delete all saved times?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => setHistory([]),
        },
      ]
    );
  };

  const theme = darkMode
    ? {
        bg: "#121212",
        card: "#1F1F1F",
        text: "#FFFFFF",
        timer: "#00E676",
      }
    : {
        bg: "#F5F5F5",
        card: "#FFFFFF",
        text: "#222222",
        timer: "#006400",
      };

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>

      <View style={styles.themeContainer}>
  <Text
    style={{
      color: theme.text,
      marginRight: 8,
      fontSize: 16,
      fontWeight: "600",
    }}
  >
    {darkMode ? "🌙" : "☀️"}
  </Text>

  <Switch
    value={darkMode}
    onValueChange={() => setDarkMode(!darkMode)}
  />
</View>

      <View
        style={[
          styles.timerCircle,
          { borderColor: theme.timer },
        ]}
      >
        <Text
          style={[
            styles.timer,
            { color: theme.timer },
          ]}
        >
          {formatTime(time)}
        </Text>
      </View>

      <Text
        style={[
          styles.status,
          {
            color: isRunning ? "#00E676" : "#FF5252",
          },
        ]}
      >
        {isRunning
          ? "⏱ Stopwatch Running"
          : "⏸ Stopwatch Paused"}
      </Text>

      <Text
        style={{
          color: theme.text,
          marginBottom: 20,
          fontSize: 18,
        }}
      >
        {Math.floor(time / 60000)} minute(s){" "}
        {Math.floor((time % 60000) / 1000)} second(s)
      </Text>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[
            styles.button,
            { backgroundColor: "#2ECC71" },
          ]}
          onPress={startTimer}
          disabled={isRunning}
        >
          <Text style={styles.buttonText}>Start</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.button,
            { backgroundColor: "#F39C12" },
          ]}
          onPress={pauseTimer}
          disabled={!isRunning}
        >
          <Text style={styles.buttonText}>Pause</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.button,
            { backgroundColor: "#E74C3C" },
          ]}
          onPress={resetTimer}
        >
          <Text style={styles.buttonText}>Reset</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[
            styles.button,
            {
              backgroundColor: isRunning
                ? "#3498DB"
                : "#777777",
            },
          ]}
          onPress={lapTimer}
          disabled={!isRunning}
        >
          <Text style={styles.buttonText}>Lap</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.button,
            { backgroundColor: "#8E44AD" },
          ]}
          onPress={() => setShowHistory(!showHistory)}
        >
          <Text style={styles.buttonText}>
            {showHistory ? "Hide" : "History"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.button,
            { backgroundColor: "#34495E" },
          ]}
          onPress={clearHistory}
        >
          <Text style={styles.buttonText}>Clear</Text>
        </TouchableOpacity>
      </View>

            {/* Statistics */}
      <View
        style={[
          styles.statsBox,
          { backgroundColor: theme.card },
        ]}
      >
        <Text
          style={[
            styles.statsTitle,
            { color: theme.text },
          ]}
        >
          📊 Statistics
        </Text>

        <Text
          style={[
            styles.listItem,
            { color: theme.text },
          ]}
        >
          Current Time: {formatTime(time)}
        </Text>

        <Text
          style={[
            styles.listItem,
            { color: theme.text },
          ]}
        >
          Total Laps: {laps.length}
        </Text>

        <Text
          style={[
            styles.listItem,
            { color: theme.text },
          ]}
        >
          History Records: {history.length}
        </Text>
      </View>

      {/* Lap Times */}
      {laps.length > 0 && (
        <View
          style={[
            styles.listContainer,
            { backgroundColor: theme.card },
          ]}
        >
          <Text
            style={[
              styles.listTitle,
              { color: theme.text },
            ]}
          >
            🏁 Lap Times
          </Text>

          <ScrollView style={{ maxHeight: 140 }}>
            {laps.map((lap, index) => (
              <Text
                key={index}
                style={[
                  styles.listItem,
                  {
                    color:
                      index === laps.length - 1
                        ? "#00E676"
                        : theme.text,
                    fontWeight:
                      index === laps.length - 1
                        ? "bold"
                        : "normal",
                  },
                ]}
              >
                Lap {index + 1}: {lap}
              </Text>
            ))}
          </ScrollView>
        </View>
      )}

      {/* History */}
      {showHistory && (
        <View
          style={[
            styles.listContainer,
            { backgroundColor: theme.card },
          ]}
        >
          <Text
            style={[
              styles.listTitle,
              { color: theme.text },
            ]}
          >
            📜 Stopwatch History
          </Text>

          <ScrollView style={{ maxHeight: 170 }}>
            {history.length === 0 ? (
              <Text
                style={[
                  styles.listItem,
                  { color: theme.text },
                ]}
              >
                No history available.
              </Text>
            ) : (
              history.map((item, index) => (
                <Text
                  key={index}
                  style={[
                    styles.listItem,
                    { color: theme.text },
                  ]}
                >
                  {index + 1}. {item}
                </Text>
              ))
            )}
          </ScrollView>
        </View>
      )}

      <Text
        style={{
          marginTop: 15,
          color: theme.text,
          opacity: 0.7,
          fontSize: 14,
          fontStyle: "italic",
        }}
      >
        Built with React Native & Expo
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },

  title: {
    fontSize: 34,
    fontWeight: "bold",
    marginBottom: 20,
  },

  timerCircle: {
    width: 230,
    height: 230,
    borderRadius: 115,
    borderWidth: 6,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 100,
    marginBottom: 20,
  },

  timer: {
    fontSize: 42,
    fontWeight: "bold",
    letterSpacing: 2,
  },

  status: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
  },

  themeContainer: {
  position: "absolute",
  top: 55,
  right: 20,
  flexDirection: "row",
  alignItems: "center",
  zIndex: 10,
},

  buttonContainer: {
    flexDirection: "row",
    justifyContent: "center",
    flexWrap: "wrap",
    marginVertical: 6,
  },

  button: {
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 12,
    margin: 6,
    minWidth: 95,
    alignItems: "center",
    elevation: 4,
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },

  statsBox: {
    width: "95%",
    borderRadius: 15,
    padding: 15,
    marginTop: 20,
    elevation: 3,
  },

  statsTitle: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },

  listContainer: {
    width: "95%",
    borderRadius: 15,
    padding: 15,
    marginTop: 20,
    elevation: 3,
  },

  listTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },

  listItem: {
    fontSize: 17,
    paddingVertical: 6,
    borderBottomWidth: 0.5,
    borderBottomColor: "#999",
  },
});