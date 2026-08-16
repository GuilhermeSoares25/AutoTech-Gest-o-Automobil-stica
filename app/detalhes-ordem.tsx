import { Ionicons } from '@expo/vector-icons';
import {
  router,
  useFocusEffect,
  useLocalSearchParams,
} from 'expo-router';

import {
  useCallback,
  useState,
} from 'react';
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
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { buscarEmpresa } from '../services/empresaStorage';

import {
  atualizarOrdem,
  buscarOrdens,
  excluirOrdem,
  OrdemServico,
} from '../services/ordensStorage';

const STATUS = [
  'Agendado',
  'Aguardando',
  'Em execução',
  'Concluído',
] as const;

export default function DetalhesOrdemScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [ordem, setOrdem] = useState<OrdemServico | null>(null);

 useFocusEffect(
  useCallback(() => {
    async function carregarOrdem() {
      const ordens = await buscarOrdens();

      const encontrada = ordens.find(
        (item) => item.id === id
      );

      setOrdem(encontrada || null);
    }

    carregarOrdem();
  }, [id])
);
async function gerarPDF() {
  if (!ordem) return;

  try {
    const empresa = await buscarEmpresa();

    if (!empresa) {
      Alert.alert(
        'Dados da empresa',
        'Cadastre os dados da empresa antes de gerar o PDF.'
      );
      return;
    }

    const servicosHTML =
      ordem.servicos && ordem.servicos.length > 0
        ? ordem.servicos
            .map(
              (item) => `
                <tr>
                  <td>${item.descricao}</td>
                  <td style="text-align:center;">
                    ${item.quantidade}
                  </td>
                  <td style="text-align:right;">
                    R$ ${item.valorUnitario
                      .toFixed(2)
                      .replace('.', ',')}
                  </td>
                  <td style="text-align:right;">
                    R$ ${(item.quantidade * item.valorUnitario)
                      .toFixed(2)
                      .replace('.', ',')}
                  </td>
                </tr>
              `
            )
            .join('')
        : `
            <tr>
              <td>${ordem.servico || 'Serviço não informado'}</td>
              <td style="text-align:center;">1</td>
              <td style="text-align:right;">
                R$ ${ordem.valor.toFixed(2).replace('.', ',')}
              </td>
              <td style="text-align:right;">
                R$ ${ordem.valor.toFixed(2).replace('.', ',')}
              </td>
            </tr>
          `;

    const pecasHTML =
      ordem.pecas && ordem.pecas.length > 0
        ? ordem.pecas
            .map(
              (item) => `
                <tr>
                  <td>${item.descricao}</td>
                  <td style="text-align:center;">
                    ${item.quantidade}
                  </td>
                  <td style="text-align:right;">
                    R$ ${item.valorUnitario
                      .toFixed(2)
                      .replace('.', ',')}
                  </td>
                  <td style="text-align:right;">
                    R$ ${(item.quantidade * item.valorUnitario)
                      .toFixed(2)
                      .replace('.', ',')}
                  </td>
                </tr>
              `
            )
            .join('')
        : '';

    const html = `
      <html>
        <head>
          <meta charset="UTF-8" />

          <style>
            body {
              font-family: Arial, sans-serif;
              color: #1e293b;
              padding: 28px;
              font-size: 12px;
            }

            .empresa {
              text-align: center;
              border-bottom: 3px solid #087EA4;
              padding-bottom: 14px;
              margin-bottom: 20px;
            }

            .empresa h1 {
              margin: 0;
              color: #081C2C;
              font-size: 24px;
            }

            .empresa p {
              margin: 3px 0;
              color: #475569;
            }

            .titulo {
              display: flex;
              justify-content: space-between;
              align-items: center;
              margin-bottom: 18px;
            }

            .status {
              background: #E5F6FC;
              color: #087EA4;
              padding: 7px 12px;
              border-radius: 6px;
              font-weight: bold;
            }

            .bloco {
              border: 1px solid #E2E8F0;
              border-radius: 8px;
              padding: 14px;
              margin-bottom: 16px;
            }

            .linha {
              margin-bottom: 6px;
            }

            .label {
              font-weight: bold;
              color: #64748B;
            }

            .secao {
              font-size: 14px;
              font-weight: bold;
              color: #081C2C;
              margin-top: 18px;
              margin-bottom: 8px;
            }

            table {
              width: 100%;
              border-collapse: collapse;
              margin-bottom: 16px;
            }

            th {
              background: #081C2C;
              color: #FFFFFF;
              padding: 8px;
              text-align: left;
            }

            td {
              padding: 8px;
              border-bottom: 1px solid #E2E8F0;
            }

            .total {
              font-size: 18px;
              font-weight: bold;
              color: #081C2C;
            }

            .assinaturas {
              display: flex;
              gap: 40px;
              margin-top: 55px;
            }

            .assinatura {
              flex: 1;
              text-align: center;
              border-top: 1px solid #64748B;
              padding-top: 7px;
            }

            .rodape {
              margin-top: 35px;
              text-align: center;
              color: #94A3B8;
              font-size: 9px;
            }
          </style>
        </head>

        <body>
          <div class="empresa">
            <h1>${empresa.nome}</h1>

            ${
              empresa.documento
                ? `<p>CPF/CNPJ: ${empresa.documento}</p>`
                : ''
            }

            ${
              empresa.telefone
                ? `<p>Telefone / WhatsApp: ${empresa.telefone}</p>`
                : ''
            }

            ${
              empresa.endereco
                ? `<p>${empresa.endereco}</p>`
                : ''
            }

            ${
              empresa.cidade || empresa.estado
                ? `<p>${empresa.cidade}${
                    empresa.cidade && empresa.estado ? ' - ' : ''
                  }${empresa.estado}</p>`
                : ''
            }

            ${
              empresa.email
                ? `<p>${empresa.email}</p>`
                : ''
            }
          </div>

          <div class="titulo">
            <h2>ORDEM DE SERVIÇO</h2>

            <div class="status">
              ${ordem.status}
            </div>
          </div>

          <div class="bloco">
            <div class="linha">
              <span class="label">OS:</span>
              #${ordem.id}
            </div>

            <div class="linha">
              <span class="label">Cliente:</span>
              ${ordem.cliente}
            </div>

            <div class="linha">
              <span class="label">Veículo:</span>
              ${ordem.veiculo}
            </div>

            <div class="linha">
              <span class="label">Placa:</span>
              ${ordem.placa}
            </div>

            <div class="linha">
              <span class="label">Data:</span>
              ${ordem.data}
            </div>

            ${
              ordem.quilometragemEntrada
                ? `
                  <div class="linha">
                    <span class="label">Quilometragem:</span>
                    ${ordem.quilometragemEntrada} km
                  </div>
                `
                : ''
            }
          </div>

          <div class="secao">SERVIÇOS</div>

          <table>
            <thead>
              <tr>
                <th>Descrição</th>
                <th>Qtd.</th>
                <th>Unitário</th>
                <th>Total</th>
              </tr>
            </thead>

            <tbody>
              ${servicosHTML}
            </tbody>
          </table>

          ${
            pecasHTML
              ? `
                <div class="secao">PEÇAS E MATERIAIS</div>

                <table>
                  <thead>
                    <tr>
                      <th>Descrição</th>
                      <th>Qtd.</th>
                      <th>Unitário</th>
                      <th>Total</th>
                    </tr>
                  </thead>

                  <tbody>
                    ${pecasHTML}
                  </tbody>
                </table>
              `
              : ''
          }

          <div class="bloco">
            <div class="linha">
              <span class="label">Mão de obra:</span>
              R$ ${(ordem.maoDeObra || 0)
                .toFixed(2)
                .replace('.', ',')}
            </div>

            <div class="linha">
              <span class="label">Desconto:</span>
              R$ ${(ordem.desconto || 0)
                .toFixed(2)
                .replace('.', ',')}
            </div>

            <div class="linha total">
              TOTAL:
              ${ordem.valor.toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL',
              })}
            </div>
          </div>

          ${
            ordem.descricao || ordem.observacoes
              ? `
                <div class="secao">OBSERVAÇÕES</div>

                <div class="bloco">
                  ${ordem.descricao || ''}
                  ${
                    ordem.descricao && ordem.observacoes
                      ? '<br><br>'
                      : ''
                  }
                  ${ordem.observacoes || ''}
                </div>
              `
              : ''
          }

          <div class="assinaturas">
            <div class="assinatura">
              Responsável pela empresa
            </div>

            <div class="assinatura">
              Cliente
            </div>
          </div>

          <div class="rodape">
            Documento gerado eletronicamente pelo sistema AutoTech.
          </div>
        </body>
      </html>
    `;

    const arquivo = await Print.printToFileAsync({
      html,
    });

    const disponivel = await Sharing.isAvailableAsync();

    if (disponivel) {
      await Sharing.shareAsync(arquivo.uri, {
        mimeType: 'application/pdf',
        dialogTitle: 'Compartilhar Ordem de Serviço',
      });
    } else {
      Alert.alert(
        'PDF gerado',
        `Arquivo criado em: ${arquivo.uri}`
      );
    }
  } catch (error) {
    console.error('Erro ao gerar PDF:', error);

    Alert.alert(
      'Erro',
      'Não foi possível gerar o PDF da ordem de serviço.'
    );
  }
}
  async function alterarStatus(
    novoStatus: OrdemServico['status']
  ) {
    if (!ordem) return;

    try {
      const ordemAtualizada = {
        ...ordem,
        status: novoStatus,
      };

      await atualizarOrdem(ordemAtualizada);

      setOrdem(ordemAtualizada);

      Alert.alert(
        'Status atualizado',
        `A ordem foi alterada para "${novoStatus}".`
      );
    } catch {
      Alert.alert(
        'Erro',
        'Não foi possível atualizar a ordem.'
      );
    }
  }

  function confirmarExclusao() {
    if (!ordem) return;

    Alert.alert(
      'Excluir ordem',
      `Deseja realmente excluir a ordem de serviço de ${ordem.cliente}?`,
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
              await excluirOrdem(ordem.id);

              Alert.alert(
                'Ordem excluída',
                'A ordem de serviço foi excluída com sucesso.',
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
                'Não foi possível excluir a ordem de serviço.'
              );
            }
          },
        },
      ]
    );
  }

  if (!ordem) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.carregando}>
          <Text style={styles.carregandoTexto}>
            Carregando ordem...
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
            Ordem de Serviço
          </Text>

          <Text style={styles.headerSubtitulo}>
            Detalhes e acompanhamento
          </Text>
        </View>
      </View>

      <ScrollView
        style={styles.conteudo}
        contentContainerStyle={styles.scrollConteudo}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.cardPrincipal}>
          <View style={styles.cardTopo}>
            <View>
              <Text style={styles.rotulo}>Cliente</Text>

              <Text style={styles.cliente}>
                {ordem.cliente}
              </Text>
            </View>

            <View style={styles.statusAtual}>
              <Text style={styles.statusAtualTexto}>
                {ordem.status}
              </Text>
            </View>
          </View>

          <View style={styles.infoLinha}>
            <Ionicons
              name="car-sport-outline"
              size={18}
              color="#64748B"
            />

            <Text style={styles.info}>
              {ordem.veiculo} • {ordem.placa}
            </Text>
          </View>

          <View style={styles.infoLinha}>
            <Ionicons
              name="calendar-outline"
              size={18}
              color="#64748B"
            />

            <Text style={styles.info}>
              {ordem.data}
            </Text>
          </View>
        </View>

        <Text style={styles.secaoTitulo}>
  Serviços executados
