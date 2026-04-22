import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F2F5', padding: 20 },
  header: { fontSize: 26, fontWeight: 'bold', color: '#1A237E', marginBottom: 20, textAlign: 'center' },
  card: { backgroundColor: '#FFF', padding: 20, borderRadius: 15, elevation: 4, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, marginBottom: 20 },
  label: { fontSize: 16, color: '#333', marginBottom: 5, fontWeight: '600' },
  input: { backgroundColor: '#F9F9F9', borderWidth: 1, borderColor: '#DDD', borderRadius: 8, padding: 12, marginBottom: 15, fontSize: 16 },
  btn: { backgroundColor: '#3949AB', padding: 15, borderRadius: 10, alignItems: 'center' },
  btnText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  resultContainer: { marginTop: 20, alignItems: 'center', padding: 15, backgroundColor: '#E8EAF6', borderRadius: 10 },
  resultLabel: { fontSize: 18, color: '#1A237E' },
  resultValue: { fontSize: 32, fontWeight: 'bold', color: '#3949AB' }
});