
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

export default function AtletaScreen() {
  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.container}>

      <Text style={styles.logo}>
        NEWTON<Text style={{ color: '#B6F23A' }}> FIT.</Text>
      </Text>

      <Text style={styles.title}>
        Olá, atleta!
      </Text>

      <Text style={styles.subtitle}>
        Bem-vindo à Newton Fit. Vamos manter o foco na evolução!
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Meu painel</Text>

        <View style={styles.infoBox}>
          <Text style={styles.label}>TREINO DE HOJE</Text>
          <Text style={styles.highlight}>Treino A</Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.label}>GRUPO MUSCULAR</Text>
          <Text style={styles.body}>Peito e tríceps</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Próximo treino</Text>

        <Text style={styles.body}>
          Supino, crucifixo e tríceps pulley.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Meu progresso</Text>

        <Text style={styles.body}>
          Acompanhe sua evolução e mantenha
          a consistência nos treinos!
        </Text>

        <Text style={styles.progressIcon}>↑</Text>
      </View>

      <View style={styles.footer}>
        <Link href="/">
          <Text style={styles.link}>
            ← Voltar para a página inicial
          </Text>
        </Link>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#101410',
  },

  container: {
    padding: 24,
    paddingTop: 55,
    paddingBottom: 40,
  },

  logo: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 2,
    marginBottom: 35,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '900',
    marginBottom: 10,
  },

  subtitle: {
    color: '#A5ADA3',
    fontSize: 14,
    lineHeight: 21,
    marginBottom: 30,
  },

  card: {
    backgroundColor: '#1C241B',
    borderWidth: 1,
    borderColor: '#303C2D',
    borderRadius: 18,
    padding: 22,
    marginBottom: 18,
  },

  cardTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '800',
    marginBottom: 20,
  },

  infoBox: {
    backgroundColor: '#252F23',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
  },

  label: {
    color: '#A5ADA3',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginBottom: 8,
  },

  highlight: {
    color: '#B6F23A',
    fontSize: 20,
    fontWeight: '900',
  },

  body: {
    color: '#A5ADA3',
    fontSize: 14,
    lineHeight: 22,
  },

  progressIcon: {
    color: '#B6F23A',
    fontSize: 30,
    fontWeight: '900',
    marginTop: 12,
  },

  footer: {
    alignItems: 'center',
    marginTop: 15,
  },

  link: {
    color: '#B6F23A',
    fontSize: 14,
    fontWeight: '700',
  },
});
