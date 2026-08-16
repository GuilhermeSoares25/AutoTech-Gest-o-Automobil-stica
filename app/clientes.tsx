import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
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
    buscarClientes,
    Cliente,
} from '../services/clientesStorage';




export default function ClientesScreen() {
  const [busca, setBusca] = useState('');
  const [clientes, setClientes] = useState<Cliente[]>([]);

  async function carregarClientes() {
    const dados = await buscarClientes();
    setClientes(dados);
  }

  useFocusEffect(
    useCallback(() => {
      carregarClientes();
    }, [])
  );

  const clientesFiltrados = clientes.filter((cliente) =>
    `${cliente.nome} ${cliente.telefone} ${cliente.email} ${cliente.cpfCnpj}`
      .toLowerCase()
      .includes(busca.toLowerCase())
  );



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
          <Text style={styles.headerTitulo}>Clientes</Text>
          <Text style={styles.headerSubtitulo}>
            Gerencie os clientes da oficina
          </Text>
        </View>

        <TouchableOpacity style={styles.headerIcon}>
          <Ionicons name="person-add-outline" size={22} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <View style={styles.conteudo}>
        <View style={styles.resumo}>
          <View>
            <Text style={styles.resumoNumero}>
              {clientes.length}
            </Text>
            <Text style={styles.resumoTexto}>Clientes cadastrados</Text>
          </View>

          <View style={styles.resumoIcon}>
            <Ionicons name="people" size={27} color="#087EA4" />
          </View>
        </View>

        <View style={styles.pesquisa}>
          <Ionicons name="search" size={21} color="#64748B" />

          <TextInput
            style={styles.input}
            placeholder="Buscar nome, telefone, veículo ou placa"
            placeholderTextColor="#94A3B8"
            value={busca}
            onChangeText={setBusca}
          />
        </View>

        <View style={styles.tituloLinha}>
          <Text style={styles.listaTitulo}>Todos os clientes</Text>

          <Text style={styles.quantidade}>
            {clientesFiltrados.length} encontrados
          </Text>
        </View>

        <FlatList
          data={clientesFiltrados}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.lista}
         renderItem={({ item }) => (
  <TouchableOpacity
  style={styles.clienteCard}
  onPress={() =>
    router.push({
      pathname: '/detalhes-cliente',
      params: { id: item.id },
    })
  }
>
    <View style={styles.avatar}>
      <Text style={styles.avatarTexto}>
        {item.nome.charAt(0).toUpperCase()}
      </Text>
    </View>

    <View style={styles.clienteInfo}>
      <Text style={styles.nome}>
        {item.nome}
      </Text>

      <View style={styles.infoLinha}>
        <Ionicons
          name="call-outline"
          size={13}
          color="#64748B"
        />
        <Text style={styles.info}>
          {item.telefone}
        </Text>
      </View>

      <View style={styles.infoLinha}>
        <Ionicons
          name="mail-outline"
          size={13}
          color="#64748B"
        />
        <Text style={styles.info}>
          {item.email || 'E-mail não informado'}
        </Text>
      </View>
    </View>

    <Ionicons
      name="chevron-forward"
      size={21}
      color="#94A3B8"
    />
  </TouchableOpacity>
)}
          ListEmptyComponent={
            <View style={styles.vazio}>
              <Ionicons
                name="search-outline"
                size={42}
                color="#CBD5E1"
              />
              <Text style={styles.vazioTitulo}>
                Nenhum cliente encontrado
              </Text>
              <Text style={styles.vazioTexto}>
                Tente pesquisar utilizando outros dados.
              </Text>
            </View>
          }
        />

        <TouchableOpacity
  style={styles.novoCliente}
  onPress={() => router.push('/novo-cliente')}
>
          <Ionicons name="add" size={24} color="#FFFFFF" />
          <Text style={styles.novoClienteTexto}>NOVO CLIENTE</Text>
        </TouchableOpacity>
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

  resumo: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },

  resumoNumero: {
    color: '#0F172A',
    fontSize: 28,
    fontWeight: '800',
  },

  resumoTexto: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 2,
  },

  resumoIcon: {
    width: 50,
    height: 50,
    borderRadius: 15,
    backgroundColor: '#E5F6FC',
    alignItems: 'center',
    justifyContent: 'center',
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

  clienteCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: '#E5F6FC',
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarTexto: {
    color: '#087EA4',
    fontSize: 20,
    fontWeight: '800',
  },

  clienteInfo: {
    flex: 1,
    marginLeft: 13,
  },

  nome: {
    color: '#0F172A',
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 5,
  },

  infoLinha: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },

  info: {
    color: '#64748B',
    fontSize: 10,
    marginLeft: 5,
  },

  vazio: {
    alignItems: 'center',
    paddingTop: 50,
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

  novoCliente: {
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

  novoClienteTexto: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 13,
  },
});