import { Text, StyleSheet, View } from 'react-native';
import Appcard from './AppCard.js';
import { FormatCurrency } from '../utils/format.js';

export default function BalanceCard({ balance }) {
  return ( 
    <Appcard style={styles.card}>
      <Text style={styles.label}>Saldo Atual</Text>
      <Text style={styles.value}> {FormatCurrency(balance)}</Text>
    </Appcard>
  );
}

const styles = StyleSheet.create ({
  card: {
    backgroundColor: '#fff',
  },
    label: {
        color: '#dcdde1'
    },
    value: {
        color: '#000',
        fontSize: 24,
        fontWeight: 'bold'
    },
});