import "react-native-reanimated";
import React, { useState } from "react";
import {
    View,
    Image,
    TouchableOpacity,
    StyleSheet,
    Dimensions,
    GestureResponderEvent,
} from "react-native";
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSpring,
} from "react-native-reanimated";
import { LongPressGestureHandler, State } from "react-native-gesture-handler";
import { Ionicons } from "@expo/vector-icons";

const { height, width } = Dimensions.get("window");
const AVATAR_SIZE = 60;

interface Avatar {
    id: number;
    top: number;
}

export default function HomeScreen() {
    const [activeAvatar, setActiveAvatar] = useState<number | null>(null);
    const menuX = useSharedValue(0);
    const menuY = useSharedValue(0);
    const menuScale = useSharedValue(0);

    const animatedMenuStyle = useAnimatedStyle(() => ({
        transform: [
            { translateX: menuX.value - 60 },
            { translateY: menuY.value - 60 },
            { scale: withSpring(menuScale.value, { damping: 10 }) },
        ],
    }));

    const menuOptions = [
        { icon: "flash-outline", color: "#FFD700" },
        { icon: "shield-outline", color: "#00E0FF" },
        { icon: "heart-outline", color: "#FF4081" },
        { icon: "skull-outline", color: "#FF3D00" },
    ] as const;

    const handleLongPress = (event: GestureResponderEvent, id: number) => {
        const { x, y } = event.nativeEvent;
        setActiveAvatar(id);
        menuX.value = x;
        menuY.value = y;
        menuScale.value = 1;
    };

    const closeMenu = () => {
        menuScale.value = 0;
        setActiveAvatar(null);
    };

    const avatarPositions: Avatar[] = Array.from({ length: 7 }, (_, i) => ({
        id: i,
        top: (height / 8) * (i + 0.5),
    }));

    return (
        <View style={styles.container}>
            <Image
                source={{
                    uri: "https://images.unsplash.com/photo-1503264116251-35a269479413",
                }}
                style={styles.background}
                resizeMode="cover"
            />

            {avatarPositions.map((pos) => (
                <LongPressGestureHandler
                    key={pos.id}
                    minDurationMs={400}
                    onHandlerStateChange={(e) => {
                        if (e.nativeEvent.state === State.ACTIVE) {
                            handleLongPress(e, pos.id);
                        }
                    }}
                >
                    <Animated.View
                        style={[
                            styles.avatarContainer,
                            { top: pos.top, left: width / 2 - AVATAR_SIZE / 2 },
                            activeAvatar === pos.id && styles.avatarSelected,
                        ]}
                    >
                        <TouchableOpacity onPress={() => setActiveAvatar(pos.id)}>
                            <Image
                                source={{
                                    uri: `https://randomuser.me/api/portraits/men/${
                                        pos.id + 10
                                    }.jpg`,
                                }}
                                style={styles.avatar}
                            />
                        </TouchableOpacity>
                    </Animated.View>
                </LongPressGestureHandler>
            ))}

            {activeAvatar !== null && (
                <Animated.View style={[styles.menuContainer, animatedMenuStyle]}>
                    {menuOptions.map((opt, i) => {
                        const angle = (i / menuOptions.length) * (2 * Math.PI);
                        const radius = 70;
                        const optionX = radius * Math.cos(angle);
                        const optionY = radius * Math.sin(angle);

                        return (
                            <Animated.View
                                key={i}
                                style={[
                                    styles.menuOption,
                                    {
                                        transform: [
                                            { translateX: optionX },
                                            { translateY: optionY },
                                        ],
                                        backgroundColor: opt.color + "33",
                                    },
                                ]}
                            >
                                <Ionicons name={opt.icon} size={24} color={opt.color} />
                            </Animated.View>
                        );
                    })}
                </Animated.View>
            )}

            {activeAvatar !== null && (
                <TouchableOpacity
                    style={StyleSheet.absoluteFill}
                    activeOpacity={1}
                    onPress={closeMenu}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#000" },
    background: {
        ...StyleSheet.absoluteFillObject,
        width: "100%",
        height: "100%",
    },
    avatarContainer: {
        position: "absolute",
        width: AVATAR_SIZE,
        height: AVATAR_SIZE,
        borderRadius: AVATAR_SIZE / 2,
        overflow: "hidden",
        borderWidth: 2,
        borderColor: "transparent",
    },
    avatarSelected: {
        borderColor: "#FFD700",
        shadowColor: "#FFD700",
        shadowRadius: 10,
        shadowOpacity: 0.9,
    },
    avatar: { width: "100%", height: "100%", borderRadius: AVATAR_SIZE / 2 },
    menuContainer: {
        position: "absolute",
        width: 120,
        height: 120,
        alignItems: "center",
        justifyContent: "center",
    },
    menuOption: {
        position: "absolute",
        width: 46,
        height: 46,
        borderRadius: 23,
        alignItems: "center",
        justifyContent: "center",
    },
});
