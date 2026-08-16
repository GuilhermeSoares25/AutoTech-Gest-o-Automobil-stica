import { Ionicons } from '@expo/vector-icons';
import { Link, router, useFocusEffect } from 'expo-router';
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
  buscarVeiculos,
  Veiculo,
} from '../services/veiculosStorage';

export default function VeiculosScreen() {
  const [busca, setBusca] = useState('');
  const [veiculos, setVeiculos] = useState<Veiculo[]>([]);

  async function carregarVeiculos() {
    const dados = await buscarVeiculos();
    setVeiculos(dados);
  }

  useFocusEffect(
    useCallback(() => {
      carregarVeiculos();
    }, [])
  );

  const veiculosFiltrados = veiculos.filter((veiculo) =>
    `${veiculo.marca} ${veiculo.modelo} ${veiculo.placa} ${veiculo.clienteNome}`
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
          <Text style={styles.headerTitulo}>Veículos</Text>
          <Text style={styles.headerSubtitulo}>
            Gerencie os veículos cadastrados
          </Text>
        </View>

        <Link href="/novo-veiculo" asChild>
          <TouchableOpacity style={styles.headerIcon}>
            <Ionicons name="car-sport-outline" size={22} color="#FFFFFF" />
          </TouchableOpacity>
        </Link>
      </View>

      <View style={styles.conteudo}>
        <View style={styles.resumo}>
          <View>
            <Text style={styles.resumoNumero}>{veiculos.length}</Text>
            <Text style={styles.resumoTexto}>Veículos cadastrados</Text>
          </View>

          <View style={styles.resumoIcon}>
            <Ionicons name="car-sport" size={27} color="#087EA4" />
          </View>
        </View>

        <View style={styles.pesquisa}>
          <Ionicons name="search" size={21} color="#64748B" />

          <TextInput
            style={styles.input}
            placeholder="Buscar modelo, placa ou cliente"
            placeholderTextColor="#94A3B8"
            value={busca}
            onChangeText={setBusca}
          />
        </View>

        <View style={styles.tituloLinha}>
          <Text style={styles.listaTitulo}>Todos os veículos</Text>

          <Text style={styles.quantidade}>
            {veiculosFiltrados.length} encontrados
          </Text>
        </View>

        <FlatList
          data={veiculosFiltrados}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.lista}
          renderItem={({ item }) => (
<TouchableOpacity
  style={styles.veiculoCard}
  onPress={() =>
    router.push({
      pathname: '/detalhes-veiculo',
      params: { id: item.id },
    })
  }
>              <View style={styles.iconeVeiculo}>
                <Ionicons
                  name="car-sport"
                  size={25}
                  color="#087EA4"
                />
              </View>

              <View style={styles.veiculoInfo}>
                <Text style={styles.modelo}>
                  {item.marca} {item.modelo}
                </Text>

                <Text style={styles.placa}>{item.placa}</Text>

                <View style={styles.infoLinha}>
                  <Ionicons
                    name="person-outline"
                    size={13}
                    color="#64748B"
                  />

                  <Text style={styles.info}>
                    {item.clienteNome}
                  </Text>
                </View>

                <View style={styles.infoLinha}>
                  <Ionicons
                    name="speedometer-outline"
                    size={13}
                    color="#64748B"
                  />

                  <Text style={styles.info}>
                    {item.quilometragem || 'Km não informado'}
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
                name="car-outline"
                size={44}
                color="#CBD5E1"
              />

              <Text style={styles.vazioTitulo}>
                Nenhum veículo cadastrado
              </Text>

              <Text style={styles.vazioTexto}>
                Cadastre o primeiro veículo da oficina.
              </Text>
            </View>
          }
        />

        <Link href="/novo-veiculo" asChild>
          <TouchableOpacity style={styles.novoVeiculo}>
            <Ionicons name="add" size={24} color="#FFFFFF" />

            <Text style={styles.novoVeiculoTexto}>
              NOVO VEÍCULO
            </Text>
          </TouchableOpacity>
        </Link>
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

  veiculoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconeVeiculo: {
    width: 50,
    height: 50,
    borderRadius: 15,
    backgroundColor: '#E5F6FC',
    alignItems: 'center',
    justifyContent: 'center',
  },

  veiculoInfo: {
    flex: 1,
    marginLeft: 13,
  },

  modelo: {
    color: '#0F172A',
    fontSize: 14,
    fontWeight: '800',
  },

  placa: {
    color: '#087EA4',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 2,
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
    paddingTop: 55,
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

  novoVeiculo: {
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

  novoVeiculoTexto: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 13,
  },
});