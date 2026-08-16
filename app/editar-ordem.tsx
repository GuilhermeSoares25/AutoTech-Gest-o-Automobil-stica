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
  atualizarOrdem,
  buscarOrdens,
  OrdemServico,
} from '../services/ordensStorage';

export default function EditarOrdemScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [ordemOriginal, setOrdemOriginal] =
    useState<OrdemServico | null>(null);

  const [descricao, setDescricao] = useState('');
  const [observacoes, setObservacoes] = useState('');
  const [quilometragemEntrada, setQuilometragemEntrada] = useState('');
  const [maoDeObra, setMaoDeObra] = useState('');
  const [desconto, setDesconto] = useState('');
  const [data, setData] = useState('');

  useEffect(() => {
    async function carregarOrdem() {
      const ordens = await buscarOrdens();

      const encontrada = ordens.find(
        (item) => item.id === id
      );

      if (!encontrada) {
        Alert.alert(
          'Ordem não encontrada',
          'Não foi possível localizar esta ordem de serviço.',
          [
            {
              text: 'OK',
              onPress: () => router.back(),
            },
          ]
        );
        return;
      }

      setOrdemOriginal(encontrada);

      setDescricao(encontrada.descricao || '');
      setObservacoes(encontrada.observacoes || '');
      setQuilometragemEntrada(
        encontrada.quilometragemEntrada || ''
      );
      setMaoDeObra(
        String(encontrada.maoDeObra || '')
      );
      setDesconto(
        String(encontrada.desconto || '')
      );
      setData(encontrada.data || '');
    }

    carregarOrdem();
  }, [id]);

  function converterValor(valorTexto: string) {
    const numero = Number(
      valorTexto
        .replace(/\./g, '')
        .replace(',', '.')
    );

    return Number.isNaN(numero) ? 0 : numero;
  }

  async function salvarAlteracoes() {
    if (!ordemOriginal) return;

    try {
      const subtotalServicos =
        ordemOriginal.servicos?.reduce(
          (total, item) =>
            total +
            item.quantidade * item.valorUnitario,
          0
        ) || 0;

      const subtotalPecas =
        ordemOriginal.pecas?.reduce(
          (total, item) =>
            total +
            item.quantidade * item.valorUnitario,
          0
        ) || 0;

      const valorMaoDeObra =
        converterValor(maoDeObra);

      const valorDesconto =
        converterValor(desconto);

      const novoTotal = Math.max(
        0,
        subtotalServicos +
          subtotalPecas +
          valorMaoDeObra -
          valorDesconto
      );

      const ordemAtualizada: OrdemServico = {
        ...ordemOriginal,
        descricao: descricao.trim(),
        observacoes: observacoes.trim(),
        quilometragemEntrada:
          quilometragemEntrada.trim(),
        maoDeObra: valorMaoDeObra,
        desconto: valorDesconto,
        data: data.trim(),
        dataEntrada:
          ordemOriginal.dataEntrada ||
          data.trim(),
        valor: novoTotal,
      };

      await atualizarOrdem(ordemAtualizada);

      Alert.alert(
        'Ordem atualizada',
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
        'Não foi possível atualizar a ordem de serviço.'
      );
    }
  }

  if (!ordemOriginal) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.carregando}>
          <Text style={styles.carregandoTexto}>
            Carregando ordem...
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
            Editar Ordem
          </Text>

          <Text style={styles.headerSubtitulo}>
            Atualize os dados da OS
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
            {ordemOriginal.cliente}
          </Text>

          <Text style={styles.resumoLabel}>
            Veículo
          </Text>

          <Text style={styles.resumoValor}>
            {ordemOriginal.veiculo} • {ordemOriginal.placa}
          </Text>
        </View>

        <Text style={styles.secaoTitulo}>
          Dados da ordem
        </Text>

        <Campo
          label="Data"
          value={data}
          onChangeText={setData}
          placeholder="Ex.: 15/08/2026"
          icon="calendar-outline"
        />

        <Campo
          label="Quilometragem de entrada"
          value={quilometragemEntrada}
          onChangeText={setQuilometragemEntrada}
          placeholder="Ex.: 125000"
          icon="speedometer-outline"
          keyboardType="numeric"
        />

        <Campo
          label="Mão de obra"
          value={maoDeObra}
          onChangeText={setMaoDeObra}
          placeholder="Ex.: 150,00"
          icon="hammer-outline"
          keyboardType="decimal-pad"
        />

        <Campo
          label="Desconto"
          value={desconto}
          onChangeText={setDesconto}
          placeholder="Ex.: 20,00"
          icon="pricetag-outline"
          keyboardType="decimal-pad"
        />

        <Text style={styles.label}>
          Descrição
        </Text>

        <View style={styles.textAreaContainer}>
          <TextInput
            style={styles.textArea}
            value={descricao}
            onChangeText={setDescricao}
            placeholder="Descrição do serviço"
            placeholderTextColor="#94A3B8"
            multiline
            textAlignVertical="top"
          />
        </View>

        <Text style={styles.label}>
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
  keyboardType?: 'default' | 'numeric' | 'decimal-pad';
};

function Campo({
  label,
  value,
  onChangeText,
  placeholder,
  icon,
  keyboardType = 'default',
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
          keyboardType={keyboardType}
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

  resumoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
  },

  resumoLabel: {
    color: '#64748B',
    fontSize: 10,
    marginTop: 6,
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

  textAreaContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 13,
    marginBottom: 18,
  },

  textArea: {
    minHeight: 95,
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