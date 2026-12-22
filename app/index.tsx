
import { View, Text, Image, Pressable, ScrollView, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.screen}>
      <View style={styles.container}>

        <Text style={styles.logo}>
          NEWTON<Text style={{ color: '#B6F23A' }}> FIT.</Text>
        </Text>

        <View style={styles.hero}>
          <Text style={styles.tag}>BEM-VINDO À NOSSA ACADEMIA</Text>

          <Text style={styles.title}>
            Te ajudamos a fazer uma escolha saudável.
          
          </Text>

          <Text style={styles.subtitle}>
            Treine com propósito, acompanhe seu
            progresso e alcance sua melhor versão.
          </Text>

          <Image
            source={require('../assets/images/gym2.jpg')}
            style={styles.image}
            resizeMode="cover"
          />
        </View>

        <Text style={styles.sectionTitle}>
          Acesse sua plataforma
        </Text>

        <Link href="/cadastro" asChild>
          <Pressable style={styles.card}>
            <View>
              <Text style={styles.cardTitle}>Área do Atleta</Text>
              <Text style={styles.cardDescription}>
                Gerencie seus treinos e planos.
              </Text>
            </View>
            <Text style={styles.arrow}>→</Text>
          </Pressable>
        </Link>

        <Link href="/planos" asChild>
          <Pressable style={styles.card}>
            <View>
              <Text style={styles.cardTitle}>Nossos Planos</Text>
              <Text style={styles.cardDescription}>
                Encontre o plano ideal para você.
              </Text>
            </View>
            <Text style={styles.arrow}>→</Text>
          </Pressable>
        </Link>

        <Link href="/admin" asChild>
          <Pressable style={styles.card}>
            <View>
              <Text style={styles.cardTitle}>Administrador</Text>
              <Text style={styles.cardDescription}>
                Gerencie a plataforma.
              </Text>
            </View>
            <Text style={styles.arrow}>→</Text>
          </Pressable>
        </Link>

        <Text style={styles.footer}>
          NEWTON FIT © 2026 — TODOS OS DIREITOS RESERVADOS
        </Text>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#101410',
  },

  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 55,
    paddingBottom: 35,
  },

  logo: {
    fontSize: 25,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 2,
    marginBottom: 35,
  },

  hero: {
    marginBottom: 35,
  },

  tag: {
    color: '#B6F23A',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 2,
    marginBottom: 15,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '900',
    lineHeight: 41,
    marginBottom: 15,
  },

  subtitle: {
    color: '#A5ADA3',
    fontSize: 15,
    lineHeight: 23,
    marginBottom: 25,
  },

  image: {
    width: '100%',
    height: 210,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#303A2C',
  },

  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '800',
    marginBottom: 18,
  },

  card: {
    backgroundColor: '#1C241B',
    borderWidth: 1,
    borderColor: '#303C2D',
    borderRadius: 16,
    padding: 20,
    marginBottom: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  cardTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 6,
  },

  cardDescription: {
    color: '#9CA69A',
    fontSize: 13,
  },

  arrow: {
    color: '#B6F23A',
    fontSize: 27,
    fontWeight: '700',
  },

  footer: {
    color: '#626B60',
    fontSize: 9,
    textAlign: 'center',
    marginTop: 25,
    letterSpacing: 1,
  },
});
