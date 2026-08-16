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
  ItemPeca,
  ItemServico,
  salvarOrdem,
} from '../services/ordensStorage';

export default function NovaOrdemScreen() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [veiculos, setVeiculos] = useState<Veiculo[]>([]);

  const [clienteSelecionado, setClienteSelecionado] =
    useState<Cliente | null>(null);

  const [veiculoSelecionado, setVeiculoSelecionado] =
    useState<Veiculo | null>(null);

  const [descricao, setDescricao] = useState('');
const [data, setData] = useState('');

const [servicos, setServicos] = useState<ItemServico[]>([]);
const [pecas, setPecas] = useState<ItemPeca[]>([]);

const [novoServicoDescricao, setNovoServicoDescricao] = useState('');
const [novoServicoQuantidade, setNovoServicoQuantidade] = useState('1');
const [novoServicoValor, setNovoServicoValor] = useState('');

const [novaPecaDescricao, setNovaPecaDescricao] = useState('');
const [novaPecaQuantidade, setNovaPecaQuantidade] = useState('1');
const [novaPecaValor, setNovaPecaValor] = useState('');

const [maoDeObra, setMaoDeObra] = useState('');
const [desconto, setDesconto] = useState('');
const [observacoes] = useState('');const [quilometragemEntrada, setQuilometragemEntrada] = useState('');
  const [status, setStatus] = useState<
    'Agendado' | 'Aguardando' | 'Em execução' | 'Concluído'
  >('Aguardando');

  const [modalClientes, setModalClientes] = useState(false);
  const [modalVeiculos, setModalVeiculos] = useState(false);
  const [modalStatus, setModalStatus] = useState(false);
function converterValor(valorTexto: string) {
  const numero = Number(
    valorTexto
      .replace(/\./g, '')
      .replace(',', '.')
  );

  return Number.isNaN(numero) ? 0 : numero;
}

function adicionarServico() {
  if (!novoServicoDescricao.trim()) {
    Alert.alert(
      'Atenção',
      'Informe a descrição do serviço.'
    );
    return;
  }

  const quantidade = Number(novoServicoQuantidade) || 1;
  const valorUnitario = converterValor(novoServicoValor);

  if (valorUnitario <= 0) {
    Alert.alert(
      'Atenção',
      'Informe o valor do serviço.'
    );
    return;
  }

  const novoServico: ItemServico = {
    id: Date.now().toString(),
    descricao: novoServicoDescricao.trim(),
    quantidade,
    valorUnitario,
  };

  setServicos((listaAtual) => [
    ...listaAtual,
    novoServico,
  ]);

  setNovoServicoDescricao('');
  setNovoServicoQuantidade('1');
  setNovoServicoValor('');
}

function removerServico(id: string) {
  setServicos((listaAtual) =>
    listaAtual.filter((item) => item.id !== id)
  );
}

function adicionarPeca() {
  if (!novaPecaDescricao.trim()) {
    Alert.alert(
      'Atenção',
      'Informe a descrição da peça.'
    );
    return;
  }

  const quantidade = Number(novaPecaQuantidade) || 1;
  const valorUnitario = converterValor(novaPecaValor);

  if (valorUnitario <= 0) {
    Alert.alert(
      'Atenção',
      'Informe o valor da peça.'
    );
    return;
  }

  const novaPeca: ItemPeca = {
    id: Date.now().toString(),
    descricao: novaPecaDescricao.trim(),
    quantidade,
    valorUnitario,
  };

  setPecas((listaAtual) => [
    ...listaAtual,
    novaPeca,
  ]);

  setNovaPecaDescricao('');
  setNovaPecaQuantidade('1');
  setNovaPecaValor('');
}

function removerPeca(id: string) {
  setPecas((listaAtual) =>
    listaAtual.filter((item) => item.id !== id)
  );
}
const subtotalServicos = servicos.reduce(
  (total, item) =>
    total + item.quantidade * item.valorUnitario,
  0
);

const subtotalPecas = pecas.reduce(
  (total, item) =>
    total + item.quantidade * item.valorUnitario,
  0
);

const valorMaoDeObra = converterValor(maoDeObra);
const valorDesconto = converterValor(desconto);

