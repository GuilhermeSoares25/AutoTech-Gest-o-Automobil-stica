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
  atualizarVeiculo,
  buscarVeiculos,
  Veiculo,
} from '../services/veiculosStorage';

export default function EditarVeiculoScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [veiculoOriginal, setVeiculoOriginal] =
    useState<Veiculo | null>(null);

  const [marca, setMarca] = useState('');
  const [modelo, setModelo] = useState('');
  const [ano, setAno] = useState('');
  const [placa, setPlaca] = useState('');
  const [cor, setCor] = useState('');
  const [quilometragem, setQuilometragem] = useState('');
  const [combustivel, setCombustivel] = useState('');
  const [observacoes, setObservacoes] = useState('');

  useEffect(() => {
    async function carregarVeiculo() {
      const veiculos = await buscarVeiculos();

      const encontrado = veiculos.find(
        (item) => item.id === id
      );

      if (!encontrado) {
        Alert.alert(
          'Veículo não encontrado',
          'Não foi possível localizar este veículo.',
          [
            {
              text: 'OK',
              onPress: () => router.back(),
            },
          ]
        );
        return;
      }

      setVeiculoOriginal(encontrado);

      setMarca(encontrado.marca || '');
      setModelo(encontrado.modelo || '');
      setAno(encontrado.ano || '');
      setPlaca(encontrado.placa || '');
      setCor(encontrado.cor || '');
      setQuilometragem(encontrado.quilometragem || '');
      setCombustivel(encontrado.combustivel || '');
      setObservacoes(encontrado.observacoes || '');
    }

    carregarVeiculo();
  }, [id]);

  async function salvarAlteracoes() {
    if (!veiculoOriginal) return;

    if (!marca.trim()) {
      Alert.alert('Atenção', 'Informe a marca do veículo.');
      return;
    }

    if (!modelo.trim()) {
      Alert.alert('Atenção', 'Informe o modelo do veículo.');
      return;
    }

    if (!placa.trim()) {
      Alert.alert('Atenção', 'Informe a placa do veículo.');
      return;
    }

    try {
      const veiculoAtualizado: Veiculo = {
        ...veiculoOriginal,

        // Mantemos o vínculo original com o cliente.
        clienteId: veiculoOriginal.clienteId,
        clienteNome: veiculoOriginal.clienteNome,

        marca: marca.trim(),
        modelo: modelo.trim(),
        ano: ano.trim(),
        placa: placa.trim().toUpperCase(),
        cor: cor.trim(),
        quilometragem: quilometragem.trim(),
        combustivel: combustivel.trim(),
        observacoes: observacoes.trim(),
      };

      await atualizarVeiculo(veiculoAtualizado);

      Alert.alert(
        'Veículo atualizado',
        'As alterações foram salvas com sucesso.',
        [
          {
            text: 'OK',
            onPress: () => router.back(),
          },
        ]
      );
    } catch (error) {
      console.error('Erro ao atualizar veículo:', error);

      Alert.alert(
        'Erro',
        'Não foi possível atualizar o veículo.'
      );
    }
  }

  if (!veiculoOriginal) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.carregando}>
          <Text style={styles.carregandoTexto}>
            Carregando veículo...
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
            Editar Veículo
          </Text>

          <Text style={styles.headerSubtitulo}>
            Atualize os dados do veículo
          </Text>
        </View>
      </View>

      <ScrollView
        style={styles.conteudo}
        contentContainerStyle={styles.scrollConteudo}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.secaoTitulo}>
          Proprietário
        </Text>

        <View style={styles.proprietarioCard}>
          <View style={styles.proprietarioIcone}>
            <Ionicons
              name="person-outline"
              size={21}
              color="#087EA4"
            />
          </View>

          <View style={styles.proprietarioInfo}>
            <Text style={styles.proprietarioLabel}>
              Cliente vinculado
            </Text>

            <Text style={styles.proprietarioNome}>
              {veiculoOriginal.clienteNome}
            </Text>
          </View>
        </View>

        <Text style={styles.secaoTitulo}>
          Dados do veículo
        </Text>

        <Campo
          label="Marca *"
          value={marca}
          onChangeText={setMarca}
          icon="business-outline"
          placeholder="Ex.: Fiat"
        />

        <Campo
          label="Modelo *"
          value={modelo}
          onChangeText={setModelo}
          icon="car-sport-outline"
          placeholder="Ex.: Palio"
        />

        <Campo
          label="Ano"
          value={ano}
          onChangeText={setAno}
          icon="calendar-outline"
          placeholder="Ex.: 2010"
          keyboardType="numeric"
        />

        <Campo
          label="Placa *"
          value={placa}
          onChangeText={(texto) =>
            setPlaca(texto.toUpperCase())
          }
          icon="card-outline"
          placeholder="Ex.: ABC1D23"
          autoCapitalize="characters"
        />

        <Campo
          label="Cor"
          value={cor}
          onChangeText={setCor}
          icon="color-palette-outline"
          placeholder="Ex.: Prata"
        />

        <Campo
          label="Quilometragem"
          value={quilometragem}
          onChangeText={setQuilometragem}
          icon="speedometer-outline"
          placeholder="Ex.: 125000"
          keyboardType="numeric"
        />

        <Campo
          label="Combustível"
          value={combustivel}
          onChangeText={setCombustivel}
          icon="water-outline"
          placeholder="Ex.: Flex"
        />

        <Text style={styles.secaoTitulo}>
          Observações
        </Text>

        <View style={styles.textAreaContainer}>
          <TextInput
            style={styles.textArea}
            value={observacoes}
            onChangeText={setObservacoes}
            placeholder="Digite observações sobre o veículo..."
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
  icon: keyof typeof Ionicons.glyphMap;
  placeholder?: string;
  keyboardType?: 'default' | 'numeric';
  autoCapitalize?:
    | 'none'
    | 'sentences'
    | 'words'
    | 'characters';
};

function Campo({
  label,
  value,
  onChangeText,
  icon,
  placeholder,
  keyboardType = 'default',
  autoCapitalize = 'sentences',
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
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#94A3B8"
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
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

  secaoTitulo: {
    color: '#0F172A',
    fontSize: 16,
    fontWeight: '800',
    marginTop: 8,
    marginBottom: 12,
  },

  proprietarioCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  proprietarioIcone: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#E5F6FC',
    alignItems: 'center',
    justifyContent: 'center',
  },

  proprietarioInfo: {
    flex: 1,
    marginLeft: 12,
  },

  proprietarioLabel: {
    color: '#64748B',
    fontSize: 10,
    fontWeight: '700',
  },

  proprietarioNome: {
    color: '#0F172A',
    fontSize: 14,
    fontWeight: '700',
    marginTop: 3,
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