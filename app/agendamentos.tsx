import { Ionicons } from '@expo/vector-icons';
import { Link, router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  Agendamento,
  buscarAgendamentos,
} from '../services/agendamentosStorage';

export default function AgendamentosScreen() {
  const [busca, setBusca] = useState('');
  const [agendamentos, setAgendamentos] = useState<Agendamento[]>([]);

  async function carregarAgendamentos() {
    const dados = await buscarAgendamentos();
    setAgendamentos(dados);
  }

  useFocusEffect(
    useCallback(() => {
      carregarAgendamentos();
    }, [])
  );

  const agendamentosFiltrados = agendamentos.filter((agendamento) =>
    `${agendamento.cliente} ${agendamento.veiculo} ${agendamento.placa} ${agendamento.servico} ${agendamento.data} ${agendamento.status}`
      .toLowerCase()
      .includes(busca.toLowerCase())
  );

  const agendados = agendamentos.filter(
    (item) =>
      item.status === 'Agendado' ||
      item.status === 'Confirmado'
  ).length;

  const concluidos = agendamentos.filter(
    (item) => item.status === 'Concluído'
  ).length;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#081C2C"
      />

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.voltar}
          onPress={() => router.back()}
        >
          <Ionicons
            name="arrow-back"
            size={24}
            color="#FFFFFF"
          />
        </TouchableOpacity>

        <View style={styles.headerTexto}>
          <Text style={styles.headerTitulo}>
            Agendamentos
          </Text>

          <Text style={styles.headerSubtitulo}>
            Organize os atendimentos da oficina
          </Text>
        </View>

        <Link href="/novo-agendamento" asChild>
          <TouchableOpacity style={styles.headerIcon}>
            <Ionicons
              name="calendar-outline"
              size={22}
              color="#FFFFFF"
            />
          </TouchableOpacity>
        </Link>
      </View>

      <View style={styles.conteudo}>
        <View style={styles.resumoLinha}>
          <View style={styles.resumoCard}>
            <Text style={styles.resumoNumero}>
              {agendamentos.length}
            </Text>

            <Text style={styles.resumoTexto}>
              Total
            </Text>
          </View>

          <View style={styles.resumoCard}>
            <Text style={styles.resumoNumero}>
              {agendados}
            </Text>

            <Text style={styles.resumoTexto}>
              Pendentes
            </Text>
          </View>

          <View style={styles.resumoCard}>
            <Text style={styles.resumoNumero}>
              {concluidos}
            </Text>

            <Text style={styles.resumoTexto}>
              Concluídos
            </Text>
          </View>
        </View>

        <View style={styles.pesquisa}>
          <Ionicons
            name="search"
            size={21}
            color="#64748B"
          />

          <TextInput
            style={styles.input}
            placeholder="Buscar cliente, veículo, placa ou serviço"
            placeholderTextColor="#94A3B8"
            value={busca}
            onChangeText={setBusca}
          />
        </View>

        <View style={styles.tituloLinha}>
          <Text style={styles.listaTitulo}>
            Próximos atendimentos
          </Text>

          <Text style={styles.quantidade}>
            {agendamentosFiltrados.length} encontrados
          </Text>
        </View>

        <FlatList
          data={agendamentosFiltrados}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.lista}