const valorTotal = Math.max(
  0,
  subtotalServicos +
    subtotalPecas +
    valorMaoDeObra -
    valorDesconto
);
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

  async function cadastrarOrdem() {
  if (!clienteSelecionado) {
    Alert.alert(
      'Atenção',
      'Selecione o cliente da ordem de serviço.'
    );
    return;
  }

  if (!veiculoSelecionado) {
    Alert.alert(
      'Atenção',
      'Selecione o veículo da ordem de serviço.'
    );
    return;
  }

  if (servicos.length === 0) {
    Alert.alert(
      'Atenção',
      'Adicione pelo menos um serviço à ordem.'
    );
    return;
  }

  try {
    const servicoResumo = servicos
      .map((item) => item.descricao)
      .join(', ');

    const novaOrdem = {
      id: Date.now().toString(),

      cliente: clienteSelecionado.nome,

      veiculo:
        `${veiculoSelecionado.marca} ${veiculoSelecionado.modelo}`,

      placa: veiculoSelecionado.placa,

      // Campos antigos mantidos para compatibilidade
      servico: servicoResumo,
      descricao: descricao.trim(),
      valor: valorTotal,

      data:
        data.trim() ||
        new Date().toLocaleDateString('pt-BR'),

      status,

      // Novos campos
      servicos,
      pecas,
      maoDeObra: valorMaoDeObra,
      desconto: valorDesconto,
      observacoes: observacoes.trim(),
      quilometragemEntrada: quilometragemEntrada.trim(),

      dataEntrada:
        data.trim() ||
        new Date().toLocaleDateString('pt-BR'),

      dataConclusao:
        status === 'Concluído'
          ? new Date().toLocaleDateString('pt-BR')
          : '',
    };

    await salvarOrdem(novaOrdem);

    Alert.alert(
      'Ordem cadastrada',
      'A ordem de serviço foi salva com sucesso.',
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
      'Não foi possível salvar a ordem de serviço.'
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
            Nova Ordem
          </Text>

          <Text style={styles.headerSubtitulo}>
            Cadastre uma ordem de serviço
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
          Dados da ordem
        </Text>
<Text style={styles.secaoTitulo}>
  Serviços
</Text>

<Campo
  label="Descrição do serviço"
  placeholder="Ex.: Troca de óleo"
  value={novoServicoDescricao}
  onChangeText={setNovoServicoDescricao}
  icon="construct-outline"
/>

<Campo
  label="Quantidade"
  placeholder="Ex.: 1"
  value={novoServicoQuantidade}
  onChangeText={setNovoServicoQuantidade}
  icon="layers-outline"
  keyboardType="numeric"
/>

<Campo
  label="Valor unitário"
  placeholder="Ex.: 80,00"
  value={novoServicoValor}
  onChangeText={setNovoServicoValor}
  icon="cash-outline"
  keyboardType="decimal-pad"
/>

<TouchableOpacity
  style={styles.botaoAdicionar}
  onPress={adicionarServico}
>
  <Ionicons
    name="add-circle-outline"
    size={20}
    color="#FFFFFF"
  />

  <Text style={styles.botaoAdicionarTexto}>
    ADICIONAR SERVIÇO
  </Text>
</TouchableOpacity>

{servicos.map((item) => (
  <View key={item.id} style={styles.itemCard}>
    <View style={styles.itemInfo}>
      <Text style={styles.itemTitulo}>
        {item.descricao}
      </Text>

      <Text style={styles.itemSubtitulo}>
        {item.quantidade} x R$ {item.valorUnitario
          .toFixed(2)
          .replace('.', ',')}
      </Text>
    </View>

    <Text style={styles.itemTotal}>
      R$ {(item.quantidade * item.valorUnitario)
        .toFixed(2)
        .replace('.', ',')}
    </Text>

    <TouchableOpacity
      onPress={() => removerServico(item.id)}
    >
      <Ionicons
        name="trash-outline"
        size={20}
        color="#DC2626"
      />
    </TouchableOpacity>
  </View>
))}

<Text style={styles.secaoTitulo}>
  Peças e materiais
</Text>

<Campo
  label="Descrição da peça"
  placeholder="Ex.: Filtro de óleo"
  value={novaPecaDescricao}
  onChangeText={setNovaPecaDescricao}
  icon="cube-outline"
/>

<Campo
  label="Quantidade"
  placeholder="Ex.: 1"
  value={novaPecaQuantidade}
  onChangeText={setNovaPecaQuantidade}
  icon="layers-outline"
  keyboardType="numeric"
/>

<Campo
  label="Valor unitário"
  placeholder="Ex.: 35,00"
  value={novaPecaValor}
  onChangeText={setNovaPecaValor}
  icon="cash-outline"
  keyboardType="decimal-pad"
/>

<TouchableOpacity
  style={styles.botaoAdicionar}
  onPress={adicionarPeca}
>
  <Ionicons
    name="add-circle-outline"
    size={20}
    color="#FFFFFF"
  />

  <Text style={styles.botaoAdicionarTexto}>
    ADICIONAR PEÇA
  </Text>
</TouchableOpacity>

{pecas.map((item) => (
  <View key={item.id} style={styles.itemCard}>
    <View style={styles.itemInfo}>
      <Text style={styles.itemTitulo}>
        {item.descricao}
      </Text>

      <Text style={styles.itemSubtitulo}>
        {item.quantidade} x R$ {item.valorUnitario
          .toFixed(2)
          .replace('.', ',')}
      </Text>
    </View>

    <Text style={styles.itemTotal}>
      R$ {(item.quantidade * item.valorUnitario)
        .toFixed(2)
        .replace('.', ',')}
    </Text>

    <TouchableOpacity
      onPress={() => removerPeca(item.id)}
    >
      <Ionicons
        name="trash-outline"
        size={20}
        color="#DC2626"
      />
    </TouchableOpacity>
  </View>
))}

<Text style={styles.secaoTitulo}>
  Valores
</Text>

<Campo
  label="Mão de obra"
  placeholder="Ex.: 150,00"
  value={maoDeObra}
  onChangeText={setMaoDeObra}
  icon="hammer-outline"
  keyboardType="decimal-pad"
/>

<Campo
  label="Desconto"
  placeholder="Ex.: 20,00"
  value={desconto}
  onChangeText={setDesconto}
  icon="pricetag-outline"
  keyboardType="decimal-pad"
/>

<Campo
  label="Quilometragem de entrada"
  placeholder="Ex.: 125000"
  value={quilometragemEntrada}
  onChangeText={setQuilometragemEntrada}
  icon="speedometer-outline"
  keyboardType="numeric"
/>

<View style={styles.totalCard}>
  <Text style={styles.totalLabel}>
    Total da ordem
  </Text>

  <Text style={styles.totalValor}>
    R$ {valorTotal.toFixed(2).replace('.', ',')}
  </Text>
</View>
        
<Campo
  label="Data"
  placeholder="Ex.: 15/08/2026"
  value={data}
  onChangeText={setData}
  icon="calendar-outline"
/>
        <Text style={styles.label}>Status</Text>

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
          Descrição / observações
        </Text>

        <View style={styles.textAreaContainer}>
          <TextInput
            style={styles.textArea}
            placeholder="Descreva diagnóstico, observações ou detalhes do serviço..."
            placeholderTextColor="#94A3B8"
            value={descricao}
            onChangeText={setDescricao}
            multiline
            textAlignVertical="top"
          />
        </View>

        <TouchableOpacity
          style={styles.botaoSalvar}
          onPress={cadastrarOrdem}
        >
          <Ionicons
            name="checkmark-circle-outline"
            size={22}
            color="#FFFFFF"
          />

          <Text style={styles.botaoSalvarTexto}>
            SALVAR ORDEM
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

            {clientes.length === 0 ? (
              <View style={styles.vazio}>
                <Text style={styles.vazioTitulo}>
                  Nenhum cliente cadastrado
                </Text>
              </View>
            ) : (
              clientes.map((cliente) => (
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
              ))
            )}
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

            {veiculosDoCliente.length === 0 ? (
              <View style={styles.vazio}>
                <Text style={styles.vazioTitulo}>
                  Esse cliente não possui veículos
                </Text>
              </View>
            ) : (
              veiculosDoCliente.map((veiculo) => (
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
                Status da ordem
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
              'Aguardando',
              'Em execução',
              'Concluído',
            ].map((item) => (
              <TouchableOpacity
                key={item}
                style={styles.statusOpcao}
                onPress={() => {
                  setStatus(
                    item as
                      | 'Agendado'
                      | 'Aguardando'
                      | 'Em execução'
                      | 'Concluído'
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
  keyboardType?: 'default' | 'decimal-pad' | 'numeric';
};

function Campo({
  label,
  placeholder,
  value,
  onChangeText,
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
          placeholder={placeholder}
          placeholderTextColor="#94A3B8"
          value={value}
          onChangeText={onChangeText}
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
    minHeight: 105,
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

  vazio: {
    paddingVertical: 25,
    alignItems: 'center',
  },

  vazioTitulo: {
    color: '#64748B',
    fontSize: 12,
    textAlign: 'center',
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
  botaoAdicionar: {
  height: 48,
  borderRadius: 13,
  backgroundColor: '#087EA4',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
  marginBottom: 14,
},

botaoAdicionarTexto: {
  color: '#FFFFFF',
  fontSize: 11,
  fontWeight: '800',
},

itemCard: {
  backgroundColor: '#FFFFFF',
  borderRadius: 14,
  padding: 14,
  marginBottom: 9,
  flexDirection: 'row',
  alignItems: 'center',
  borderWidth: 1,
  borderColor: '#E2E8F0',
},

itemInfo: {
  flex: 1,
},

itemTitulo: {
  color: '#0F172A',
  fontSize: 13,
  fontWeight: '700',
},

itemSubtitulo: {
  color: '#64748B',
  fontSize: 10,
  marginTop: 3,
},

itemTotal: {
  color: '#0F172A',
  fontSize: 12,
  fontWeight: '800',
  marginRight: 12,
},

totalCard: {
  backgroundColor: '#081C2C',
  borderRadius: 16,
  padding: 18,
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 18,
},

totalLabel: {
  color: '#CBD5E1',
  fontSize: 12,
  fontWeight: '700',
},

totalValor: {
  color: '#FFFFFF',
  fontSize: 22,
  fontWeight: '800',
},
});