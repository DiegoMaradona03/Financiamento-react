import { useState } from "react";
import {
  Alert,
  Button,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function Index() {
  const [valor, setValor] = useState("");
  const [juros, setJuros] = useState("");
  const [parcelas, setParcelas] = useState("");
  const [taxasAdicionais, setTaxasAdicionais] = useState("");

  const [valorTotal, setValorTotal] = useState(0);
  const [valorParcela, setValorParcela] = useState(0);

  function calcularFinanciamento() {
    const v = parseFloat(valor);
    const j = (parseFloat(juros) || 0) / 100;
    const n = parseInt(parcelas);
    const taxas = parseFloat(taxasAdicionais) || 0;

    if (!v || !n || j < 0) {
      Alert.alert("Erro", "Preencha todos os campos corretamente.");
      return;
    }

    const montante = v * (1 + j * n) + taxas;
    const parcela = montante / n;

    setValorTotal(montante);
    setValorParcela(parcela);

    Alert.alert(
      "Resultado",
      `Valor total a ser pago: R$ ${montante.toFixed(2)}\nValor da parcela: R$ ${parcela.toFixed(2)}`
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Valor do financiamento:</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite o valor"
        keyboardType="numeric"
        value={valor}
        onChangeText={setValor}
      />

      <Text style={styles.label}>Taxa de juros ao mês (%):</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite a taxa de juros"
        keyboardType="numeric"
        value={juros}
        onChangeText={setJuros}
      />

      <Text style={styles.label}>Número de parcelas:</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite o número de parcelas"
        keyboardType="numeric"
        value={parcelas}
        onChangeText={setParcelas}
      />

      <Text style={styles.label}>Demais taxas e custos:</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite o total de taxas adicionais"
        keyboardType="numeric"
        value={taxasAdicionais}
        onChangeText={setTaxasAdicionais}
      />

      <View style={styles.button}>
        <Button title="Calcular" onPress={calcularFinanciamento} color="#2f4f4f" />
      </View>

      <View style={{ marginTop: 20 }}>
        <Text style={styles.result}>
          Valor Total a ser pago: R$ {valorTotal.toFixed(2)}
        </Text>
        <Text style={styles.result}>
          Valor da parcela: R$ {valorParcela.toFixed(2)}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#f0f8ff",
    flexGrow: 1,
    justifyContent: "center",
  },
  label: {
    fontSize: 18,
    color: "#2f4f4f",
    marginBottom: 5,
    marginTop: 15,
  },
  input: {
    borderColor: "#ccc",
    borderWidth: 1,
    padding: 10,
    borderRadius: 5,
    backgroundColor: "#fff",
    fontSize: 16,
  },
  button: {
    marginTop: 20,
  },
  result: {
    fontSize: 16,
    marginVertical: 4,
    color: "#333",
  },
});