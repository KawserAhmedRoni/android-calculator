import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

interface CalcDisplayProps {
	value: string;
	history?: string;
}

export const CalcDisplay: React.FC<CalcDisplayProps> = ({ value, history }) => {
	return (
		<View style={styles.container}>
			{history ? (
				<Text style={styles.historyText} numberOfLines={1}>
					{history}
				</Text>
			) : null}
			<ScrollView
				horizontal
				contentContainerStyle={styles.scrollContent}
				showsHorizontalScrollIndicator={false}
			>
				<Text style={styles.valueText} numberOfLines={1}>
					{value}
				</Text>
			</ScrollView>
		</View>
	);
};

const styles = StyleSheet.create({
	container: {
		width: "100%",
		paddingHorizontal: 20,
		paddingVertical: 30,
		justifyContent: "flex-end",
		alignItems: "flex-end",
		minHeight: 180,
	},
	historyText: {
		color: "#888",
		fontSize: 24,
		marginBottom: 10,
	},
	scrollContent: {
		flexGrow: 1,
		justifyContent: "flex-end",
		alignItems: "center",
	},
	valueText: {
		color: "#FFF",
		fontSize: 80,
		fontWeight: "300",
		textAlign: "right",
	},
});
