import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SobreScreen() {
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

        <View>
          <Text style={styles.headerTitulo}>
            Sobre o AutoTech
          </Text>

          <Text style={styles.headerSubtitulo}>
            Informações do sistema
          </Text>
        </View>
      </View>

      <ScrollView
        style={styles.conteudo}
        contentContainerStyle={styles.scrollConteudo}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.logoCard}>
          <View style={styles.logo}>
            <Ionicons
              name="car-sport-outline"
              size={45}
              color="#FFFFFF"
            />
          </View>

          <Text style={styles.nome}>
            AutoTech
          </Text>

          <Text style={styles.descricao}>
            Sistema de Gestão Automotiva
          </Text>

          <View style={styles.versao}>
            <Text style={styles.versaoTexto}>
              Versão 1.0.0
            </Text>
          </View>
        </View>

        <Text style={styles.secaoTitulo}>
          Sobre o sistema
        </Text>

        <View style={styles.card}>
          <Text style={styles.texto}>
            O AutoTech é um sistema desenvolvido para auxiliar
            oficinas e centros automotivos na organização e
            gerenciamento das atividades do dia a dia.
          </Text>

          <Text style={styles.texto}>
            A plataforma centraliza informações de clientes,
            veículos, ordens de serviço e agendamentos,
            proporcionando maior organização, agilidade e
            controle dos atendimentos.
          </Text>
        </View>

        <Text style={styles.secaoTitulo}>
          Recursos
        </Text>

        <View style={styles.card}>
          <Recurso
            icon="people-outline"
            titulo="Gestão de clientes"
            descricao="Cadastro e gerenciamento dos clientes da oficina."
          />

          <Recurso
            icon="car-sport-outline"
            titulo="Gestão de veículos"
            descricao="Controle dos veículos vinculados aos clientes."
          />

          <Recurso
            icon="document-text-outline"
            titulo="Ordens de serviço"
            descricao="Criação, acompanhamento e controle das ordens de serviço."
          />

          <Recurso
            icon="calendar-outline"
            titulo="Agendamentos"
            descricao="Organização dos serviços e atendimentos programados."
          />

          <Recurso
            icon="stats-chart-outline"
            titulo="Dashboard"
            descricao="Visão geral das principais informações da oficina."
          />

          <Recurso
            icon="print-outline"
            titulo="Documentos"
            descricao="Geração de documentos das ordens de serviço."
          />
        </View>

        <Text style={styles.secaoTitulo}>
          Tecnologias
        </Text>

        <View style={styles.card}>
          <View style={styles.tecnologias}>
            <Tag texto="React Native" />
            <Tag texto="Expo" />
            <Tag texto="TypeScript" />
            <Tag texto="Expo Router" />
            <Tag texto="AsyncStorage" />
          </View>
        </View>

        <Text style={styles.secaoTitulo}>
          Projeto
        </Text>

        <View style={styles.card}>
          <View style={styles.projetoIcone}>
            <Ionicons
              name="school-outline"
              size={27}
              color="#087EA4"
            />
          </View>

          <Text style={styles.projetoTitulo}>
            Projeto AutoTech
          </Text>

          <Text style={styles.projetoTexto}>
            Aplicação desenvolvida como projeto acadêmico na
            área de Análise e Desenvolvimento de Sistemas,
            aplicando conceitos de desenvolvimento mobile,
            persistência de dados, experiência do usuário e
            gestão de sistemas.
          </Text>
        </View>

        <View style={styles.rodape}>
          <Ionicons
            name="car-sport-outline"
            size={22}
            color="#087EA4"
          />

          <Text style={styles.rodapeNome}>
            AutoTech
          </Text>

          <Text style={styles.rodapeTexto}>
            Gestão inteligente para oficinas
          </Text>

          <Text style={styles.copyright}>
            © 2026 AutoTech
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Recurso({
  icon,
  titulo,
  descricao,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  titulo: string;
  descricao: string;
}) {
  return (
    <View style={styles.recurso}>
      <View style={styles.recursoIcone}>
        <Ionicons
          name={icon}
          size={21}
          color="#087EA4"
        />
      </View>

      <View style={styles.recursoTexto}>
        <Text style={styles.recursoTitulo}>
          {titulo}
        </Text>

        <Text style={styles.recursoDescricao}>
          {descricao}
        </Text>
      </View>
    </View>
  );
}

function Tag({ texto }: { texto: string }) {
  return (
    <View style={styles.tag}>
      <Text style={styles.tagTexto}>
        {texto}
      </Text>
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
    gap: 14,
  },

  voltar: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: '#123047',
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerTitulo: {
    color: '#FFFFFF',
    fontSize: 21,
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
    paddingBottom: 45,
  },

  logoCard: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 25,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 25,
  },

  logo: {
    width: 85,
    height: 85,
    borderRadius: 25,
    backgroundColor: '#087EA4',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },

  nome: {
    color: '#0F172A',
    fontSize: 26,
    fontWeight: '900',
  },

  descricao: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 3,
  },

  versao: {
    backgroundColor: '#E5F6FC',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    marginTop: 12,
  },

  versaoTexto: {
    color: '#087EA4',
    fontSize: 10,
    fontWeight: '800',
  },

  secaoTitulo: {
    color: '#0F172A',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 10,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 17,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 23,
  },

  texto: {
    color: '#475569',
    fontSize: 12,
    lineHeight: 20,
    marginBottom: 10,
  },

  recurso: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },

  recursoIcone: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: '#E5F6FC',
    alignItems: 'center',
    justifyContent: 'center',
  },

  recursoTexto: {
    flex: 1,
    marginLeft: 12,
  },

  recursoTitulo: {
    color: '#0F172A',
    fontSize: 13,
    fontWeight: '800',
  },

  recursoDescricao: {
    color: '#64748B',
    fontSize: 10,
    lineHeight: 15,
    marginTop: 2,
  },

  tecnologias: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },

  tag: {
    backgroundColor: '#E5F6FC',
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 10,
  },

  tagTexto: {
    color: '#087EA4',
    fontSize: 10,
    fontWeight: '800',
  },

  projetoIcone: {
    width: 50,
    height: 50,
    borderRadius: 15,
    backgroundColor: '#E5F6FC',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },

  projetoTitulo: {
    color: '#0F172A',
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 7,
  },

  projetoTexto: {
    color: '#64748B',
    fontSize: 11,
    lineHeight: 18,
  },

  rodape: {
    alignItems: 'center',
    paddingTop: 10,
  },

  rodapeNome: {
    color: '#0F172A',
    fontSize: 14,
    fontWeight: '900',
    marginTop: 5,
  },

  rodapeTexto: {
    color: '#94A3B8',
    fontSize: 10,
    marginTop: 2,
  },

  copyright: {
    color: '#CBD5E1',
    fontSize: 9,
    marginTop: 10,
  },
});