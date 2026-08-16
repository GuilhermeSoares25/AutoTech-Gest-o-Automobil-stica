import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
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
  buscarEmpresa,
  Empresa,
  salvarEmpresa,
} from '../services/empresaStorage';

export default function ConfiguracoesScreen() {
  const [nome, setNome] = useState('');
  const [documento, setDocumento] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const [endereco, setEndereco] = useState('');
  const [cidade, setCidade] = useState('');
  const [estado, setEstado] = useState('');

  useFocusEffect(
    useCallback(() => {
      async function carregarEmpresa() {
        const empresa = await buscarEmpresa();

        if (!empresa) return;

        setNome(empresa.nome || '');
        setDocumento(empresa.documento || '');
        setTelefone(empresa.telefone || '');
        setEmail(empresa.email || '');
        setEndereco(empresa.endereco || '');
        setCidade(empresa.cidade || '');
        setEstado(empresa.estado || '');
      }

      carregarEmpresa();
    }, [])
  );

  async function salvarDados() {
    if (!nome.trim()) {
      Alert.alert(
        'Atenção',
        'Informe o nome ou razão social da empresa.'
      );
      return;
    }

    try {
      const empresa: Empresa = {
        nome: nome.trim(),
        documento: documento.trim(),
        telefone: telefone.trim(),
        email: email.trim(),
        endereco: endereco.trim(),
        cidade: cidade.trim(),
        estado: estado.trim().toUpperCase(),
      };

      await salvarEmpresa(empresa);

      Alert.alert(
        'Dados salvos',
        'Os dados da empresa foram salvos com sucesso.'
      );
    } catch {
      Alert.alert(
        'Erro',
        'Não foi possível salvar os dados da empresa.'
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
            Dados da Empresa
          </Text>

          <Text style={styles.headerSubtitulo}>
            Informações usadas nas ordens e PDFs
          </Text>
        </View>
      </View>

      <ScrollView
        style={styles.conteudo}
        contentContainerStyle={styles.scrollConteudo}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.secaoTitulo}>
          Identificação
        </Text>

        <Campo
          label="Nome / Razão social *"
          value={nome}
          onChangeText={setNome}
          placeholder="Ex.: G-Tech Centro Automotivo"
          icon="business-outline"
        />

        <Campo
          label="CPF / CNPJ"
          value={documento}
          onChangeText={setDocumento}
          placeholder="Ex.: 00.000.000/0001-00"
          icon="card-outline"
        />

        <Text style={styles.secaoTitulo}>
          Contato
        </Text>

        <Campo
          label="Telefone / WhatsApp"
          value={telefone}
          onChangeText={setTelefone}
          placeholder="Ex.: (34) 99999-9999"
          icon="call-outline"
          keyboardType="phone-pad"
        />

        <Campo
          label="E-mail"
          value={email}
          onChangeText={setEmail}
          placeholder="Ex.: contato@empresa.com"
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
          placeholder="Ex.: Rua Exemplo, 123"
          icon="location-outline"
        />

        <Campo
          label="Cidade"
          value={cidade}
          onChangeText={setCidade}
          placeholder="Ex.: Uberlândia"
          icon="business-outline"
        />

        <Campo
          label="Estado"
          value={estado}
          onChangeText={(texto) =>
            setEstado(texto.toUpperCase())
          }
          placeholder="Ex.: MG"
          icon="map-outline"
          autoCapitalize="characters"
        />

        <View style={styles.aviso}>
          <Ionicons
            name="information-circle-outline"
            size={21}
            color="#087EA4"
          />

          <Text style={styles.avisoTexto}>
            Estes dados serão usados automaticamente no
            cabeçalho das ordens de serviço e documentos em PDF.
          </Text>
        </View>

        <TouchableOpacity
          style={styles.botaoSalvar}
          onPress={salvarDados}
        >
          <Ionicons
            name="save-outline"
            size={21}
            color="#FFFFFF"
          />

          <Text style={styles.botaoSalvarTexto}>
            SALVAR DADOS DA EMPRESA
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
  placeholder,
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

  aviso: {
    backgroundColor: '#E5F6FC',
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    marginTop: 10,
    marginBottom: 20,
  },

  avisoTexto: {
    flex: 1,
    color: '#475569',
    fontSize: 11,
    lineHeight: 16,
    marginLeft: 9,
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
});