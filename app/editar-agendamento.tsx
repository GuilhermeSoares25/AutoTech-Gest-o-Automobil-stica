import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  Alert,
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
  Agendamento,
  atualizarAgendamento,
  buscarAgendamentos,
} from '../services/agendamentosStorage';

const STATUS: Agendamento['status'][] = [
  'Agendado',
  'Confirmado',
  'Concluído',
  'Cancelado',
];

export default function EditarAgendamentoScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [agendamentoOriginal, setAgendamentoOriginal] =
    useState<Agendamento | null>(null);

  const [data, setData] = useState('');
  const [horario, setHorario] = useState('');
  const [servico, setServico] = useState('');
  const [observacoes, setObservacoes] = useState('');
  const [status, setStatus] =
    useState<Agendamento['status']>('Agendado');

  useEffect(() => {
    async function carregarAgendamento() {
      const agendamentos = await buscarAgendamentos();

      const encontrado = agendamentos.find(
        (item) => item.id === id
      );

      if (!encontrado) {
        Alert.alert(
          'Agendamento não encontrado',
          'Não foi possível localizar este agendamento.',
          [
            {
              text: 'OK',
              onPress: () => router.back(),
            },
          ]
        );
        return;
      }

      setAgendamentoOriginal(encontrado);

      setData(encontrado.data || '');
      setHorario(encontrado.horario || '');
      setServico(encontrado.servico || '');
      setObservacoes(encontrado.observacoes || '');
      setStatus(encontrado.status);
    }

    carregarAgendamento();
  }, [id]);

  async function salvarAlteracoes() {
    if (!agendamentoOriginal) return;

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

    if (!servico.trim()) {
      Alert.alert(
        'Atenção',
        'Informe o serviço ou problema.'
      );
      return;
    }

    try {
      const agendamentoAtualizado: Agendamento = {
        ...agendamentoOriginal,
        data: data.trim(),
        horario: horario.trim(),
        servico: servico.trim(),
        observacoes: observacoes.trim(),
        status,
      };

      await atualizarAgendamento(agendamentoAtualizado);

      Alert.alert(
        'Agendamento atualizado',
        'As alterações foram salvas com sucesso.',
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
        'Não foi possível atualizar o agendamento.'
      );
    }
  }

  if (!agendamentoOriginal) {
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
            Editar Agendamento
          </Text>

          <Text style={styles.headerSubtitulo}>
            Atualize os dados do atendimento
          </Text>
        </View>
      </View>

      <ScrollView
        style={styles.conteudo}
        contentContainerStyle={styles.scrollConteudo}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.resumoCard}>
          <Text style={styles.resumoLabel}>
            Cliente
          </Text>

          <Text style={styles.resumoValor}>
            {agendamentoOriginal.cliente}
          </Text>

          <Text style={styles.resumoLabel}>
            Veículo
          </Text>

          <Text style={styles.resumoValor}>
            {agendamentoOriginal.veiculo} • {agendamentoOriginal.placa}
          </Text>
        </View>

        <Text style={styles.secaoTitulo}>
          Data e horário
        </Text>

        <Campo
          label="Data"
          value={data}
          onChangeText={setData}
          placeholder="Ex.: 20/08/2026"
          icon="calendar-outline"
        />

        <Campo
          label="Horário"
          value={horario}
          onChangeText={setHorario}
          placeholder="Ex.: 14:30"
          icon="time-outline"
        />

        <Text style={styles.secaoTitulo}>
          Serviço
        </Text>

        <Campo
          label="Serviço / problema"
          value={servico}
          onChangeText={setServico}
          placeholder="Ex.: Revisão preventiva"
          icon="construct-outline"
        />

        <Text style={styles.secaoTitulo}>
          Status
        </Text>

        <View style={styles.statusLista}>
          {STATUS.map((item) => {
            const ativo = status === item;

            return (
              <TouchableOpacity
                key={item}
                style={[
                  styles.statusBotao,
                  ativo && styles.statusBotaoAtivo,
                ]}
                onPress={() => setStatus(item)}
              >
                <Text
                  style={[
                    styles.statusBotaoTexto,
                    ativo && styles.statusBotaoTextoAtivo,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.secaoTitulo}>
          Observações
        </Text>

        <View style={styles.textAreaContainer}>
          <TextInput
            style={styles.textArea}
            value={observacoes}
            onChangeText={setObservacoes}
            placeholder="Observações adicionais"
            placeholderTextColor="#94A3B8"
            multiline
            textAlignVertical="top"
          />
        </View>

        <TouchableOpacity
          style={styles.botaoSalvar}
          onPress={salvarAlteracoes}
        >
          <Ionicons
            name="save-outline"
            size={21}
            color="#FFFFFF"
          />

          <Text style={styles.botaoSalvarTexto}>
            SALVAR ALTERAÇÕES
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

type CampoProps = {
  label: string;
  value: string;
  onChangeText: (texto: string) => void;
  placeholder: string;
  icon: keyof typeof Ionicons.glyphMap;
};

function Campo({
  label,
  value,
  onChangeText,
  placeholder,
  icon,
}: CampoProps) {
  return (
    <View style={styles.campo}>
      <Text style={styles.label}>
        {label}
      </Text>

      <View style={styles.inputContainer}>
        <Ionicons
          name={icon}
          size={20}
          color="#64748B"
        />

        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#94A3B8"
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

  resumoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  resumoLabel: {
    color: '#64748B',
    fontSize: 10,
    marginTop: 5,
  },

  resumoValor: {
    color: '#0F172A',
    fontSize: 14,
    fontWeight: '700',
    marginTop: 3,
  },

  secaoTitulo: {
    color: '#0F172A',
    fontSize: 16,
    fontWeight: '800',
    marginTop: 7,
    marginBottom: 12,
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

  statusLista: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 18,
  },

  statusBotao: {
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },

  statusBotaoAtivo: {
    backgroundColor: '#087EA4',
    borderColor: '#087EA4',
  },

  statusBotaoTexto: {
    color: '#64748B',
    fontSize: 11,
    fontWeight: '700',
  },

  statusBotaoTextoAtivo: {
    color: '#FFFFFF',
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },

  botaoSalvarTexto: {
    color: '#FFFFFF',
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