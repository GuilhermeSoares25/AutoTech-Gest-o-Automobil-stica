import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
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
  buscarClientes,
  Cliente,
  excluirCliente,
} from '../services/clientesStorage';

export default function DetalhesClienteScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [cliente, setCliente] = useState<Cliente | null>(null);

  useEffect(() => {
    async function carregarCliente() {
      const clientes = await buscarClientes();

      const encontrado = clientes.find(
        (item) => item.id === id
      );

      setCliente(encontrado || null);
    }

    carregarCliente();
  }, [id]);

  function confirmarExclusao() {
    if (!cliente) return;

    Alert.alert(
      'Excluir cliente',
      `Deseja realmente excluir ${cliente.nome}?`,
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
              await excluirCliente(cliente.id);

              Alert.alert(
                'Cliente excluído',
                'O cliente foi excluído com sucesso.',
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
                'Não foi possível excluir o cliente.'
              );
            }
          },
        },
      ]
    );
  }

  if (!cliente) {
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
            Cliente
          </Text>

          <Text style={styles.headerSubtitulo}>
            Dados cadastrais
          </Text>
        </View>
      </View>

      <ScrollView
        style={styles.conteudo}
        contentContainerStyle={styles.scrollConteudo}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.perfil}>
          <View style={styles.avatar}>
            <Text style={styles.avatarTexto}>
              {cliente.nome.charAt(0).toUpperCase()}
            </Text>
          </View>

          <Text style={styles.nome}>
            {cliente.nome}
          </Text>

          <Text style={styles.telefonePrincipal}>
            {cliente.telefone}
          </Text>
        </View>

        <Text style={styles.secaoTitulo}>
          Dados pessoais
        </Text>

        <Info
          icon="card-outline"
          label="CPF / CNPJ"
          valor={cliente.cpfCnpj || 'Não informado'}
        />

        <Info
          icon="call-outline"
          label="Telefone"
          valor={cliente.telefone}
        />

        <Info
          icon="logo-whatsapp"
          label="WhatsApp"
          valor={cliente.whatsapp || 'Não informado'}
        />

        <Info
          icon="mail-outline"
          label="E-mail"
          valor={cliente.email || 'Não informado'}
        />

        <Text style={styles.secaoTitulo}>
          Endereço
        </Text>

        <Info
          icon="location-outline"
          label="Endereço"
          valor={cliente.endereco || 'Não informado'}
        />

        <Info
          icon="business-outline"
          label="Cidade"
          valor={cliente.cidade || 'Não informada'}
        />

        <Text style={styles.secaoTitulo}>
          Observações
        </Text>

        <View style={styles.observacoesCard}>
          <Text style={styles.observacoes}>
            {cliente.observacoes ||
              'Nenhuma observação cadastrada.'}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.botaoEditar}
          onPress={() =>
            router.push({
              pathname: '/editar-cliente',
              params: { id: cliente.id },
            })
          }
        >
          <Ionicons
            name="create-outline"
            size={20}
            color="#FFFFFF"
          />

          <Text style={styles.botaoEditarTexto}>
            EDITAR CLIENTE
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
            EXCLUIR CLIENTE
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

function Info({
  icon,
  label,
  valor,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  valor: string;
}) {
  return (
    <View style={styles.infoCard}>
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

  perfil: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    alignItems: 'center',
    padding: 22,
  },

  avatar: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: '#E5F6FC',
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarTexto: {
    color: '#087EA4',
    fontSize: 30,
    fontWeight: '800',
  },

  nome: {
    color: '#0F172A',
    fontSize: 21,
    fontWeight: '800',
    marginTop: 12,
  },

  telefonePrincipal: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 4,
  },

  secaoTitulo: {
    color: '#0F172A',
    fontSize: 16,
    fontWeight: '800',
    marginTop: 20,
    marginBottom: 10,
  },

  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 9,
    flexDirection: 'row',
    alignItems: 'center',
  },

  infoIcone: {
    width: 41,
    height: 41,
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
    fontWeight: '600',
    marginTop: 3,
  },

  observacoesCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
  },

  observacoes: {
    color: '#475569',
    fontSize: 12,
    lineHeight: 18,
  },

  botaoEditar: {
    height: 55,
    backgroundColor: '#087EA4',
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 22,
  },

  botaoEditarTexto: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },

  botaoExcluir: {
    height: 54,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#FECACA',
    backgroundColor: '#FEF2F2',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 10,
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