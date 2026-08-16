import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  Alert,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  Agendamento,
  buscarAgendamentos,
  excluirAgendamento,
} from '../services/agendamentosStorage';

export default function DetalhesAgendamentoScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [agendamento, setAgendamento] =
    useState<Agendamento | null>(null);

  useFocusEffect(
    useCallback(() => {
      async function carregarAgendamento() {
        const agendamentos = await buscarAgendamentos();

        const encontrado = agendamentos.find(
          (item) => item.id === id
        );

        setAgendamento(encontrado || null);
      }

      carregarAgendamento();
    }, [id])
  );

  function confirmarExclusao() {
    if (!agendamento) return;

    Alert.alert(
      'Excluir agendamento',
      `Deseja realmente excluir o agendamento de ${agendamento.cliente}?`,
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            try {
              await excluirAgendamento(agendamento.id);

              Alert.alert(
                'Agendamento excluído',
                'O agendamento foi excluído com sucesso.',
                [
                  {
                    text: 'OK',
                    onPress: () => router.replace('/agendamentos'),
                  },
                ]
              );
            } catch {
              Alert.alert(
                'Erro',
                'Não foi possível excluir o agendamento.'
              );
            }
          },
        },
      ]
    );
  }

  if (!agendamento) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.carregando}>
          <Text style={styles.carregandoTexto}>
            Carregando agendamento...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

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
            Detalhes do Agendamento
          </Text>

          <Text style={styles.headerSubtitulo}>
            Consulta e gerenciamento
          </Text>
        </View>
      </View>

      <ScrollView
        style={styles.conteudo}
        contentContainerStyle={styles.scrollConteudo}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.cardPrincipal}>
          <View style={styles.clienteIcone}>
            <Ionicons
              name="person-outline"
              size={26}
              color="#087EA4"
            />
          </View>

          <Text style={styles.clienteNome}>
            {agendamento.cliente}
          </Text>

          <Text style={styles.veiculoTexto}>
            {agendamento.veiculo} • {agendamento.placa}
          </Text>

          <View style={styles.statusBadge}>
            <Text style={styles.statusTexto}>
              {agendamento.status}
            </Text>
          </View>
        </View>

        <Text style={styles.secaoTitulo}>
          Data e horário
        </Text>

        <View style={styles.infoCard}>
          <InfoLinha
            icon="calendar-outline"
            label="Data"
            valor={agendamento.data}
          />

          <InfoLinha
            icon="time-outline"
            label="Horário"
            valor={agendamento.horario}
          />
        </View>

        <Text style={styles.secaoTitulo}>
          Serviço
        </Text>

        <View style={styles.infoCard}>
          <InfoLinha
            icon="construct-outline"
            label="Serviço / problema"
            valor={agendamento.servico}
          />
        </View>

        {agendamento.observacoes ? (
          <>
            <Text style={styles.secaoTitulo}>
              Observações
            </Text>

            <View style={styles.observacoesCard}>
              <Text style={styles.observacoesTexto}>
                {agendamento.observacoes}
              </Text>
            </View>
          </>
        ) : null}

        <TouchableOpacity
          style={styles.botaoEditar}
          onPress={() =>
            router.push({
              pathname: '/editar-agendamento',
              params: { id: agendamento.id },
            })
          }
        >
          <Ionicons
            name="create-outline"
            size={20}
            color="#FFFFFF"
          />

          <Text style={styles.botaoEditarTexto}>
            EDITAR AGENDAMENTO
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botaoExcluir}
          onPress={confirmarExclusao}
        >
          <Ionicons
            name="trash-outline"
            size={20}
            color="#DC2626"
          />

          <Text style={styles.botaoExcluirTexto}>
            EXCLUIR AGENDAMENTO
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

type InfoLinhaProps = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  valor: string;
};

function InfoLinha({
  icon,
  label,
  valor,
}: InfoLinhaProps) {
  return (
    <View style={styles.infoLinha}>
      <View style={styles.infoIcone}>
        <Ionicons
          name={icon}
          size={20}
          color="#087EA4"
        />
      </View>

      <View style={styles.infoTexto}>
        <Text style={styles.infoLabel}>
          {label}
        </Text>

        <Text style={styles.infoValor}>
          {valor}
        </Text>
      </View>
    </View>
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
    marginLeft: 14,
    flex: 1,
  },

  headerTitulo: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
  },

  headerSubtitulo: {
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 2,
  },

  conteudo: {
    flex: 1,
    backgroundColor: '#F4F7FA',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },

  scrollConteudo: {
    padding: 20,
    paddingBottom: 40,
  },

  cardPrincipal: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 20,
  },

  clienteIcone: {
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: '#E5F6FC',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },

  clienteNome: {
    color: '#0F172A',
    fontSize: 19,
    fontWeight: '800',
  },

  veiculoTexto: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 5,
  },

  statusBadge: {
    backgroundColor: '#E5F6FC',
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 20,
    marginTop: 13,
  },

  statusTexto: {
    color: '#087EA4',
    fontSize: 11,
    fontWeight: '800',
  },

  secaoTitulo: {
    color: '#0F172A',
    fontSize: 16,
    fontWeight: '800',
    marginTop: 6,
    marginBottom: 10,
  },

  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 18,
  },

  infoLinha: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },

  infoIcone: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#E5F6FC',
    alignItems: 'center',
    justifyContent: 'center',
  },

  infoTexto: {
    flex: 1,
    marginLeft: 12,
  },

  infoLabel: {
    color: '#64748B',
    fontSize: 10,
    fontWeight: '700',
  },

  infoValor: {
    color: '#0F172A',
    fontSize: 13,
    fontWeight: '700',
    marginTop: 3,
  },

  observacoesCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 20,
  },

  observacoesTexto: {
    color: '#475569',
    fontSize: 13,
    lineHeight: 19,
  },

  botaoEditar: {
    height: 55,
    backgroundColor: '#087EA4',
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 5,
    marginBottom: 10,
  },

  botaoEditarTexto: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },

  botaoExcluir: {
    height: 55,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#FECACA',
  },

  botaoExcluirTexto: {
    color: '#DC2626',
    fontSize: 12,
    fontWeight: '800',
  },

  carregando: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  carregandoTexto: {
    color: '#FFFFFF',
  },
});