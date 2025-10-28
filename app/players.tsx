import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Players() {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>⚽ Player Management</Text>
            <Text style={styles.sub}>Manage and edit your team here.</Text>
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
