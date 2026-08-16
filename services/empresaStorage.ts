import AsyncStorage from '@react-native-async-storage/async-storage';

export type Empresa = {
  nome: string;
  documento: string;
  telefone: string;
  email: string;
  endereco: string;
  cidade: string;
  estado: string;
};

const STORAGE_KEY = '@autotech:empresa';

export async function buscarEmpresa(): Promise<Empresa | null> {
  try {
    const dados = await AsyncStorage.getItem(STORAGE_KEY);

    if (!dados) {
      return null;
    }

    return JSON.parse(dados);
  } catch (error) {
    console.error('Erro ao buscar dados da empresa:', error);
    return null;
  }
}

export async function salvarEmpresa(empresa: Empresa): Promise<void> {
  try {
    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(empresa)
    );
  } catch (error) {
    console.error('Erro ao salvar dados da empresa:', error);
    throw error;
  }
}

export async function excluirEmpresa(): Promise<void> {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Erro ao excluir dados da empresa:', error);
    throw error;
  }
}