</Text>

{ordem.servicos && ordem.servicos.length > 0 ? (
  ordem.servicos.map((item) => (
    <View key={item.id} style={styles.itemDetalheCard}>
      <View style={styles.itemDetalheInfo}>
        <Text style={styles.itemDetalheTitulo}>
          {item.descricao}
        </Text>

        <Text style={styles.itemDetalheSubtitulo}>
          {item.quantidade} x R$ {item.valorUnitario
            .toFixed(2)
            .replace('.', ',')}
        </Text>
      </View>

      <Text style={styles.itemDetalheValor}>
        R$ {(item.quantidade * item.valorUnitario)
          .toFixed(2)
          .replace('.', ',')}
      </Text>
    </View>
  ))
) : (
  <View style={styles.card}>
    <Text style={styles.valorTexto}>
      {ordem.servico}
    </Text>
  </View>
)}

{ordem.pecas && ordem.pecas.length > 0 && (
  <>
    <Text style={styles.secaoTitulo}>
      Peças e materiais
    </Text>

    {ordem.pecas.map((item) => (
      <View key={item.id} style={styles.itemDetalheCard}>
        <View style={styles.itemDetalheInfo}>
          <Text style={styles.itemDetalheTitulo}>
            {item.descricao}
          </Text>

          <Text style={styles.itemDetalheSubtitulo}>
            {item.quantidade} x R$ {item.valorUnitario
              .toFixed(2)
              .replace('.', ',')}
          </Text>
        </View>

        <Text style={styles.itemDetalheValor}>
          R$ {(item.quantidade * item.valorUnitario)
            .toFixed(2)
            .replace('.', ',')}
        </Text>
      </View>
    ))}
  </>
)}

