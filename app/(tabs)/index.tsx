import { CalcButton } from "@/components/calculator/calc-button";
import { CalcDisplay } from "@/components/calculator/calc-display";
import { historyStore } from "@/components/calculator/history-store";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import React, { useState } from "react";
import { SafeAreaView, StatusBar, StyleSheet, View } from "react-native";

export default function CalculatorScreen() {
	const [displayValue, setDisplayValue] = useState("0");
	const [operator, setOperator] = useState<string | null>(null);
	const [firstValue, setFirstValue] = useState<string | null>(null);
	const [waitingForOperand, setWaitingForOperand] = useState(false);
	const [history, setHistory] = useState("");

	const handleTap = (label: string) => {
		if (/[0-9]/.test(label)) {
			if (waitingForOperand) {
				setDisplayValue(label);
				setWaitingForOperand(false);
			} else {
				setDisplayValue(
					displayValue === "0" ? label : displayValue + label,
				);
			}
		} else if (label === ".") {
			if (waitingForOperand) {
				setDisplayValue("0.");
				setWaitingForOperand(false);
			} else if (!displayValue.includes(".")) {
				setDisplayValue(displayValue + ".");
			}
		} else if (label === "AC") {
			setDisplayValue("0");
			setOperator(null);
			setFirstValue(null);
			setWaitingForOperand(false);
			setHistory("");
		} else if (label === "±") {
			setDisplayValue((parseFloat(displayValue) * -1).toString());
		} else if (label === "%") {
			const value = parseFloat(displayValue);
			setDisplayValue((value / 100).toString());
		} else if (label === "=") {
			if (operator && firstValue !== null) {
				const result = performCalculation();
				setHistory(`${firstValue} ${operator} ${displayValue} =`);
				setDisplayValue(result.toString());
				historyStore.addEntry(
					`${firstValue} ${operator} ${displayValue}`,
					result.toString(),
				);
				setFirstValue(null);
				setOperator(null);
				setWaitingForOperand(true);
			}
		} else {
			// It's an operator (+, -, ×, ÷)
			if (operator && !waitingForOperand) {
				const result = performCalculation();
				setDisplayValue(result.toString());
				setFirstValue(result.toString());
			} else {
				setFirstValue(displayValue);
			}
			setOperator(label);
			setWaitingForOperand(true);
			setHistory(`${displayValue} ${label}`);
		}
	};

	const performCalculation = () => {
		const prev = parseFloat(firstValue || "0");
		const current = parseFloat(displayValue);
		switch (operator) {
			case "+":
				return prev + current;
			case "-":
				return prev - current;
			case "×":
				return prev * current;
			case "÷":
				return prev / current;
			default:
				return current;
		}
	};

	return (
		<ThemedView style={styles.container}>
			<StatusBar barStyle="light-content" />
			<SafeAreaView style={styles.safeArea}>
				<ThemedText style={styles.copyrightText}>
					© 2026 Calculator kawser ahmed Roni.
				</ThemedText>
				<CalcDisplay value={displayValue} history={history} />

				<View style={styles.buttonContainer}>
					<View style={styles.row}>
						<CalcButton label="AC" type="action" onPress={handleTap} />
						<CalcButton label="±" type="action" onPress={handleTap} />
						<CalcButton label="%" type="action" onPress={handleTap} />
						<CalcButton label="÷" type="operator" onPress={handleTap} />
					</View>

					<View style={styles.row}>
						<CalcButton label="7" onPress={handleTap} />
						<CalcButton label="8" onPress={handleTap} />
						<CalcButton label="9" onPress={handleTap} />
						<CalcButton label="×" type="operator" onPress={handleTap} />
					</View>

					<View style={styles.row}>
						<CalcButton label="4" onPress={handleTap} />
						<CalcButton label="5" onPress={handleTap} />
						<CalcButton label="6" onPress={handleTap} />
						<CalcButton label="-" type="operator" onPress={handleTap} />
					</View>

					<View style={styles.row}>
						<CalcButton label="1" onPress={handleTap} />
						<CalcButton label="2" onPress={handleTap} />
						<CalcButton label="3" onPress={handleTap} />
						<CalcButton label="+" type="operator" onPress={handleTap} />
					</View>

					<View style={styles.row}>
						<CalcButton label="0" doubleWidth onPress={handleTap} />
						<CalcButton label="." onPress={handleTap} />
						<CalcButton label="=" type="operator" onPress={handleTap} />
					</View>
				</View>
			</SafeAreaView>
		</ThemedView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#000",
	},
	safeArea: {
		flex: 1,
		justifyContent: "flex-end",
	},
	buttonContainer: {
		paddingBottom: 40,
	},
	row: {
		flexDirection: "row",
		justifyContent: "space-evenly",
		marginBottom: 10,
	},
	copyrightText: {
		fontSize: 12,
		color: "#555",
		textAlign: "center",
		marginTop: 10,
		textTransform: "uppercase",
	},
});
