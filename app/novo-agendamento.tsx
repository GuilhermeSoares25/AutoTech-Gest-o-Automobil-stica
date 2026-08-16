import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import {
  Alert,
  Modal,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  buscarClientes,
  Cliente,
} from '../services/clientesStorage';

import {
  buscarVeiculos,
  Veiculo,
} from '../services/veiculosStorage';

import {
  salvarAgendamento,
} from '../services/agendamentosStorage';

export default function NovoAgendamentoScreen() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [veiculos, setVeiculos] = useState<Veiculo[]>([]);

  const [clienteSelecionado, setClienteSelecionado] =
    useState<Cliente | null>(null);

  const [veiculoSelecionado, setVeiculoSelecionado] =
    useState<Veiculo | null>(null);

  const [servico, setServico] = useState('');
  const [data, setData] = useState('');
  const [horario, setHorario] = useState('');
  const [observacoes, setObservacoes] = useState('');

  const [status, setStatus] = useState<
    'Agendado' | 'Confirmado' | 'Concluído' | 'Cancelado'
  >('Agendado');

  const [modalClientes, setModalClientes] = useState(false);
  const [modalVeiculos, setModalVeiculos] = useState(false);
  const [modalStatus, setModalStatus] = useState(false);

  async function carregarDados() {
    const clientesSalvos = await buscarClientes();
    const veiculosSalvos = await buscarVeiculos();

    setClientes(clientesSalvos);
    setVeiculos(veiculosSalvos);
  }

  useFocusEffect(
    useCallback(() => {
      carregarDados();
    }, [])
  );

  const veiculosDoCliente = useMemo(() => {
    if (!clienteSelecionado) {
      return [];
    }

    return veiculos.filter(
      (veiculo) =>
        veiculo.clienteId === clienteSelecionado.id
    );
  }, [veiculos, clienteSelecionado]);

  function selecionarCliente(cliente: Cliente) {
    setClienteSelecionado(cliente);
    setVeiculoSelecionado(null);
    setModalClientes(false);
  }

  async function cadastrarAgendamento() {
    if (!clienteSelecionado) {
      Alert.alert(
        'Atenção',
        'Selecione o cliente do agendamento.'
      );
      return;
    }

    if (!veiculoSelecionado) {
      Alert.alert(
        'Atenção',
        'Selecione o veículo do agendamento.'
      );
      return;
    }

    if (!servico.trim()) {
      Alert.alert(
        'Atenção',
        'Informe o serviço agendado.'
      );
      return;
    }

    if (!data.trim()) {
      Alert.alert(
        'Atenção',
        'Informe a data do agendamento.'
      );
      return;
    }

    if (!horario.trim()) {
      Alert.alert(
        'Atenção',
        'Informe o horário do agendamento.'
      );
      return;
    }

    try {
      const novoAgendamento = {
        id: Date.now().toString(),

        cliente: clienteSelecionado.nome,

        veiculo:
          `${veiculoSelecionado.marca} ${veiculoSelecionado.modelo}`,

        placa: veiculoSelecionado.placa,

        data: data.trim(),
        horario: horario.trim(),
        servico: servico.trim(),
        observacoes: observacoes.trim(),
        status,
      };

      await salvarAgendamento(novoAgendamento);

      Alert.alert(
        'Agendamento cadastrado',
        'O agendamento foi salvo com sucesso.',
        [
          {
            text: 'OK',
            onPress: () => router.back(),
          },
        ]
      );
    } catch {
      Alert.alert(
        'Erro',
        'Não foi possível salvar o agendamento.'
      );
    }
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
            Novo Agendamento
          </Text>

          <Text style={styles.headerSubtitulo}>
            Agende um atendimento da oficina
          </Text>
        </View>
      </View>

      <ScrollView
        style={styles.conteudo}
        contentContainerStyle={styles.scrollConteudo}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.secaoTitulo}>
          Cliente e veículo
        </Text>

        <TouchableOpacity
          style={styles.seletor}
          onPress={() => setModalClientes(true)}
        >
          <View style={styles.seletorIcone}>
            <Ionicons
              name="person-outline"
              size={21}
              color="#087EA4"
            />
          </View>

          <View style={styles.seletorTexto}>
            <Text style={styles.seletorLabel}>
              Cliente
            </Text>

            <Text
              style={[
                styles.seletorValor,
                !clienteSelecionado &&
                  styles.placeholder,
              ]}
            >
              {clienteSelecionado
                ? clienteSelecionado.nome
                : 'Selecionar cliente'}
            </Text>
          </View>

          <Ionicons
            name="chevron-down"
            size={20}
            color="#64748B"
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.seletor,
            !clienteSelecionado &&
              styles.seletorDesabilitado,
          ]}
          disabled={!clienteSelecionado}
          onPress={() => setModalVeiculos(true)}
        >
          <View style={styles.seletorIcone}>
            <Ionicons
              name="car-sport-outline"
              size={21}
              color="#087EA4"
            />
          </View>

          <View style={styles.seletorTexto}>
            <Text style={styles.seletorLabel}>
              Veículo
            </Text>

            <Text
              style={[
                styles.seletorValor,
                !veiculoSelecionado &&
                  styles.placeholder,
              ]}
            >
              {veiculoSelecionado
                ? `${veiculoSelecionado.marca} ${veiculoSelecionado.modelo} • ${veiculoSelecionado.placa}`
                : 'Selecionar veículo'}
            </Text>
          </View>

          <Ionicons
            name="chevron-down"
            size={20}
            color="#64748B"
          />
        </TouchableOpacity>

        <Text style={styles.secaoTitulo}>
          Dados do agendamento
        </Text>

        <Campo
          label="Serviço *"
          placeholder="Ex.: Revisão preventiva"
          value={servico}
          onChangeText={setServico}
          icon="construct-outline"
        />

        <Campo
          label="Data *"
          placeholder="Ex.: 20/08/2026"
          value={data}
          onChangeText={setData}
          icon="calendar-outline"
        />

        <Campo
          label="Horário *"
          placeholder="Ex.: 14:30"
          value={horario}
          onChangeText={setHorario}
          icon="time-outline"
        />

        <Text style={styles.label}>
          Status
        </Text>

        <TouchableOpacity
          style={styles.seletor}
          onPress={() => setModalStatus(true)}
        >
          <View style={styles.seletorIcone}>
            <Ionicons
              name="information-circle-outline"
              size={21}
              color="#087EA4"
            />
          </View>

          <View style={styles.seletorTexto}>
            <Text style={styles.seletorLabel}>
              Situação atual
            </Text>

            <Text style={styles.seletorValor}>
              {status}
            </Text>
          </View>

          <Ionicons
            name="chevron-down"
            size={20}
            color="#64748B"
          />
        </TouchableOpacity>

        <Text style={styles.label}>
          Observações
        </Text>

        <View style={styles.textAreaContainer}>
          <TextInput
            style={styles.textArea}
            placeholder="Informações adicionais sobre o agendamento..."
            placeholderTextColor="#94A3B8"
            value={observacoes}
            onChangeText={setObservacoes}
            multiline
            textAlignVertical="top"
          />
        </View>

        <TouchableOpacity
          style={styles.botaoSalvar}
          onPress={cadastrarAgendamento}
        >
          <Ionicons
            name="checkmark-circle-outline"
            size={22}
            color="#FFFFFF"
          />

          <Text style={styles.botaoSalvarTexto}>
            SALVAR AGENDAMENTO
          </Text>
        </TouchableOpacity>
      </ScrollView>

      <Modal
        visible={modalClientes}
        transparent
        animationType="fade"
        onRequestClose={() => setModalClientes(false)}
      >
        <View style={styles.modalFundo}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitulo}>
                Selecionar cliente
              </Text>

              <TouchableOpacity
                onPress={() => setModalClientes(false)}
              >
                <Ionicons
                  name="close"
                  size={24}
                  color="#334155"
                />
              </TouchableOpacity>
            </View>

            {clientes.map((cliente) => (
              <TouchableOpacity
                key={cliente.id}
                style={styles.opcao}
                onPress={() =>
                  selecionarCliente(cliente)
                }
              >
                <View style={styles.avatar}>
                  <Text style={styles.avatarTexto}>
                    {cliente.nome
                      .charAt(0)
                      .toUpperCase()}
                  </Text>
                </View>

                <View style={styles.opcaoTexto}>
                  <Text style={styles.opcaoTitulo}>
                    {cliente.nome}
                  </Text>

                  <Text style={styles.opcaoSubtitulo}>
                    {cliente.telefone}
                  </Text>
                </View>

                <Ionicons
                  name="chevron-forward"
                  size={20}
                  color="#94A3B8"
                />
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </Modal>

      <Modal
        visible={modalVeiculos}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVeiculos(false)}
      >
        <View style={styles.modalFundo}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitulo}>
                Selecionar veículo
              </Text>

              <TouchableOpacity
                onPress={() => setModalVeiculos(false)}
              >
                <Ionicons
                  name="close"
                  size={24}
                  color="#334155"
                />
              </TouchableOpacity>
            </View>

            {veiculosDoCliente.map((veiculo) => (
              <TouchableOpacity
                key={veiculo.id}
                style={styles.opcao}
                onPress={() => {
                  setVeiculoSelecionado(veiculo);
                  setModalVeiculos(false);
                }}
              >
                <View style={styles.avatar}>
                  <Ionicons
                    name="car-sport"
                    size={21}
                    color="#087EA4"
                  />
                </View>

                <View style={styles.opcaoTexto}>
                  <Text style={styles.opcaoTitulo}>
                    {veiculo.marca} {veiculo.modelo}
                  </Text>

                  <Text style={styles.opcaoSubtitulo}>
                    {veiculo.placa}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </Modal>

      <Modal
        visible={modalStatus}
        transparent
        animationType="fade"
        onRequestClose={() => setModalStatus(false)}
      >
        <View style={styles.modalFundo}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitulo}>
                Status
              </Text>

              <TouchableOpacity
                onPress={() => setModalStatus(false)}
              >
                <Ionicons
                  name="close"
                  size={24}
                  color="#334155"
                />
              </TouchableOpacity>
            </View>

            {[
              'Agendado',
              'Confirmado',
              'Concluído',
              'Cancelado',
            ].map((item) => (
              <TouchableOpacity
                key={item}
                style={styles.statusOpcao}
                onPress={() => {
                  setStatus(
                    item as
                      | 'Agendado'
                      | 'Confirmado'
                      | 'Concluído'
                      | 'Cancelado'
                  );
                  setModalStatus(false);
                }}
              >
                <Text style={styles.statusTexto}>
                  {item}
                </Text>

                {status === item && (
                  <Ionicons
                    name="checkmark-circle"
                    size={21}
                    color="#087EA4"
                  />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

type CampoProps = {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  icon: keyof typeof Ionicons.glyphMap;
};

function Campo({
  label,
  placeholder,
  value,
  onChangeText,
  icon,
}: CampoProps) {
  return (
    <View style={styles.campo}>
      <Text style={styles.label}>{label}</Text>

      <View style={styles.inputContainer}>
        <Ionicons
          name={icon}
          size={20}
          color="#64748B"
        />

        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor="#94A3B8"
          value={value}
          onChangeText={onChangeText}
        />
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

  secaoTitulo: {
    color: '#0F172A',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 12,
    marginTop: 8,
  },

  seletor: {
    minHeight: 64,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    marginBottom: 15,
  },

  seletorDesabilitado: {
    opacity: 0.45,
  },

  seletorIcone: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#E5F6FC',
    alignItems: 'center',
    justifyContent: 'center',
  },

  seletorTexto: {
    flex: 1,
    marginLeft: 12,
  },

  seletorLabel: {
    color: '#64748B',
    fontSize: 10,
    marginBottom: 3,
  },

  seletorValor: {
    color: '#0F172A',
    fontSize: 13,
    fontWeight: '700',
  },

  placeholder: {
    color: '#94A3B8',
    fontWeight: '500',
  },

  campo: {
    marginBottom: 15,
  },

  label: {
    color: '#334155',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 7,
  },

  inputContainer: {
    height: 53,
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  input: {
    flex: 1,
    marginLeft: 10,
    color: '#0F172A',
    fontSize: 14,
  },

  textAreaContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 13,
    marginBottom: 20,
  },

  textArea: {
    minHeight: 100,
    color: '#0F172A',
    fontSize: 14,
  },

  botaoSalvar: {
    height: 56,
    backgroundColor: '#087EA4',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 9,
  },

  botaoSalvarTexto: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },

  modalFundo: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    padding: 22,
  },

  modalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 18,
    maxHeight: '72%',
  },

  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },

  modalTitulo: {
    color: '#0F172A',
    fontSize: 18,
    fontWeight: '800',
  },

  opcao: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },

  avatar: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: '#E5F6FC',
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarTexto: {
    color: '#087EA4',
    fontWeight: '800',
    fontSize: 17,
  },

  opcaoTexto: {
    flex: 1,
    marginLeft: 11,
  },

  opcaoTitulo: {
    color: '#0F172A',
    fontWeight: '700',
    fontSize: 13,
  },

  opcaoSubtitulo: {
    color: '#64748B',
    fontSize: 10,
    marginTop: 3,
  },

  statusOpcao: {
    minHeight: 48,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  statusTexto: {
    color: '#334155',
    fontSize: 13,
    fontWeight: '700',
  },
});