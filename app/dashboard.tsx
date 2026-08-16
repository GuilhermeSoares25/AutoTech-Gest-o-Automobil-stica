import { Ionicons } from '@expo/vector-icons';
import { Link, router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  Agendamento,
  buscarAgendamentos,
} from '../services/agendamentosStorage';

import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { buscarClientes } from '../services/clientesStorage';
import { buscarOrdens } from '../services/ordensStorage';
import { buscarVeiculos } from '../services/veiculosStorage';

export default function DashboardScreen() {
  const [agendamentos, setAgendamentos] = useState<Agendamento[]>([]);
    const [totalClientes, setTotalClientes] = useState(0);
  const [totalVeiculos, setTotalVeiculos] = useState(0);
  const [ordensAbertas, setOrdensAbertas] = useState(0);
  const [faturamento, setFaturamento] = useState(0);

  async function carregarDashboard() {
    try {
     const [clientes, veiculos, ordens, agenda] = await Promise.all([
  buscarClientes(),
  buscarVeiculos(),
  buscarOrdens(),
  buscarAgendamentos(),
]);
      setTotalClientes(clientes.length);
      setTotalVeiculos(veiculos.length);
      setAgendamentos(agenda);

      const abertas = ordens.filter(
        (ordem) => ordem.status !== 'Concluído'
      );

      setOrdensAbertas(abertas.length);

      const totalFaturamento = ordens
        .filter((ordem) => ordem.status === 'Concluído')
        .reduce(
          (total, ordem) => total + Number(ordem.valor || 0),
          0
        );

      setFaturamento(totalFaturamento);
    } catch (error) {
      console.log('Erro ao carregar dashboard:', error);
    }
  }

  useFocusEffect(
    useCallback(() => {
      carregarDashboard();
    }, [])
  );
  const hoje = new Date().toLocaleDateString('pt-BR');

const servicosHoje = agendamentos
  .filter(
    (item) =>
      item.data === hoje &&
      item.status !== 'Cancelado'
  )
  .sort((a, b) =>
    a.horario.localeCompare(b.horario)
  );
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#081C2C" />

      <View style={styles.header}>
        <View>
          <Text style={styles.saudacao}>Olá, Guilherme 👋</Text>
          <Text style={styles.subtitulo}>Visão geral da sua oficina</Text>
        </View>

        <TouchableOpacity
  style={styles.perfil}
  onPress={() => router.push('/perfil')}
>
  <Ionicons
    name="person-outline"
    size={23}
    color="#FFFFFF"
  />
</TouchableOpacity>
      </View>

     <ScrollView
  showsVerticalScrollIndicator={false}
  nestedScrollEnabled
>
        <Text style={styles.titulo}>Dashboard</Text>

        <View style={styles.cards}>
          <Card
  titulo="Clientes"
  valor={totalClientes.toString()}
  icon="people-outline"
/>
        <Card
  titulo="Veículos"
  valor={totalVeiculos.toString()}
  icon="car-sport-outline"
/>
         <Card
  titulo="OS abertas"
  valor={ordensAbertas.toString()}
  icon="document-text-outline"
/>
         <Card
  titulo="Faturamento"
  valor={faturamento.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })}
  icon="cash-outline"
/>
        </View>

        <Text style={styles.sectionTitle}>Acesso rápido</Text>

<ScrollView
  horizontal
  nestedScrollEnabled
  showsHorizontalScrollIndicator={true}
  style={styles.atalhosScroll}
  contentContainerStyle={styles.atalhosConteudo}
>
  <Link href="/clientes" asChild>
    <TouchableOpacity style={styles.menuButton}>
      <View style={styles.menuIcon}>
        <Ionicons name="people" size={25} color="#FFFFFF" />
      </View>

      <Text style={styles.menuTexto}>
        Clientes
      </Text>
    </TouchableOpacity>
  </Link>

  <Link href="/veiculos" asChild>
    <TouchableOpacity style={styles.menuButton}>
      <View style={styles.menuIcon}>
        <Ionicons name="car-sport" size={25} color="#FFFFFF" />
      </View>

      <Text style={styles.menuTexto}>
        Veículos
      </Text>
    </TouchableOpacity>
  </Link>

  <Link href="/ordens" asChild>
    <TouchableOpacity style={styles.menuButton}>
      <View style={styles.menuIcon}>
        <Ionicons name="construct" size={25} color="#FFFFFF" />
      </View>

      <Text style={styles.menuTexto}>
        Ordens de Serviço
      </Text>
    </TouchableOpacity>
  </Link>

  <Link href="/agendamentos" asChild>
    <TouchableOpacity style={styles.menuButton}>
      <View style={styles.menuIcon}>
        <Ionicons name="calendar" size={25} color="#FFFFFF" />
      </View>

      <Text style={styles.menuTexto}>
        Agendamentos
      </Text>
    </TouchableOpacity>
  </Link>

  <Link href="/configuracoes" asChild>
    <TouchableOpacity style={styles.menuButton}>
      <View style={styles.menuIcon}>
        <Ionicons
          name="business-outline"
          size={25}
          color="#FFFFFF"
        />
      </View>

      <Text style={styles.menuTexto}>
        Dados da Empresa
      </Text>
    </TouchableOpacity>
  </Link>
