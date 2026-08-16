import AsyncStorage from '@react-native-async-storage/async-storage';

export type Veiculo = {
  id: string;
  clienteId: string;
  clienteNome: string;
  marca: string;
  modelo: string;
  ano: string;
  placa: string;
  cor: string;
  quilometragem: string;
  combustivel: string;
  observacoes: string;
};

const STORAGE_KEY = '@autotech:veiculos';

export async function buscarVeiculos(): Promise<Veiculo[]> {
  try {
    const dados = await AsyncStorage.getItem(STORAGE_KEY);

    if (!dados) {
      return [];
    }

    return JSON.parse(dados);
  } catch (error) {
    console.error('Erro ao buscar veículos:', error);
    return [];
  }
}

export async function salvarVeiculo(veiculo: Veiculo) {
  try {
    const veiculos = await buscarVeiculos();

    const novaLista = [...veiculos, veiculo];

    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(novaLista)
    );
  } catch (error) {
    console.error('Erro ao salvar veículo:', error);
    throw error;
  }
}
export async function atualizarVeiculo(
  veiculoAtualizado: Veiculo
) {
  try {
    const veiculos = await buscarVeiculos();

    const novaLista = veiculos.map((veiculo) =>
      veiculo.id === veiculoAtualizado.id
        ? veiculoAtualizado
        : veiculo
    );

    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(novaLista)
    );
  } catch (error) {
    console.error('Erro ao atualizar veículo:', error);
    throw error;
  }
}

export async function excluirVeiculo(id: string) {
  try {
    const veiculos = await buscarVeiculos();

    const novaLista = veiculos.filter(
      (veiculo) => veiculo.id !== id
    );

    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(novaLista)
    );
  } catch (error) {
    console.error('Erro ao excluir veículo:', error);
    throw error;
  }
}