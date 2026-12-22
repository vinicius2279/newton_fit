import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";

import { listarAlunos, atualizarAluno, excluirAluno } from "../src/database";

import styles from "./style";

type Aluno = Awaited<ReturnType<typeof listarAlunos>>[number];

export default function AdminScreen() {
  const [alunos, setAlunos] = useState<Aluno[]>([]);
  const [editandoId, setEditandoId] = useState<number | null>(null);
  const [excluindoId, setExcluindoId] = useState<number | null>(null);

  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");
  const [cep, setCep] = useState("");
  const [telefone, setTelefone] = useState("");

  const [carregando, setCarregando] = useState(false);

  async function carregarAlunos() {
    try {
      const dados = await listarAlunos();
      setAlunos(dados);
    } catch (erro) {
      console.error("Erro ao carregar alunos:", erro);
    }
  }

  useEffect(() => {
    carregarAlunos();
  }, []);

  function iniciarEdicao(aluno: Aluno) {
    setEditandoId(aluno.id);
    setNome(aluno.nome);
    setIdade(String(aluno.idade));
    setCep(aluno.cep);
    setTelefone(aluno.telefone);
    setExcluindoId(null);
  }

  function cancelarEdicao() {
    setEditandoId(null);
    setNome("");
    setIdade("");
    setCep("");
    setTelefone("");
  }

  async function salvarEdicao(aluno: Aluno) {
    const idadeNumerica = Number(idade);

    if (!nome.trim() || !idade.trim() || !cep.trim() || !telefone.trim()) {
      Alert.alert("Atenção", "Preencha todos os campos.");
      return;
    }

    if (
      !Number.isInteger(idadeNumerica) ||
      idadeNumerica < 1 ||
      idadeNumerica > 120
    ) {
      Alert.alert("Atenção", "Informe uma idade válida.");
      return;
    }

    try {
      setCarregando(true);

      await atualizarAluno(aluno.id, {
        nome: nome.trim(),
        idade: idadeNumerica,
        cep: cep.trim(),
        telefone: telefone.trim(),
        planoId: aluno.plano_id,
        planoNome: aluno.plano_nome,
      });

      cancelarEdicao();
      await carregarAlunos();
    } catch (erro) {
      console.error("Erro ao atualizar aluno:", erro);
      Alert.alert("Erro", "Não foi possível atualizar o aluno.");
    } finally {
      setCarregando(false);
    }
  }

  async function confirmarExclusao(id: number) {
    try {
      setCarregando(true);

      await excluirAluno(id);

      setExcluindoId(null);

      if (editandoId === id) {
        cancelarEdicao();
      }

      await carregarAlunos();
    } catch (erro) {
      console.error("Erro ao excluir aluno:", erro);
      Alert.alert("Erro", "Não foi possível excluir o aluno.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <ScrollView style={styles.page}>
      <View style={styles.container}>
        <Text style={styles.title}>Administração de alunos</Text>

        {alunos.length === 0 ? (
          <Text style={styles.body}>Nenhum aluno cadastrado.</Text>
        ) : (
          alunos.map((aluno) => (
            <View key={aluno.id} style={styles.card}>
              {editandoId === aluno.id ? (
                <>
                  <Text style={styles.subtitle}>
                    Editando aluno #{aluno.id}
                  </Text>

                  <TextInput
                    style={styles.textArea}
                    placeholder="Nome"
                    value={nome}
                    onChangeText={setNome}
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
                    placeholder="CEP"
                    value={cep}
                    onChangeText={setCep}
                    keyboardType="numeric"
                  />

                  <TextInput
                    style={styles.textArea}
                    placeholder="Telefone"
                    value={telefone}
                    onChangeText={setTelefone}
                    keyboardType="phone-pad"
                  />

                  <TouchableOpacity
                    style={styles.button}
                    disabled={carregando}
                    onPress={() => salvarEdicao(aluno)}
                  >
                    <Text style={styles.buttonText}>
                      {carregando ? "Salvando..." : "Salvar alterações"}
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.button}
                    onPress={cancelarEdicao}
                    disabled={carregando}
                  >
                    <Text style={styles.buttonText}>Cancelar</Text>
                  </TouchableOpacity>
                </>
              ) : (
                <>
                  <Text style={styles.subtitle}>{aluno.nome}</Text>
                  <Text style={styles.body}>ID: {aluno.id}</Text>
                  <Text style={styles.body}>Idade: {aluno.idade}</Text>
                  <Text style={styles.body}>CEP: {aluno.cep}</Text>
                  <Text style={styles.body}>Telefone: {aluno.telefone}</Text>
                  <Text style={styles.body}>Plano: {aluno.plano_nome}</Text>

                  <TouchableOpacity
                    style={[styles.button, { marginBottom: 15 }]}
                    disabled={carregando}
                    onPress={() => iniciarEdicao(aluno)}
                  >
                    <Text style={styles.buttonText}>Editar</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.button}
                    disabled={carregando}
                    onPress={() => setExcluindoId(aluno.id)}
                  >
                    <Text style={styles.buttonText}>Excluir</Text>
                  </TouchableOpacity>

                  {excluindoId === aluno.id && (
                    <View>
                      <Text style={styles.body}>
                        Deseja realmente excluir este aluno?
                      </Text>

                      <TouchableOpacity
                        style={styles.button}
                        disabled={carregando}
                        onPress={() => confirmarExclusao(aluno.id)}
                      >
                        <Text style={styles.buttonText}>
                          {carregando ? "Excluindo..." : "Confirmar exclusão"}
                        </Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={styles.button}
                        disabled={carregando}
                        onPress={() => setExcluindoId(null)}
                      >
                        <Text style={styles.buttonText}>Cancelar</Text>
                      </TouchableOpacity>
                    </View>
                  )}
                </>
              )}
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}
