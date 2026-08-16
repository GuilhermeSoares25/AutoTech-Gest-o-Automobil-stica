import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function HomeScreen() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#081C2C" />

      <KeyboardAvoidingView
        style={styles.content}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.logoArea}>
          <View style={styles.logo}>
            <Ionicons name="car-sport" size={42} color="#FFFFFF" />
          </View>

          <Text style={styles.nome}>
            Auto<Text style={styles.nomeAzul}>Tech</Text>
          </Text>

          <Text style={styles.slogan}>GESTÃO AUTOMOTIVA INTELIGENTE</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.titulo}>Bem-vindo!</Text>

          <Text style={styles.subtitulo}>
            Acesse sua oficina para continuar
          </Text>

          <Text style={styles.label}>E-mail</Text>

          <View style={styles.inputContainer}>
            <Ionicons
              name="mail-outline"
              size={21}
              color="#64748B"
              style={styles.inputIcon}
            />

            <TextInput
              style={styles.input}
              placeholder="seu@email.com"
              placeholderTextColor="#94A3B8"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <Text style={styles.label}>Senha</Text>

          <View style={styles.inputContainer}>
            <Ionicons
              name="lock-closed-outline"
              size={21}
              color="#64748B"
              style={styles.inputIcon}
            />

            <TextInput
              style={styles.input}
              placeholder="Digite sua senha"
              placeholderTextColor="#94A3B8"
              secureTextEntry={!mostrarSenha}
              value={senha}
              onChangeText={setSenha}
            />

 <TouchableOpacity
  onPress={() => setMostrarSenha(!mostrarSenha)}
>
  <Ionicons
    name={mostrarSenha ? 'eye-off-outline' : 'eye-outline'}
    size={22}
    color="#64748B"
  />
</TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.esqueci}>
            <Text style={styles.esqueciTexto}>Esqueceu sua senha?</Text>
          </TouchableOpacity>

          <Link href="/dashboard" asChild>
  <TouchableOpacity style={styles.botao}>
    <Text style={styles.botaoTexto}>ENTRAR</Text>

    <Ionicons
      name="arrow-forward"
      size={20}
      color="#FFFFFF"
    />
  </TouchableOpacity>
</Link>

          <View style={styles.divisor}>
            <View style={styles.linha} />

            <Text style={styles.ou}>AUTOTECH</Text>

            <View style={styles.linha} />
          </View>

          <View style={styles.info}>
            <Ionicons
              name="shield-checkmark-outline"
              size={18}
              color="#64748B"
            />

            <Text style={styles.infoTexto}>
              Seus dados protegidos e sua oficina organizada.
            </Text>
          </View>
        </View>

        <Text style={styles.rodape}>
          AutoTech • Sistema de Gestão para Oficinas
        </Text>

        <Text style={styles.versao}>Versão 1.0.0</Text>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#081C2C',
  },

  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },

  logoArea: {
    alignItems: 'center',
    marginBottom: 28,
  },

  logo: {
    width: 78,
    height: 78,
    borderRadius: 22,
    backgroundColor: '#087EA4',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },

  nome: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '800',
  },

  nomeAzul: {
    color: '#22B8F0',
  },

  slogan: {
    color: '#94A3B8',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1.8,
    marginTop: 4,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
  },

  titulo: {
    color: '#0F172A',
    fontSize: 27,
    fontWeight: '800',
  },

  subtitulo: {
    color: '#64748B',
    fontSize: 14,
    marginTop: 5,
    marginBottom: 24,
  },

  label: {
    color: '#334155',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 7,
  },

  inputContainer: {
    height: 54,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    marginBottom: 17,
    backgroundColor: '#F8FAFC',
  },

  inputIcon: {
    marginRight: 10,
  },

  input: {
    flex: 1,
    color: '#0F172A',
    fontSize: 15,
  },

  esqueci: {
    alignSelf: 'flex-end',
    marginTop: -5,
    marginBottom: 20,
  },

  esqueciTexto: {
    color: '#087EA4',
    fontWeight: '700',
    fontSize: 13,
  },

  botao: {
    height: 55,
    backgroundColor: '#087EA4',
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 10,
  },

  botaoTexto: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.5,
  },

  divisor: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 24,
  },

  linha: {
    flex: 1,
    height: 1,
    backgroundColor: '#E2E8F0',
  },

  ou: {
    marginHorizontal: 12,
    color: '#94A3B8',
    fontSize: 10,
    fontWeight: '700',
  },

  info: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 18,
  },

  infoTexto: {
    color: '#64748B',
    fontSize: 11,
    marginLeft: 6,
  },

  rodape: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 25,
  },

  versao: {
    textAlign: 'center',
    color: '#64748B',
    fontSize: 10,
    marginTop: 4,
  },
});