<Text style={styles.secaoTitulo}>
  Dados da ordem
</Text>

<View style={styles.card}>
  <View style={styles.resumoLinha}>
    <Text style={styles.resumoLabel}>
      Mão de obra
    </Text>

    <Text style={styles.resumoValor}>
      R$ {(ordem.maoDeObra || 0)
        .toFixed(2)
        .replace('.', ',')}
    </Text>
  </View>

  <View style={styles.resumoLinha}>
    <Text style={styles.resumoLabel}>
      Desconto
    </Text>

    <Text style={styles.resumoValor}>
      - R$ {(ordem.desconto || 0)
        .toFixed(2)
        .replace('.', ',')}
    </Text>
  </View>

  <View style={styles.resumoLinha}>
    <Text style={styles.resumoLabel}>
      Quilometragem de entrada
    </Text>

    <Text style={styles.resumoValor}>
      {ordem.quilometragemEntrada
        ? `${ordem.quilometragemEntrada} km`
        : 'Não informada'}
    </Text>
  </View>

  <View style={styles.resumoLinha}>
    <Text style={styles.resumoLabel}>
      Data de entrada
    </Text>

    <Text style={styles.resumoValor}>
      {ordem.dataEntrada || ordem.data}
    </Text>
  </View>

  {ordem.dataConclusao ? (
    <View style={styles.resumoLinha}>
      <Text style={styles.resumoLabel}>
        Data de conclusão
      </Text>

      <Text style={styles.resumoValor}>
        {ordem.dataConclusao}
      </Text>
    </View>
  ) : null}
