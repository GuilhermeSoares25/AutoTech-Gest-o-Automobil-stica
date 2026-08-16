import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  buscarEmpresa,
  Empresa,
} from '../services/empresaStorage';

export default function PerfilScreen() {
  const [empresa, setEmpresa] = useState<Empresa | null>(null);

  useFocusEffect(
    useCallback(() => {
      async function carregarEmpresa() {
        const dados = await buscarEmpresa();
        setEmpresa(dados);
      }

      carregarEmpresa();
    }, [])
  );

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
            Perfil da Oficina
          </Text>

          <Text style={styles.headerSubtitulo}>
            Informações da empresa
          </Text>
        </View>
      </View>

      <ScrollView
        style={styles.conteudo}
        contentContainerStyle={styles.scrollConteudo}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.perfilCard}>
          <View style={styles.logo}>
            <Ionicons
              name="business-outline"
              size={38}
              color="#087EA4"
            />
          </View>

          <Text style={styles.nomeEmpresa}>
            {empresa?.nome || 'Empresa não cadastrada'}
          </Text>

          <Text style={styles.tipoEmpresa}>
            Centro Automotivo
          </Text>
        </View>

        <Text style={styles.secaoTitulo}>
          Dados da empresa
        </Text>

        <View style={styles.infoCard}>
          <InfoLinha
            icon="card-outline"
            label="CPF / CNPJ"
            valor={empresa?.documento || 'Não informado'}
          />

          <InfoLinha
            icon="call-outline"
            label="Telefone / WhatsApp"
            valor={empresa?.telefone || 'Não informado'}
          />

          <InfoLinha
            icon="mail-outline"
            label="E-mail"
            valor={empresa?.email || 'Não informado'}
          />

          <InfoLinha
            icon="location-outline"
            label="Endereço"
            valor={empresa?.endereco || 'Não informado'}
          />

          <InfoLinha
            icon="business-outline"
            label="Cidade / Estado"
            valor={
              empresa
                ? `${empresa.cidade || ''}${
                    empresa.cidade && empresa.estado
                      ? ' - '
                      : ''
                  }${empresa.estado || ''}` || 'Não informado'
                : 'Não informado'
            }
          />
        </View>

        <TouchableOpacity
          style={styles.botaoEditar}
          onPress={() => router.push('/configuracoes')}
        >
          <Ionicons
            name="create-outline"
            size={20}
            color="#FFFFFF"
          />

          <Text style={styles.botaoEditarTexto}>
            EDITAR DADOS DA EMPRESA
          </Text>
        </TouchableOpacity>

        <Text style={styles.secaoTitulo}>
          Sistema
        </Text>

        <View style={styles.menuCard}>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => router.push('/configuracoes')}
          >
            <View style={styles.menuItemEsquerda}>
              <View style={styles.menuIcone}>
                <Ionicons
                  name="settings-outline"
                  size={20}
                  color="#087EA4"
                />
              </View>

              <View>
                <Text style={styles.menuTitulo}>
                  Configurações
                </Text>

                <Text style={styles.menuSubtitulo}>
                  Dados e preferências da empresa
                </Text>
              </View>
            </View>

            <Ionicons
              name="chevron-forward"
              size={20}
              color="#94A3B8"
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => router.push('/sobre')}
          >
            <View style={styles.menuItemEsquerda}>
              <View style={styles.menuIcone}>
                <Ionicons
                  name="information-circle-outline"
                  size={20}
                  color="#087EA4"
                />
              </View>

              <View>
                <Text style={styles.menuTitulo}>
                  Sobre o AutoTech
                </Text>

                <Text style={styles.menuSubtitulo}>
                  Sistema de gestão automotiva
                </Text>
              </View>
            </View>

            <Ionicons
              name="chevron-forward"
              size={20}
              color="#94A3B8"
            />
          </TouchableOpacity>
        </View>

        <View style={styles.versaoCard}>
          <Text style={styles.versaoTitulo}>
            AutoTech
          </Text>

          <Text style={styles.versaoTexto}>
            Versão 1.0.0
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

type InfoLinhaProps = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  valor: string;
};

function InfoLinha({
  icon,
  label,
  valor,
}: InfoLinhaProps) {
  return (
    <View style={styles.infoLinha}>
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
    fontSize: 22,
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

  perfilCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    alignItems: 'center',
    padding: 22,
    marginBottom: 22,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  logo: {
    width: 76,
    height: 76,
    borderRadius: 24,
    backgroundColor: '#E5F6FC',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },

  nomeEmpresa: {
    color: '#0F172A',
    fontSize: 20,
    fontWeight: '800',
    textAlign: 'center',
  },

  tipoEmpresa: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 4,
  },

  secaoTitulo: {
    color: '#0F172A',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 10,
  },

  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 15,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  infoLinha: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },

  infoIcone: {
    width: 40,
    height: 40,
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
    fontWeight: '700',
    marginTop: 3,
  },

  botaoEditar: {
    height: 55,
    backgroundColor: '#087EA4',
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 25,
  },

  botaoEditarTexto: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },

  menuCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  menuItem: {
    minHeight: 70,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },

  menuItemEsquerda: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  menuIcone: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: '#E5F6FC',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  menuTitulo: {
    color: '#0F172A',
    fontSize: 13,
    fontWeight: '700',
  },

  menuSubtitulo: {
    color: '#94A3B8',
    fontSize: 10,
    marginTop: 3,
  },

  versaoCard: {
    alignItems: 'center',
    paddingTop: 26,
  },

  versaoTitulo: {
    color: '#64748B',
    fontSize: 13,
    fontWeight: '800',
  },

  versaoTexto: {
    color: '#94A3B8',
    fontSize: 10,
    marginTop: 3,
  },
});