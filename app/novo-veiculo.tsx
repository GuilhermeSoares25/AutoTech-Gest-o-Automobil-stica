import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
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
    salvarVeiculo,
} from '../services/veiculosStorage';

export default function NovoVeiculoScreen() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [clienteSelecionado, setClienteSelecionado] = useState<Cliente | null>(null);

  const [marca, setMarca] = useState('');
  const [modelo, setModelo] = useState('');
  const [ano, setAno] = useState('');
  const [placa, setPlaca] = useState('');
  const [cor, setCor] = useState('');
  const [quilometragem, setQuilometragem] = useState('');
  const [combustivel, setCombustivel] = useState('');
  const [observacoes, setObservacoes] = useState('');

  const [modalClientes, setModalClientes] = useState(false);

  async function carregarClientes() {
    const dados = await buscarClientes();
    setClientes(dados);
  }

  useFocusEffect(
    useCallback(() => {
      carregarClientes();
    }, [])
  );

  async function cadastrarVeiculo() {
    if (!clienteSelecionado) {
      Alert.alert('Atenção', 'Selecione o proprietário do veículo.');
      return;
    }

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
      const novoVeiculo = {
        id: Date.now().toString(),
        clienteId: clienteSelecionado.id,
        clienteNome: clienteSelecionado.nome,
        marca: marca.trim(),
        modelo: modelo.trim(),
        ano: ano.trim(),
        placa: placa.trim().toUpperCase(),
        cor: cor.trim(),
        quilometragem: quilometragem.trim(),
        combustivel: combustivel.trim(),
        observacoes: observacoes.trim(),
      };

      await salvarVeiculo(novoVeiculo);

      Alert.alert(
        'Veículo cadastrado',
        `${marca} ${modelo} foi cadastrado com sucesso.`,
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
        'Não foi possível cadastrar o veículo.'
      );
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#081C2C" />

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.voltar}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>

        <View style={styles.headerTexto}>
          <Text style={styles.headerTitulo}>Novo Veículo</Text>
          <Text style={styles.headerSubtitulo}>
            Cadastre um veículo e vincule ao cliente
          </Text>
        </View>
      </View>

      <ScrollView
        style={styles.conteudo}
        contentContainerStyle={styles.scrollConteudo}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.secaoTitulo}>Proprietário</Text>

        <TouchableOpacity
          style={styles.seletorCliente}
          onPress={() => setModalClientes(true)}
        >
          <View style={styles.seletorIcone}>
            <Ionicons
              name="person-outline"
              size={21}
              color="#087EA4"
            />
          </View>

          <View style={styles.seletorTextoArea}>
            <Text style={styles.seletorLabel}>Cliente</Text>

            <Text
              style={[
                styles.seletorValor,
                !clienteSelecionado && styles.placeholder,
              ]}
            >
              {clienteSelecionado
                ? clienteSelecionado.nome
                : 'Selecionar proprietário'}
            </Text>
          </View>

          <Ionicons
            name="chevron-down"
            size={20}
            color="#64748B"
          />
        </TouchableOpacity>

        <Text style={styles.secaoTitulo}>Dados do veículo</Text>

        <Campo
          label="Marca *"
          placeholder="Ex.: Volkswagen"
          value={marca}
          onChangeText={setMarca}
          icon="business-outline"
        />

        <Campo
          label="Modelo *"
          placeholder="Ex.: Gol"
          value={modelo}
          onChangeText={setModelo}
          icon="car-sport-outline"
        />

        <Campo
          label="Ano"
          placeholder="Ex.: 2019"
          value={ano}
          onChangeText={setAno}
          icon="calendar-outline"
          keyboardType="numeric"
        />

        <Campo
          label="Placa *"
          placeholder="ABC1D23"
          value={placa}
          onChangeText={setPlaca}
          icon="card-outline"
          autoCapitalize="characters"
        />

        <Campo
          label="Cor"
          placeholder="Ex.: Prata"
          value={cor}
          onChangeText={setCor}
          icon="color-palette-outline"
        />

        <Campo
          label="Quilometragem"
          placeholder="Ex.: 84520"
          value={quilometragem}
          onChangeText={setQuilometragem}
          icon="speedometer-outline"
          keyboardType="numeric"
        />

        <Campo
          label="Combustível"
          placeholder="Ex.: Flex"
          value={combustivel}
          onChangeText={setCombustivel}
          icon="water-outline"
        />

        <Text style={styles.secaoTitulo}>Observações</Text>

        <View style={styles.textAreaContainer}>
          <TextInput
            style={styles.textArea}
            placeholder="Informações adicionais sobre o veículo..."
            placeholderTextColor="#94A3B8"
            value={observacoes}
            onChangeText={setObservacoes}
            multiline
            textAlignVertical="top"
          />
        </View>

        <TouchableOpacity
          style={styles.botaoSalvar}
          onPress={cadastrarVeiculo}
        >
          <Ionicons
            name="checkmark-circle-outline"
            size={22}
            color="#FFFFFF"
          />

          <Text style={styles.botaoSalvarTexto}>
            SALVAR VEÍCULO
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
                Selecionar proprietário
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

            {clientes.length === 0 ? (
              <View style={styles.semClientes}>
                <Ionicons
                  name="people-outline"
                  size={42}
                  color="#CBD5E1"
                />

                <Text style={styles.semClientesTitulo}>
                  Nenhum cliente cadastrado
                </Text>

                <Text style={styles.semClientesTexto}>
                  Cadastre um cliente antes de vincular um veículo.
                </Text>
              </View>
            ) : (
              clientes.map((cliente) => (
                <TouchableOpacity
                  key={cliente.id}
                  style={styles.clienteOpcao}
                  onPress={() => {
                    setClienteSelecionado(cliente);
                    setModalClientes(false);
                  }}
                >
                  <View style={styles.avatar}>
                    <Text style={styles.avatarTexto}>
                      {cliente.nome.charAt(0).toUpperCase()}
                    </Text>
                  </View>

                  <View style={styles.clienteInfo}>
                    <Text style={styles.clienteNome}>
                      {cliente.nome}
                    </Text>

                    <Text style={styles.clienteTelefone}>
                      {cliente.telefone}
                    </Text>
                  </View>

                  <Ionicons
                    name="chevron-forward"
                    size={20}
                    color="#94A3B8"
                  />
                </TouchableOpacity>
              ))
            )}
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
  keyboardType?: 'default' | 'numeric';
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
};

function Campo({
  label,
  placeholder,
  value,
  onChangeText,
  icon,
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
          placeholder={placeholder}
          placeholderTextColor="#94A3B8"
          value={value}
          onChangeText={onChangeText}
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
    flex: 1,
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

  seletorCliente: {
    minHeight: 66,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    marginBottom: 18,
  },

  seletorIcone: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#E5F6FC',
    alignItems: 'center',
    justifyContent: 'center',
  },

  seletorTextoArea: {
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
    fontSize: 14,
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
    maxHeight: '70%',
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

  clienteOpcao: {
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

  clienteInfo: {
    flex: 1,
    marginLeft: 11,
  },

  clienteNome: {
    color: '#0F172A',
    fontWeight: '700',
    fontSize: 13,
  },

  clienteTelefone: {
    color: '#64748B',
    fontSize: 10,
    marginTop: 3,
  },

  semClientes: {
    alignItems: 'center',
    paddingVertical: 35,
  },

  semClientesTitulo: {
    color: '#334155',
    fontWeight: '700',
    marginTop: 10,
  },

  semClientesTexto: {
    color: '#94A3B8',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 5,
  },
});