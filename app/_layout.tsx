import React from "react";
import { Stack, Link, usePathname } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function RootLayout() {
  const pathname = usePathname();
  const isActive = (route: string) => pathname === route;

  return (
      <GestureHandlerRootView style={{ flex: 1 }}>
        <SafeAreaView style={{ flex: 1, backgroundColor: "#111" }}>
          {/* Top Bar */}
          <View style={styles.topBar}>
            <Text style={styles.title}>Team Control</Text>
          </View>

          {/* Route Stack */}
          <Stack screenOptions={{ headerShown: false }} />

          {/* Bottom Navigation */}
          <View style={styles.bottomNav}>
            {[
              { route: "/", label: "Home", icon: "home" },
              { route: "/players", label: "Players", icon: "people" },
              { route: "/settings", label: "Settings", icon: "settings" },
            ].map(({ route, label, icon }) => (
                <Link href={route} key={route} asChild>
                  <TouchableOpacity style={styles.navItem}>
                    <Ionicons
                        name={
                          isActive(route)
                              ? (icon as keyof typeof Ionicons.glyphMap)
                              : (`${icon}-outline` as keyof typeof Ionicons.glyphMap)
                        }
                        size={22}
                        color={isActive(route) ? "#FFD700" : "#aaa"}
                    />
                    <Text
                        style={[
                          styles.navText,
                          { color: isActive(route) ? "#FFD700" : "#aaa" },
                        ]}
                    >
                      {label}
                    </Text>
                  </TouchableOpacity>
                </Link>
            ))}
          </View>
        </SafeAreaView>
      </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  topBar: {
    backgroundColor: "#1a1a1a",
    paddingVertical: 12,
    alignItems: "center",
  },
  title: { color: "white", fontSize: 18, fontWeight: "bold" },
  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#1a1a1a",
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: "#333",
  },
  navItem: { alignItems: "center", flex: 1 },
  navText: { fontSize: 12, marginTop: 2 },
});