renderItem={({ item }) => (
  <TouchableOpacity
    style={styles.agendamentoCard}
    onPress={() =>
      router.push({
        pathname: '/detalhes-agendamento',
        params: { id: item.id },
      })
    }
  
>              <View style={styles.dataArea}>
                <Ionicons
                  name="calendar-outline"
                  size={20}
                  color="#087EA4"
                />

                <Text style={styles.data}>
                  {item.data}
                </Text>

                <Text style={styles.horario}>
                  {item.horario}
                </Text>
              </View>

              <View style={styles.divisorVertical} />

              <View style={styles.agendamentoInfo}>
                <View style={styles.cardTopo}>
                  <Text style={styles.cliente}>
                    {item.cliente}
                  </Text>

                  <View style={styles.status}>
                    <Text style={styles.statusTexto}>
                      {item.status}
                    </Text>
                  </View>
                </View>

                <View style={styles.infoLinha}>
                  <Ionicons
                    name="car-sport-outline"
                    size={13}
                    color="#64748B"
                  />

                  <Text style={styles.info}>
                    {item.veiculo} • {item.placa}
                  </Text>
                </View>

                <View style={styles.infoLinha}>
                  <Ionicons
                    name="construct-outline"
                    size={13}
                    color="#64748B"
                  />

                  <Text style={styles.info}>
                    {item.servico}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          )}
          ListEmptyComponent={
            <View style={styles.vazio}>
              <Ionicons
                name="calendar-clear-outline"
                size={46}
                color="#CBD5E1"
              />

              <Text style={styles.vazioTitulo}>
                Nenhum agendamento
              </Text>

              <Text style={styles.vazioTexto}>
                Cadastre o primeiro atendimento da agenda.
              </Text>
            </View>
          }
        />

        <Link href="/novo-agendamento" asChild>
          <TouchableOpacity style={styles.novoAgendamento}>
            <Ionicons
              name="add"
              size={24}
              color="#FFFFFF"
            />

            <Text style={styles.novoAgendamentoTexto}>
              NOVO AGENDAMENTO
            </Text>
          </TouchableOpacity>
        </Link>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#081C2C',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 22,
  },

  voltar: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: '#123047',
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerTexto: {
    flex: 1,
    marginLeft: 14,
  },

  headerTitulo: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '800',
  },

  headerSubtitulo: {
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 2,
  },

  headerIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: '#087EA4',
    alignItems: 'center',
    justifyContent: 'center',
  },

  conteudo: {
    flex: 1,
    backgroundColor: '#F4F7FA',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  resumoLinha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  resumoCard: {
    width: '31%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 15,
    alignItems: 'center',
  },

  resumoNumero: {
    color: '#0F172A',
    fontSize: 24,
    fontWeight: '800',
  },

  resumoTexto: {
    color: '#64748B',
    fontSize: 10,
    marginTop: 3,
  },

  pesquisa: {
    height: 52,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginBottom: 18,
  },

  input: {
    flex: 1,
    marginLeft: 9,
    color: '#0F172A',
    fontSize: 13,
  },

  tituloLinha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 11,
  },

  listaTitulo: {
    color: '#0F172A',
    fontSize: 16,
    fontWeight: '800',
  },

  quantidade: {
    color: '#64748B',
    fontSize: 10,
  },

  lista: {
    paddingBottom: 100,
  },

  agendamentoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 14,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },

  dataArea: {
    width: 68,
    alignItems: 'center',
  },

  data: {
    color: '#0F172A',
    fontSize: 11,
    fontWeight: '800',
    marginTop: 4,
  },

  horario: {
    color: '#087EA4',
    fontSize: 12,
    fontWeight: '800',
    marginTop: 3,
  },

  divisorVertical: {
    width: 1,
    height: 60,
    backgroundColor: '#E2E8F0',
    marginHorizontal: 13,
  },

  agendamentoInfo: {
    flex: 1,
  },

  cardTopo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  cliente: {
    color: '#0F172A',
    fontSize: 14,
    fontWeight: '800',
    flex: 1,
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

  infoLinha: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },

  info: {
    color: '#64748B',
    fontSize: 10,
    marginLeft: 5,
    flex: 1,
  },

  vazio: {
    alignItems: 'center',
    paddingTop: 55,
  },

  vazioTitulo: {
    color: '#334155',
    fontWeight: '700',
    marginTop: 12,
  },

  vazioTexto: {
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 4,
  },

  novoAgendamento: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    height: 55,
    borderRadius: 15,
    backgroundColor: '#087EA4',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },

  novoAgendamentoTexto: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 12,
  },
});