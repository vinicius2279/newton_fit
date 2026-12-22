
import { View, Text, FlatList, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Link, router } from 'expo-router';

export const planos = [
  {
    id: '1',
    nome: 'Mensal',
    preco: 'R$ 99,90',
    descricao: 'Acesso por 1 mês',
  },
  {
    id: '2',
    nome: 'Trimestral',
    preco: 'R$ 84,90/mês',
    descricao: 'Acesso por 3 meses',
  },
  {
    id: '3',
    nome: 'Anual',
    preco: 'R$ 69,90/mês',
    descricao: 'Acesso por 12 meses',
  },
];

export default function PlanosScreen() {
  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>

      <Text style={styles.logo}>
        NEWTON<Text style={{ color: '#B6F23A' }}> FIT.</Text>
      </Text>

      <Text style={styles.title}>Nossos Planos</Text>

      <Text style={styles.description}>
        Aqui temos as melhores opções para seu bolso!
      </Text>

      <FlatList
        data={planos}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        renderItem={({ item, index }) => (
          <View style={styles.card}>

            <Text style={styles.subtitle}>{item.nome}</Text>

            <Text style={styles.price}>{item.preco}</Text>

            <Text style={styles.body}>{item.descricao}</Text>

            <TouchableOpacity
              style={styles.button}
              activeOpacity={0.8}
              onPress={() =>
                router.push({
                  pathname: '/contratacao',
                  params: { planoId: item.id },
                })
              }
            >
              <Text style={styles.buttonText}>Contratar →</Text>
            </TouchableOpacity>

          </View>
        )}
      />

      <View style={styles.footer}>
        <Link href="/">
          <Text style={styles.link}>← Voltar para o início</Text>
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

  content: {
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

  description: {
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
    padding: 24,
    marginBottom: 18,
  },

  subtitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 12,
  },

  price: {
    color: '#B6F23A',
    fontSize: 27,
    fontWeight: '900',
    marginBottom: 8,
  },

  body: {
    color: '#A5ADA3',
    fontSize: 14,
    marginBottom: 22,
  },

  button: {
    backgroundColor: '#B6F23A',
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: 'center',
  },

  buttonText: {
    color: '#101410',
    fontSize: 15,
    fontWeight: '900',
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
