import * as Haptics from "expo-haptics";
import React from "react";
import {
	StyleSheet,
	Text,
	TextStyle,
	TouchableOpacity,
	ViewStyle,
} from "react-native";

interface CalcButtonProps {
	label: string;
	onPress: (label: string) => void;
	type?: "number" | "operator" | "action";
	doubleWidth?: boolean;
}

export const CalcButton: React.FC<CalcButtonProps> = ({
	label,
	onPress,
	type = "number",
	doubleWidth = false,
}) => {
	const handlePress = () => {
		// Light haptic feedback for a premium feel
		Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
		onPress(label);
	};

	const buttonStyle: ViewStyle[] = [styles.button];
	const textStyle: TextStyle[] = [styles.text];

	if (type === "operator") {
		buttonStyle.push(styles.operatorButton);
		textStyle.push(styles.operatorText);
	} else if (type === "action") {
		buttonStyle.push(styles.actionButton);
		textStyle.push(styles.actionText);
	}

	if (doubleWidth) {
		buttonStyle.push(styles.doubleButton);
	}

	return (
		<TouchableOpacity
			style={buttonStyle}
			onPress={handlePress}
			activeOpacity={0.7}
		>
			<Text style={textStyle}>{label}</Text>
		</TouchableOpacity>
	);
};

const styles = StyleSheet.create({
	button: {
		backgroundColor: "#333",
		borderRadius: 40,
		width: 80,
		height: 80,
		justifyContent: "center",
		alignItems: "center",
		margin: 6,
	},
	doubleButton: {
		width: 172,
		alignItems: "flex-start",
		paddingLeft: 30,
	},
	operatorButton: {
		backgroundColor: "#FF9500",
	},
	actionButton: {
		backgroundColor: "#A5A5A5",
	},
	text: {
		color: "#FFF",
		fontSize: 32,
		fontWeight: "500",
	},
	operatorText: {
		color: "#FFF",
	},
	actionText: {
		color: "#000",
	},
});
