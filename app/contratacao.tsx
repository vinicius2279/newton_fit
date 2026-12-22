import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";
import { useState } from "react";
import { useLocalSearchParams, Link } from "expo-router";
import { planos } from "./planos";
import { cadastrarAluno } from "../src/database";
import styles from "./style";
import { consultarCEP } from "../src/cepService";

export default function ContratacaoScreen() {
  const { planoId } = useLocalSearchParams<{
    planoId: string;
  }>();

  const planoSelecionado = planos.find((plano) => plano.id === planoId);

  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");
  const [cep, setCep] = useState("");
  const [telefone, setTelefone] = useState("");
  const [salvando, setSalvando] = useState(false);
  const [logradouro, setLogradouro] = useState("");
  const [bairro, setBairro] = useState("");
  const [cidade, setCidade] = useState("");
  const [uf, setUf] = useState("");
  const [buscandoCEP, setBuscandoCEP] = useState(false);

  async function buscarCEP() {
    try {
      setBuscandoCEP(true);

      const dados = await consultarCEP(cep);

      setLogradouro(dados.logradouro);
      setBairro(dados.bairro);
      setCidade(dados.localidade);
      setUf(dados.uf);
    } catch (erro) {
      window.alert(
        erro instanceof Error
          ? erro.message
          : "Não foi possível consultar o CEP.",
      );
    } finally {
      setBuscandoCEP(false);
    }
  }

  async function handleEnviar() {
    if (!planoSelecionado) {
      Alert.alert("Erro", "Plano não encontrado.");
      return;
    }

    if (!nome.trim() || !idade.trim() || !cep.trim() || !telefone.trim()) {
      Alert.alert(
        "Campos obrigatórios",
        "Preencha todos os campos antes de enviar.",
      );
      return;
    } 

    const idadeNumerica = Number(idade);

    if (
      !Number.isInteger(idadeNumerica) ||
      idadeNumerica < 1 ||
      idadeNumerica > 120
    ) {
      Alert.alert("Idade inválida", "Informe uma idade válida.");
      return;
    }

    try {
      setSalvando(true);

      const id = await cadastrarAluno({
        nome: nome.trim(),
        idade: idadeNumerica,
        cep: cep.trim(),
        logradouro: logradouro.trim(),
        bairro: bairro.trim(),
        cidade: cidade.trim(),
        uf: uf.trim(),
        telefone: telefone.trim(),
        planoId: planoSelecionado.id,
        planoNome: planoSelecionado.nome,
      });

      Alert.alert(
        "Cadastro realizado!",
        `Aluno cadastrado com sucesso. Número do cadastro: ${id}.`,
      );

      setNome("");
      setIdade("");
      setCep("");
      setTelefone("");
    } catch (erro) {
      console.error("Erro ao cadastrar aluno:", erro);

      Alert.alert(
        "Erro",
        "Não foi possível salvar o cadastro. Tente novamente.",
      );
    } finally {
      setSalvando(false);
    }
  }

  if (!planoSelecionado) {
    return (
      <View style={styles.container}>
        <Text style={styles.body}>Plano não encontrado.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.page}>
      <View style={styles.container}>
        <Text style={styles.title}>
          Falta pouco pra você fazer parte da nossa academia!
        </Text>

        <View style={styles.card}>
          <Text style={styles.subtitle}>
            Você quer contratar o plano: {planoSelecionado.nome}
          </Text>

          <Text style={styles.price}>{planoSelecionado.preco}</Text>

          <Text style={styles.body}>{planoSelecionado.descricao}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.subtitle}>
            Preencha o formulário para realizar seu cadastro
          </Text>

          <TextInput
            style={styles.textArea}
            placeholder="Nome completo"
            value={nome}
            onChangeText={setNome}
            autoCapitalize="words"
          />

          <TextInput
            style={styles.textArea}
            placeholder="Idade"
            value={idade}
            onChangeText={setIdade}
            keyboardType="number-pad"
          />

          <TextInput
            style={styles.textArea}
            placeholder="Telefone"
            value={telefone}
            onChangeText={setTelefone}
            keyboardType="phone-pad"
          />

          <TextInput
            style={styles.textArea}
            placeholder="CEP"
            value={cep}
            onChangeText={setCep}
            keyboardType="numeric"
            maxLength={9}
          />

          <TouchableOpacity
            style={styles.button}
            onPress={buscarCEP}
            disabled={buscandoCEP}
          >
            <Text style={styles.buttonText}>
              {buscandoCEP ? "Consultando..." : "Buscar endereço"}
            </Text>
          </TouchableOpacity>

          <TextInput
            style={styles.textArea}
            placeholder="Logradouro"
            value={logradouro}
            onChangeText={setLogradouro}
          />

          <TextInput
            style={styles.textArea}
            placeholder="Bairro"
            value={bairro}
            onChangeText={setBairro}
          />

          <TextInput
            style={styles.textArea}
            placeholder="Cidade"
            value={cidade}
            onChangeText={setCidade}
          />

          <TextInput
            style={styles.textArea}
            placeholder="UF"
            value={uf}
            onChangeText={setUf}
            maxLength={2}
          />

          <TouchableOpacity
            style={styles.button}
            onPress={handleEnviar}
            disabled={salvando}
          >
            <Text style={styles.buttonText}>
              {salvando ? "Salvando..." : "Enviar"}
            </Text>
          </TouchableOpacity>

          <Text style={styles.buttonText}>
            {salvando ? "Salvando..." : "Enviar"}
          </Text>
        </View>
        <View>
          <Link href="/planos">
            <Text style={styles.link}>Ver outros planos</Text>
          </Link>
        </View>
      </View>
    </ScrollView>
  );
}
