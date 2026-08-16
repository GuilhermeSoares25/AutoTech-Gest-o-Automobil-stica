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
  atualizarCliente,
  buscarClientes,
  Cliente,
} from '../services/clientesStorage';

export default function EditarClienteScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [clienteOriginal, setClienteOriginal] =
    useState<Cliente | null>(null);

  const [nome, setNome] = useState('');
  const [cpfCnpj, setCpfCnpj] = useState('');
  const [telefone, setTelefone] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [endereco, setEndereco] = useState('');
  const [cidade, setCidade] = useState('');
  const [observacoes, setObservacoes] = useState('');

  useEffect(() => {
    async function carregarCliente() {
      const clientes = await buscarClientes();

      const encontrado = clientes.find(
        (item) => item.id === id
      );

      if (!encontrado) {
        return;
      }

      setClienteOriginal(encontrado);

      setNome(encontrado.nome);
      setCpfCnpj(encontrado.cpfCnpj);
      setTelefone(encontrado.telefone);
      setWhatsapp(encontrado.whatsapp);
      setEmail(encontrado.email);
      setEndereco(encontrado.endereco);
      setCidade(encontrado.cidade);
      setObservacoes(encontrado.observacoes);
    }

    carregarCliente();
  }, [id]);

  async function salvarAlteracoes() {
    if (!clienteOriginal) {
      return;
    }

    if (!nome.trim()) {
      Alert.alert(
        'Atenção',
        'Informe o nome do cliente.'
      );
      return;
    }

    if (!telefone.trim()) {
      Alert.alert(
        'Atenção',
        'Informe o telefone do cliente.'
      );
      return;
    }

    try {
      const clienteAtualizado: Cliente = {
        ...clienteOriginal,
        nome: nome.trim(),
        cpfCnpj: cpfCnpj.trim(),
        telefone: telefone.trim(),
        whatsapp: whatsapp.trim(),
        email: email.trim(),
        endereco: endereco.trim(),
        cidade: cidade.trim(),
        observacoes: observacoes.trim(),
      };

      await atualizarCliente(clienteAtualizado);

      Alert.alert(
        'Cliente atualizado',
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
        'Não foi possível atualizar o cliente.'
      );
    }
  }

  if (!clienteOriginal) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.carregando}>
          <Text style={styles.carregandoTexto}>
            Carregando cliente...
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
            Editar Cliente
          </Text>

          <Text style={styles.headerSubtitulo}>
            Atualize os dados cadastrais
          </Text>
        </View>
      </View>

      <ScrollView
        style={styles.conteudo}
        contentContainerStyle={styles.scrollConteudo}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.secaoTitulo}>
          Dados pessoais
        </Text>

        <Campo
          label="Nome completo *"
          value={nome}
          onChangeText={setNome}
          icon="person-outline"
        />

        <Campo
          label="CPF / CNPJ"
          value={cpfCnpj}
          onChangeText={setCpfCnpj}
          icon="card-outline"
        />

        <Campo
          label="Telefone *"
          value={telefone}
          onChangeText={setTelefone}
          icon="call-outline"
          keyboardType="phone-pad"
        />

        <Campo
          label="WhatsApp"
          value={whatsapp}
          onChangeText={setWhatsapp}
          icon="logo-whatsapp"
          keyboardType="phone-pad"
        />

        <Campo
          label="E-mail"
          value={email}
          onChangeText={setEmail}
          icon="mail-outline"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.secaoTitulo}>
          Endereço
        </Text>

        <Campo
          label="Endereço"
          value={endereco}
          onChangeText={setEndereco}
          icon="location-outline"
        />

        <Campo
          label="Cidade"
          value={cidade}
          onChangeText={setCidade}
          icon="business-outline"
        />

        <Text style={styles.secaoTitulo}>
          Observações
        </Text>

        <View style={styles.textAreaContainer}>
          <TextInput
            style={styles.textArea}
            value={observacoes}
            onChangeText={setObservacoes}
            placeholder="Observações"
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
  keyboardType?:
    | 'default'
    | 'phone-pad'
    | 'email-address';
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
  keyboardType = 'default',
  autoCapitalize = 'sentences',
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