</View>

<Text style={styles.secaoTitulo}>
  Total
</Text>

<View style={styles.cardValor}>
  <View>
    <Text style={styles.rotulo}>
      Valor total da ordem
    </Text>

    <Text style={styles.valor}>
      {ordem.valor.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
      })}
    </Text>
  </View>

  <View style={styles.valorIcon}>
    <Ionicons
      name="cash-outline"
      size={25}
      color="#087EA4"
    />
  </View>
</View>

{ordem.descricao || ordem.observacoes ? (
  <>
    <Text style={styles.secaoTitulo}>
      Observações
    </Text>

    <View style={styles.card}>
      {ordem.descricao ? (
        <>
          <Text style={styles.rotulo}>
            Descrição
          </Text>

          <Text style={styles.descricao}>
            {ordem.descricao}
          </Text>
        </>
      ) : null}

      {ordem.observacoes ? (
        <>
          <Text style={styles.rotuloObservacao}>
            Observações adicionais
          </Text>

          <Text style={styles.descricao}>
            {ordem.observacoes}
          </Text>
        </>
      ) : null}
    </View>
  </>
) : null}

        <Text style={styles.secaoTitulo}>
          Alterar status
        </Text>

        <View style={styles.statusLista}>
          {STATUS.map((item) => {
            const ativo = ordem.status === item;

            return (
              <TouchableOpacity
                key={item}
                style={[
                  styles.statusBotao,
                  ativo && styles.statusBotaoAtivo,
                ]}
                onPress={() => alterarStatus(item)}
              >
                <View
                  style={[
                    styles.statusIcone,
                    ativo && styles.statusIconeAtivo,
                  ]}
                >
                  <Ionicons
                    name={
                      item === 'Concluído'
                        ? 'checkmark-circle-outline'
                        : item === 'Em execução'
                        ? 'construct-outline'
                        : item === 'Agendado'
                        ? 'calendar-outline'
                        : 'time-outline'
                    }
                    size={21}
                    color={
                      ativo ? '#FFFFFF' : '#087EA4'
                    }
                  />
                </View>

                <Text
                  style={[
                    styles.statusBotaoTexto,
                    ativo && styles.statusBotaoTextoAtivo,
                  ]}
                >
                  {item}
                </Text>

                {ativo && (
                  <Ionicons
                    name="checkmark"
                    size={21}
                    color="#087EA4"
                  />
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.aviso}>
          <Ionicons
            name="information-circle-outline"
            size={21}
            color="#087EA4"
          />

          <Text style={styles.avisoTexto}>
            Ao marcar a ordem como Concluído, o valor
            passa a ser considerado no faturamento do
            Dashboard.
          </Text>
        </View>
        <TouchableOpacity
  style={styles.botaoPDF}
  onPress={gerarPDF}
>
  <Ionicons
    name="document-text-outline"
    size={20}
    color="#FFFFFF"
  />

  <Text style={styles.botaoPDFTexto}>
    GERAR PDF DA ORDEM
  </Text>
</TouchableOpacity>
<TouchableOpacity
  style={styles.botaoEditar}
  onPress={() =>
    router.push({
      pathname: '/editar-ordem',
      params: { id: ordem.id },
    })
  }
>
  <Ionicons
    name="create-outline"
    size={20}
    color="#FFFFFF"
  />

  <Text style={styles.botaoEditarTexto}>
    EDITAR ORDEM DE SERVIÇO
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
            EXCLUIR ORDEM DE SERVIÇO
          </Text>
        </TouchableOpacity>
      </ScrollView>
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

  cardPrincipal: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
  },

  cardTopo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 14,
  },

  rotulo: {
    color: '#64748B',
    fontSize: 10,
    fontWeight: '700',
  },

  cliente: {
    color: '#0F172A',
    fontSize: 20,
    fontWeight: '800',
    marginTop: 3,
  },

  statusAtual: {
    backgroundColor: '#E5F6FC',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 9,
  },

  statusAtualTexto: {
    color: '#087EA4',
    fontSize: 10,
    fontWeight: '800',
  },

  infoLinha: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },

  info: {
    color: '#64748B',
    fontSize: 12,
    marginLeft: 7,
  },

  secaoTitulo: {
    color: '#0F172A',
    fontSize: 16,
    fontWeight: '800',
    marginTop: 20,
    marginBottom: 10,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 17,
  },

  valorTexto: {
    color: '#0F172A',
    fontSize: 15,
    fontWeight: '700',
    marginTop: 5,
  },

  rotuloDescricao: {
    color: '#64748B',
    fontSize: 10,
    fontWeight: '700',
    marginTop: 18,
  },

  descricao: {
    color: '#475569',
    fontSize: 12,
    lineHeight: 18,
    marginTop: 5,
  },

  cardValor: {
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 17,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  valor: {
    color: '#0F172A',
    fontSize: 25,
    fontWeight: '800',
    marginTop: 3,
  },

  valorIcon: {
    width: 50,
    height: 50,
    borderRadius: 15,
    backgroundColor: '#E5F6FC',
    alignItems: 'center',
    justifyContent: 'center',
  },

  statusLista: {
    gap: 9,
  },

  statusBotao: {
    minHeight: 58,
    borderRadius: 15,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
  },

  statusBotaoAtivo: {
    borderWidth: 1,
    borderColor: '#087EA4',
  },

  statusIcone: {
    width: 39,
    height: 39,
    borderRadius: 12,
    backgroundColor: '#E5F6FC',
    alignItems: 'center',
    justifyContent: 'center',
  },

  statusIconeAtivo: {
    backgroundColor: '#087EA4',
  },

  statusBotaoTexto: {
    flex: 1,
    color: '#334155',
    fontSize: 13,
    fontWeight: '700',
    marginLeft: 12,
  },

  statusBotaoTextoAtivo: {
    color: '#087EA4',
  },

  aviso: {
    backgroundColor: '#E5F6FC',
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    marginTop: 20,
  },

  avisoTexto: {
    flex: 1,
    color: '#475569',
    fontSize: 11,
    lineHeight: 16,
    marginLeft: 9,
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
    marginTop: 20,
    gap: 8,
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
  itemDetalheCard: {
  backgroundColor: '#FFFFFF',
  borderRadius: 14,
  padding: 14,
  marginBottom: 9,
  flexDirection: 'row',
  alignItems: 'center',
  borderWidth: 1,
  borderColor: '#E2E8F0',
},

itemDetalheInfo: {
  flex: 1,
},

itemDetalheTitulo: {
  color: '#0F172A',
  fontSize: 13,
  fontWeight: '700',
},

itemDetalheSubtitulo: {
  color: '#64748B',
  fontSize: 10,
  marginTop: 3,
},

itemDetalheValor: {
  color: '#0F172A',
  fontSize: 13,
  fontWeight: '800',
},

resumoLinha: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  paddingVertical: 8,
  borderBottomWidth: 1,
  borderBottomColor: '#F1F5F9',
},

resumoLabel: {
  color: '#64748B',
  fontSize: 11,
},

resumoValor: {
  color: '#0F172A',
  fontSize: 11,
  fontWeight: '700',
},

rotuloObservacao: {
  color: '#64748B',
  fontSize: 10,
  fontWeight: '700',
  marginTop: 16,
},
botaoPDF: {
  height: 55,
  backgroundColor: '#081C2C',
  borderRadius: 14,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
  marginTop: 20,
  marginBottom: 10,
},

botaoPDFTexto: {
  color: '#FFFFFF',
  fontSize: 12,
  fontWeight: '800',
},
botaoEditar: {
  height: 55,
  backgroundColor: '#087EA4',
  borderRadius: 14,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
  marginTop: 20,
},

botaoEditarTexto: {
  color: '#FFFFFF',
  fontSize: 12,
  fontWeight: '800',
},
});