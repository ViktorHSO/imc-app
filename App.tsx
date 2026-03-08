import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Topo } from './components/Topo';
import { Resultado } from './components/Resultado';

export default function App() {
  const [peso, setPeso] = useState<string>("");
  const [altura, setAltura] = useState<string>("");
  const [imc, setIMC] = useState<number | null>(null);
  const [classificacao, setClassificacao] = useState<string | null>(null);
  
  const [mensagemErro, setMensagemErro] = useState<string | null>(null);

  function validarCampos() {
  
    if (peso.trim() === "" || altura.trim() === "") {
      setMensagemErro("Preencha o peso e a altura");
      setIMC(null);
      return;
    }

    const p = parseFloat(peso.replace(',', '.')); // Troca vírgula por ponto
    const a = parseFloat(altura.replace(',', '.'));

    if (isNaN(p) || isNaN(a) || p <= 0 || a <= 0) {
      setMensagemErro("Digite apenas números válidos");
      setIMC(null);
      return;
    }

    setMensagemErro(null);
    calculoIMC(p, a);
  }

  function calculoIMC(p: number, a: number) {
    let imcCalculado = p / (a * a);
    setIMC(imcCalculado);

    if (imcCalculado < 18.5) {
      setClassificacao("Abaixo do peso");
    } else if (imcCalculado < 25) {
      setClassificacao("Peso normal");
    } else if (imcCalculado < 30) {
      setClassificacao("Sobrepeso");
    } else {
      setClassificacao("Obeso");
    }
  }

  return (
    <View style={styles.container}>
      <Topo />
      <View style={styles.form}>
        
        {mensagemErro && (
          <Text style={styles.alerta}>{mensagemErro}</Text>
        )}

        <Text style={styles.label}>Peso (kg)</Text>
        <TextInput
          style={styles.input}
          onChangeText={setPeso}
          value={peso}
          placeholder="Ex: 80.5"
          keyboardType="numeric"
        />

        <Text style={styles.label}>Altura (m)</Text>
        <TextInput
          style={styles.input}
          onChangeText={setAltura}
          value={altura}
          placeholder="Ex: 1.75"
          keyboardType="numeric"
        />

        <TouchableOpacity style={styles.btn} onPress={validarCampos}>
          <Text style={styles.btnText}>Calcular</Text>
        </TouchableOpacity>

        <Resultado resultadoIMC={imc} classificacao={classificacao} />
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#06C',
  },
  form: {
    backgroundColor: '#FFF',
    height: '100%',
    borderTopStartRadius: 30,
    borderTopEndRadius: 30,
    padding: 30,
  },
  // ALERTA
  alerta: {
    backgroundColor: '#FFD7D7',
    color: '#C00',
    padding: 10,
    borderRadius: 10,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#C00'
  },
  label: {
    fontSize: 22,
    marginBottom: 10
  },
  input: {
    backgroundColor: '#DDD',
    fontSize: 22,
    padding: 10,
    borderRadius: 10,
    height: 60,
    marginBottom: 20
  },
  btn: {
    backgroundColor: '#F90',
    padding: 15,
    height: 60,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20
  },
  btnText: {
    color: '#FFF',
    fontSize: 22
  }
});