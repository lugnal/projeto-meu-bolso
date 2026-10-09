import { Text, View, TouchableOpacity, StyleSheet } from 'react-native';
import BalanceCard from '../../src/components/BalanceCard.js';
import AppButton from '../../src/components/AppButton.js';

export default function Home() {
  return (
    <View style={styles.container}>
      <View style={styles.header}/>
      <View>
        <Text style={styles.title}>Meu Bolso</Text>
        <Text style={styles.sub}>Resumo financeiro</Text>
        <TouchableOpacity>
          <Text style={styles.profile}>Meu Perfil</Text>
        </TouchableOpacity>
      </View>
      <BalanceCard balance={100}/>
      <AppButton title="Gerar relatório PDF"/>
      <View style={styles.row}/>
    </View>
  );
}

const  styles=StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    padding:24,
    paddingTop: 69,
  },
  header: {
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems: 'center',
    paddingVertical:26,
  },
  title: {
    fontsize: 26,
    fontWeight:'900',
    color: '#2F3640',
  },
  sub: {
    color:'#7f8c8d',
  },
  profile: {
    color:'#008f72',
    fontWeight:'700',
  },
  row: {
    flexDirection: 'row',
    marginHorizontal: -4,
  },
});