</ScrollView>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Serviços de hoje</Text>

          <TouchableOpacity>
            <Text style={styles.verTodos}>Ver todos</Text>
          </TouchableOpacity>
        </View>

        {servicosHoje.length === 0 ? (
  <View style={styles.semServicos}>
    <Ionicons
      name="calendar-outline"
      size={30}
      color="#94A3B8"
    />

    <Text style={styles.semServicosTitulo}>
      Nenhum serviço agendado para hoje
    </Text>

    <Text style={styles.semServicosTexto}>
      Os agendamentos do dia aparecerão aqui.
    </Text>
  </View>
) : (
  servicosHoje.map((item) => (
    <Servico
      key={item.id}
      horario={item.horario}
      cliente={item.cliente}
      veiculo={`${item.veiculo} • ${item.placa}`}
      status={item.status}
    />
  ))
)}
        <View style={styles.resumo}>
          <View>
            <Text style={styles.resumoTitulo}>Resumo do dia</Text>
            <Text style={styles.resumoTexto}>
              3 atendimentos programados
            </Text>
          </View>

          <View style={styles.resumoIcon}>
            <Ionicons
              name="analytics-outline"
              size={25}
              color="#22B8F0"
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Card({
  titulo,
  valor,
  icon,
}: {
  titulo: string;
  valor: string;
  icon: keyof typeof Ionicons.glyphMap;
}) {
  return (
    <View style={styles.card}>
      <View style={styles.cardIcon}>
        <Ionicons name={icon} size={21} color="#087EA4" />
      </View>

      <Text style={styles.cardValor}>{valor}</Text>
      <Text style={styles.cardTitulo}>{titulo}</Text>
    </View>
  );
}



function Servico({
  horario,
  cliente,
  veiculo,
  status,
}: {
  horario: string;
  cliente: string;
  veiculo: string;
  status: string;
}) {
  return (
    <View style={styles.servico}>
      <View style={styles.horario}>
        <Text style={styles.horarioTexto}>{horario}</Text>
      </View>

      <View style={styles.servicoInfo}>
        <Text style={styles.cliente}>{cliente}</Text>
        <Text style={styles.veiculo}>{veiculo}</Text>
      </View>

      <View style={styles.status}>
        <Text style={styles.statusTexto}>{status}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#081C2C',
  },
  menuScrollView: {
  width: '100%',
},
menuScroll: {
  flexDirection: 'row',
  alignItems: 'flex-start',
  gap: 20,
  paddingRight: 30,
  paddingBottom: 5,
},


  header: {
    paddingHorizontal: 22,
    paddingTop: 18,
    paddingBottom: 22,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  saudacao: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '800',
  },

  subtitulo: {
    color: '#94A3B8',
    marginTop: 4,
  },

  perfil: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#087EA4',
    alignItems: 'center',
    justifyContent: 'center',
  },

  scroll: {
    flex: 1,
    backgroundColor: '#F4F7FA',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },

  content: {
    padding: 20,
    paddingBottom: 50,
  },

  titulo: {
    color: '#0F172A',
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 18,
  },

  cards: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  card: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 17,
    marginBottom: 13,
  },

  cardIcon: {
    width: 38,
    height: 38,
    borderRadius: 11,
    backgroundColor: '#E5F6FC',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },

  cardValor: {
    color: '#0F172A',
    fontSize: 21,
    fontWeight: '800',
  },

  cardTitulo: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 3,
  },

  sectionTitle: {
    color: '#0F172A',
    fontSize: 17,
    fontWeight: '800',
    marginTop: 18,
    marginBottom: 14,
  },

  menu: {
  flexDirection: 'row',
  gap: 18,
},
atalhosScroll: {
  width: '100%',
},

atalhosConteudo: {
  paddingRight: 24,
  paddingBottom: 8,
},

atalhosLinha: {
  flexDirection: 'row',
  alignItems: 'flex-start',
  gap: 18,
  width: 482,
},

 menuButton: {
  width: 82,
  alignItems: 'center',
  flexShrink: 0,
},

  menuIcon: {
    width: 55,
    height: 55,
    borderRadius: 17,
    backgroundColor: '#087EA4',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 7,
  },

 menuTexto: {
  color: '#334155',
  fontSize: 10,
  fontWeight: '600',
  textAlign: 'center',
  width: 82,
},

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  verTodos: {
    color: '#087EA4',
    fontWeight: '700',
    fontSize: 12,
    marginTop: 5,
  },

  servico: {
    backgroundColor: '#FFFFFF',
    padding: 13,
    borderRadius: 15,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },

  horario: {
    width: 49,
  },

  horarioTexto: {
    color: '#087EA4',
    fontWeight: '800',
  },

  servicoInfo: {
    flex: 1,
  },

  cliente: {
    color: '#0F172A',
    fontWeight: '700',
    fontSize: 13,
  },

  veiculo: {
    color: '#64748B',
    fontSize: 10,
    marginTop: 3,
  },

  status: {
    backgroundColor: '#E5F6FC',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 8,
  },

  statusTexto: {
    color: '#087EA4',
    fontSize: 9,
    fontWeight: '700',
  },

  resumo: {
    backgroundColor: '#081C2C',
    borderRadius: 18,
    padding: 18,
    marginTop: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  resumoTitulo: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },

  resumoTexto: {
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 4,
  },

  resumoIcon: {
    width: 44,
    height: 44,
    borderRadius: 13,
    backgroundColor: '#123047',
    alignItems: 'center',
    justifyContent: 'center',
  },
  semServicos: {
  backgroundColor: '#FFFFFF',
  borderRadius: 15,
  padding: 22,
  alignItems: 'center',
},

semServicosTitulo: {
  color: '#334155',
  fontSize: 13,
  fontWeight: '700',
  marginTop: 9,
},

semServicosTexto: {
  color: '#94A3B8',
  fontSize: 10,
  marginTop: 4,
  textAlign: 'center',
},
});