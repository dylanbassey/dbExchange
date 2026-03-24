import {
  Text,
  View,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import { Dropdown } from "react-native-element-dropdown";
import { currencyCodes } from "@/constants/currencyCodes";
import { Ionicons } from "@expo/vector-icons";
import { getConversionExchange } from "@/services/exchangeService";

export default function Index() {
  const [baseCurrency, setbaseCurrency] = useState<string | null>(null);
  const [targetCurrency, setTargetCurrency] = useState<string | null>(null);
  const [baseAmount, setBaseAmount] = useState("");
  const [targetAmount, setTargetAmount] = useState("");

  const handleSwap = () => {
    const tempCurrency = baseCurrency;
    const tempAmount = baseAmount;

    setbaseCurrency(targetCurrency);
    setTargetCurrency(tempCurrency);

    setBaseAmount(targetAmount);
    setTargetAmount(tempAmount);
  };

  const handleConvert = async () => {
    try {
      const amount = Number.parseFloat(baseAmount);
      if (Number.isNaN(amount) || !baseCurrency || !targetCurrency) {
        alert("Please enter a valid amount and select both currencies.");
        return;
      }

      const result = await getConversionExchange(
        baseCurrency,
        targetCurrency,
        amount,
      );
      setTargetAmount(result.toFixed(2).toString());
    } catch (error) {
      console.error("Conversion failed: ", error);
      alert("Conversion failed. Please try again.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.contentContainer}>
        <View style={{ alignItems: "center" }}>
          <Text style={styles.header}>dbExchange</Text>
          <Text style={styles.subHeader}>Currency Converter</Text>
        </View>

        <View style={styles.dropdownSection}>
          <Text style={styles.label}>Base Currency</Text>

          <View style={styles.row}>
            <TextInput
              style={styles.input}
              placeholder="0.00"
              keyboardType="numeric"
              value={baseAmount}
              onChangeText={setBaseAmount}
            />

            <Dropdown
              style={styles.dropdown}
              containerStyle={styles.dropdownContainer}
              placeholderStyle={styles.placeholder}
              selectedTextStyle={styles.selectedText}
              data={currencyCodes}
              labelField="name"
              valueField="code"
              placeholder="Currency"
              value={baseCurrency}
              onChange={(item) => setbaseCurrency(item.code)}
            />
          </View>
        </View>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "flex-start",
            paddingHorizontal: 40,
            gap: 20,
          }}
        >
          <TouchableOpacity style={styles.swapButton} onPress={handleSwap}>
            <Ionicons name="swap-vertical" size={24} color="#333" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.convertButton}
            onPress={handleConvert}
          >
            <Text style={{ color: "#fff", fontSize: 16, textAlign: "center" }}>
              Convert
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.dropdownSection}>
          <Text style={styles.label}>Target Currency</Text>

          <View style={styles.row}>
            <TextInput
              style={styles.input}
              placeholder="0.00"
              keyboardType="numeric"
              value={targetAmount}
              onChangeText={setTargetAmount}
            />

            <Dropdown
              style={styles.dropdown}
              containerStyle={styles.dropdownContainer}
              placeholderStyle={styles.placeholder}
              selectedTextStyle={styles.selectedText}
              data={currencyCodes}
              labelField="name"
              valueField="code"
              placeholder="Currency"
              value={targetCurrency}
              onChange={(item) => setTargetCurrency(item.code)}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fafafa",
  },

  contentContainer: {
    gap: 30,
  },

  header: {
    fontSize: 32,
    fontWeight: "700",
  },

  subHeader: {
    fontSize: 16,
    color: "#777",
  },

  dropdownSection: {
    gap: 8,
    alignItems: "center",
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
  },
  itemText: {
    fontSize: 15,
  },

  selected: {
    fontSize: 14,
    color: "#555",
  },
  row: {
    flexDirection: "row",
    width: "85%",
    gap: 10,
  },

  input: {
    flex: 1,
    height: 50,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    paddingHorizontal: 15,
    backgroundColor: "#fff",
    fontSize: 16,
  },

  dropdown: {
    width: 140,
    height: 50,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    paddingHorizontal: 10,
    backgroundColor: "#fff",
  },

  dropdownContainer: {
    borderRadius: 12,
  },

  placeholder: {
    color: "#999",
  },

  selectedText: {
    fontSize: 16,
    fontWeight: "500",
  },
  swapButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#f3f3f3",
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  convertButton: {
    paddingVertical: 12,
    paddingHorizontal: 25,
    backgroundColor: "#000",
    borderRadius: 8,
  },
});
