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
    buscarOrdens,
    OrdemServico,
} from '../services/ordensStorage';

export default function OrdensScreen() {
  const [busca, setBusca] = useState('');
  const [ordens, setOrdens] = useState<OrdemServico[]>([]);

  async function carregarOrdens() {
    const dados = await buscarOrdens();
    setOrdens(dados);
  }

  useFocusEffect(
    useCallback(() => {
      carregarOrdens();
    }, [])
  );

  const ordensFiltradas = ordens.filter((ordem) =>
    `${ordem.cliente} ${ordem.veiculo} ${ordem.placa} ${ordem.servico} ${ordem.status}`
      .toLowerCase()
      .includes(busca.toLowerCase())
  );

  const ordensAbertas = ordens.filter(
    (ordem) => ordem.status !== 'Concluído'
  ).length;

  const ordensConcluidas = ordens.filter(
    (ordem) => ordem.status === 'Concluído'
  ).length;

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
            Ordens de Serviço
          </Text>

          <Text style={styles.headerSubtitulo}>
            Acompanhe os serviços da oficina
          </Text>
        </View>

        <Link href="/nova-ordem" asChild>
          <TouchableOpacity style={styles.headerIcon}>
            <Ionicons
              name="document-text-outline"
              size={22}
              color="#FFFFFF"
            />
          </TouchableOpacity>
        </Link>
      </View>

      <View style={styles.conteudo}>
        <View style={styles.resumoLinha}>
          <View style={styles.resumoCard}>
            <Text style={styles.resumoNumero}>
              {ordens.length}
            </Text>

            <Text style={styles.resumoTexto}>
              Total
            </Text>
          </View>

          <View style={styles.resumoCard}>
            <Text style={styles.resumoNumero}>
              {ordensAbertas}
            </Text>

            <Text style={styles.resumoTexto}>
              Em aberto
            </Text>
          </View>

          <View style={styles.resumoCard}>
            <Text style={styles.resumoNumero}>
              {ordensConcluidas}
            </Text>

            <Text style={styles.resumoTexto}>
              Concluídas
            </Text>
          </View>
        </View>

        <View style={styles.pesquisa}>
          <Ionicons
            name="search"
            size={21}
            color="#64748B"
          />

          <TextInput
            style={styles.input}
            placeholder="Buscar cliente, veículo, placa ou serviço"
            placeholderTextColor="#94A3B8"
            value={busca}
            onChangeText={setBusca}
          />
        </View>

        <View style={styles.tituloLinha}>
          <Text style={styles.listaTitulo}>
            Ordens cadastradas
          </Text>

          <Text style={styles.quantidade}>
            {ordensFiltradas.length} encontradas
          </Text>
        </View>

        <FlatList
          data={ordensFiltradas}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.lista}
          renderItem={({ item }) => (
            <TouchableOpacity
  style={styles.ordemCard}
  onPress={() =>
    router.push({
      pathname: '/detalhes-ordem',
      params: { id: item.id },
    })
  }
>
              <View style={styles.topoCard}>
                <View style={styles.numeroArea}>
                  <Ionicons
                    name="document-text-outline"
                    size={18}
                    color="#087EA4"
                  />

                  <Text style={styles.numero}>
                    OS
                  </Text>
                </View>

                <View style={styles.status}>
                  <Text style={styles.statusTexto}>
                    {item.status}
                  </Text>
                </View>
              </View>

              <Text style={styles.cliente}>
                {item.cliente}
              </Text>

              <View style={styles.infoLinha}>
                <Ionicons
                  name="car-sport-outline"
                  size={14}
                  color="#64748B"
                />

                <Text style={styles.info}>
                  {item.veiculo} • {item.placa}
                </Text>
              </View>

              <View style={styles.infoLinha}>
                <Ionicons
                  name="construct-outline"
                  size={14}
                  color="#64748B"
                />

                <Text style={styles.info}>
                  {item.servico}
                </Text>
              </View>

              <View style={styles.infoLinha}>
                <Ionicons
                  name="calendar-outline"
                  size={14}
                  color="#64748B"
                />

                <Text style={styles.info}>
                  {item.data}
                </Text>
              </View>

              {item.descricao ? (
                <Text style={styles.descricao}>
                  {item.descricao}
                </Text>
              ) : null}

              <View style={styles.rodapeCard}>
                <Text style={styles.valorLabel}>
                  Valor
                </Text>

                <Text style={styles.valor}>
                  R$ {item.valor.toFixed(2).replace('.', ',')}
                </Text>
              </View>
            </TouchableOpacity>
          )}
          ListEmptyComponent={
            <View style={styles.vazio}>
              <Ionicons
                name="document-text-outline"
                size={46}
                color="#CBD5E1"
              />

              <Text style={styles.vazioTitulo}>
                Nenhuma ordem cadastrada
              </Text>

              <Text style={styles.vazioTexto}>
                Crie a primeira ordem de serviço.
              </Text>
            </View>
          }
        />

        <Link href="/nova-ordem" asChild>
          <TouchableOpacity style={styles.novaOrdem}>
            <Ionicons
              name="add"
              size={24}
              color="#FFFFFF"
            />

            <Text style={styles.novaOrdemTexto}>
              NOVA ORDEM DE SERVIÇO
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
    fontSize: 22,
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

  resumoLinha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  resumoCard: {
    width: '31%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 15,
    alignItems: 'center',
  },

  resumoNumero: {
    color: '#0F172A',
    fontSize: 24,
    fontWeight: '800',
  },

  resumoTexto: {
    color: '#64748B',
    fontSize: 10,
    marginTop: 3,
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

  ordemCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 15,
    marginBottom: 11,
  },

  topoCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  numeroArea: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  numero: {
    color: '#087EA4',
    fontWeight: '800',
    fontSize: 12,
  },

  cliente: {
    color: '#0F172A',
    fontSize: 16,
    fontWeight: '800',
    marginTop: 10,
    marginBottom: 6,
  },

  status: {
    backgroundColor: '#E5F6FC',
    borderRadius: 9,
    paddingHorizontal: 9,
    paddingVertical: 6,
  },

  statusTexto: {
    color: '#087EA4',
    fontSize: 9,
    fontWeight: '700',
  },

  infoLinha: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },

  info: {
    color: '#64748B',
    fontSize: 11,
    marginLeft: 6,
    flex: 1,
  },

  descricao: {
    color: '#475569',
    fontSize: 11,
    marginTop: 10,
    lineHeight: 16,
  },

  rodapeCard: {
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    marginTop: 13,
    paddingTop: 11,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  valorLabel: {
    color: '#64748B',
    fontSize: 10,
  },

  valor: {
    color: '#0F172A',
    fontSize: 17,
    fontWeight: '800',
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

  novaOrdem: {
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

  novaOrdemTexto: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 12,
  },
});