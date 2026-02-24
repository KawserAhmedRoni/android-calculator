import { historyStore } from "@/components/calculator/history-store";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Fonts } from "@/constants/theme";
import React, { useEffect, useState } from "react";
import { FlatList, StyleSheet, TouchableOpacity, View } from "react-native";

export default function HistoryScreen() {
	const [history, setHistory] = useState(historyStore.getHistory());

	useEffect(() => {
		const unsubscribe = historyStore.subscribe((newHistory) => {
			setHistory(newHistory);
		});
		return unsubscribe;
	}, []);

	const renderItem = ({ item }: { item: any }) => (
		<View style={styles.historyItem}>
			<ThemedText style={styles.expressionText}>
				{item.expression}
			</ThemedText>
			<ThemedText style={styles.resultText}>= {item.result}</ThemedText>
		</View>
	);

	return (
		<ParallaxScrollView
			headerBackgroundColor={{ light: "#D0D0D0", dark: "#1D3D47" }}
			headerImage={
				<IconSymbol
					size={310}
					color="#808080"
					name="clock.fill"
					style={styles.headerImage}
				/>
			}
		>
			<ThemedText style={styles.copyrightText}>
				© 2026 Calculator kawser ahmed Roni.
			</ThemedText>
			<ThemedView style={styles.titleContainer}>
				<ThemedText type="title" style={{ fontFamily: Fonts.rounded }}>
					History
				</ThemedText>
				<TouchableOpacity
					onPress={() => historyStore.clearHistory()}
					style={styles.clearButton}
				>
					<IconSymbol name="trash.fill" size={24} color="#FF3B30" />
				</TouchableOpacity>
			</ThemedView>

			{history.length === 0 ? (
				<ThemedText style={styles.emptyText}>
					No calculations yet.
				</ThemedText>
			) : (
				<FlatList
					data={history}
					renderItem={renderItem}
					keyExtractor={(item) => item.id}
					scrollEnabled={false} // ParallaxScrollView handles scrolling
					contentContainerStyle={styles.listContent}
				/>
			)}
		</ParallaxScrollView>
	);
}

const styles = StyleSheet.create({
	headerImage: {
		color: "#808080",
		bottom: -90,
		left: -35,
		position: "absolute",
	},
	titleContainer: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		paddingHorizontal: 4,
		marginBottom: 20,
	},
	clearButton: {
		padding: 8,
	},
	listContent: {
		paddingBottom: 20,
	},
	historyItem: {
		paddingVertical: 16,
		borderBottomWidth: StyleSheet.hairlineWidth,
		borderBottomColor: "#333",
		alignItems: "flex-end",
	},
	expressionText: {
		fontSize: 18,
		color: "#888",
		marginBottom: 4,
	},
	resultText: {
		fontSize: 28,
		fontWeight: "600",
		color: "#FFF",
	},
	copyrightText: {
		fontSize: 12,
		color: "#555",
		textAlign: "center",
		marginVertical: 10,
	},
	emptyText: {
		textAlign: "center",
		marginTop: 40,
		color: "#888",
		fontSize: 18,
	},
});
