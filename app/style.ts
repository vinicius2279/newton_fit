import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    padding: 24,
    justifyContent: 'center',
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#B6FF3B',
    textAlign: 'center',
    marginBottom: 16,
    letterSpacing: 1,
  },

  body: {
    fontSize: 16,
    color: '#E5E7EB',
    lineHeight: 24,
    textAlign: 'center',
    marginBottom: 24,
  },

  subtitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 12,
  },

  card: {
    backgroundColor: '#1E1E1E',
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#303030',
  },

  button: {
    backgroundColor: '#B6FF3B',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },


page: {
  flex: 1,
  backgroundColor: '#121212',
},

textArea: {
  backgroundColor: '#1E1E1E',
  color: '#FFFFFF',
  borderWidth: 1,
  borderColor: '#444444',
  borderRadius: 12,
  padding: 12,
  minHeight: 120,
  marginVertical: 12,
  fontSize: 16,
},

link: {
  color: '#B6FF3B',
  fontSize: 16,
  fontWeight: 'bold',
  marginTop: 8,
  marginBottom: 8,
},

  buttonText: {
    color: '#121212',
    fontSize: 16,
    fontWeight: 'bold',
  },

price: {
  fontSize: 24,
  fontWeight: 'bold',
  color: '#B6FF3B',
  marginBottom: 16,
},

});

export default styles;