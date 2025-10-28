import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Settings() {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>⚙️ Settings</Text>
            <Text style={styles.sub}>Adjust preferences, controls, and theme.</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#111",
        alignItems: "center",
        justifyContent: "center",
    },
    text: { color: "white", fontSize: 20, fontWeight: "bold" },
    sub: { color: "#aaa", marginTop: 8 },
});
