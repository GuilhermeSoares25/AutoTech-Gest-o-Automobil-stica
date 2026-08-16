import AsyncStorage from '@react-native-async-storage/async-storage';

export type Cliente = {
  id: string;
  nome: string;
  cpfCnpj: string;
  telefone: string;
  whatsapp: string;
  email: string;
  endereco: string;
  cidade: string;
  observacoes: string;
};

const STORAGE_KEY = '@autotech:clientes';

export async function buscarClientes(): Promise<Cliente[]> {
  try {
    const dados = await AsyncStorage.getItem(STORAGE_KEY);

    if (!dados) {
      return [];
    }

    return JSON.parse(dados);
  } catch (error) {
    console.error('Erro ao buscar clientes:', error);
    return [];
  }
}

export async function salvarCliente(cliente: Cliente) {
  try {
    const clientes = await buscarClientes();

    const novaLista = [...clientes, cliente];

    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(novaLista)
    );
  } catch (error) {
    console.error('Erro ao salvar cliente:', error);
    throw error;
  }
}
export async function atualizarCliente(clienteAtualizado: Cliente) {
  try {
    const clientes = await buscarClientes();

    const novaLista = clientes.map((cliente) =>
      cliente.id === clienteAtualizado.id
        ? clienteAtualizado
        : cliente
    );

    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(novaLista)
    );
  } catch (error) {
    console.error('Erro ao atualizar cliente:', error);
    throw error;
  }
}

export async function excluirCliente(id: string) {
  try {
    const clientes = await buscarClientes();

    const novaLista = clientes.filter(
      (cliente) => cliente.id !== id
    );

    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(novaLista)
    );
  } catch (error) {
    console.error('Erro ao excluir cliente:', error);
    throw error;
  }
}