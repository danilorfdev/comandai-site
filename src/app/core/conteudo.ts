/**
 * Conteúdo usado em mais de uma página (e nos dados estruturados do Google):
 * planos e perguntas frequentes. Mudou um preço? Muda só aqui.
 */
export interface Plano {
  id: string;
  nome: string;
  publico: string;
  /** Centavos. */
  mensal: number;
  /** Centavos por mês no plano anual (cobrado 12x esse valor de uma vez). */
  anual: number;
  destaque?: boolean;
  /** Frase acima da lista: "Tudo do Essencial, mais:". Vazio no primeiro plano. */
  inclui: string;
  itens: { forte: string; resto: string }[];
}

/**
 * O que cada plano tem. Espelha o cadastro de planos do comandai-api
 * (migrations/…-CadastroDePlanos.ts e planos/funcionalidades.ts): o Essencial
 * roda a operação inteira; o Profissional soma salão, caixa e gestão; o Ilimitado
 * tira os limites e traz implantação acompanhada. Mudou lá? Mude aqui e na COMPARACAO.
 */
export const PLANOS: Plano[] = [
  {
    id: 'essencial', nome: 'Essencial', publico: 'Lanchonete, açaí, bar pequeno', mensal: 8990, anual: 7490,
    inclui: '',
    itens: [
      { forte: 'Até 15 mesas', resto: 'e 3 usuários' },
      { forte: 'Cardápio digital por QR Code,', resto: 'com fotos, adicionais e observações' },
      { forte: 'Mesa protegida', resto: 'e "Pedir a conta" pelo celular' },
      { forte: 'Tela da cozinha', resto: 'com alarme e "O que acabou?"' },
      { forte: 'Via impressa', resto: 'em impressora de 80 mm' },
      { forte: 'Garçom no celular', resto: 'e venda de balcão' },
      { forte: 'Caixa com Pix, dinheiro e cartão,', resto: 'desconto e valor por pessoa' },
      { forte: 'Painel de hoje', resto: 'e histórico dos últimos 30 dias' },
      { forte: 'Primeiro acesso guiado', resto: 'e suporte por WhatsApp' },
    ],
  },
  {
    id: 'profissional', nome: 'Profissional', publico: 'Restaurante e pizzaria de porte médio', mensal: 14990, anual: 12490, destaque: true,
    inclui: 'Tudo do Essencial, mais:',
    itens: [
      { forte: 'Até 50 mesas', resto: 'e 10 usuários' },
      { forte: 'Mapa visual do salão', resto: 'com editor' },
      { forte: 'Mover e juntar mesas', resto: '' },
      { forte: 'Conta separada', resto: 'e pagamento misto' },
      { forte: 'Impressão automática', resto: 'separando cozinha e bar' },
      { forte: 'Tempo de preparo', resto: 'por item, com alerta de atraso' },
      { forte: 'Destaques e promoções', resto: 'no cardápio' },
      { forte: 'Perfil gerente', resto: 'na equipe' },
      { forte: 'Painel completo', resto: 'e histórico sem limite de tempo' },
    ],
  },
  {
    id: 'ilimitado', nome: 'Ilimitado', publico: 'Casas grandes e alto movimento', mensal: 24990, anual: 20790,
    inclui: 'Tudo do Profissional, mais:',
    itens: [
      { forte: 'Mesas e usuários', resto: 'sem limite' },
      { forte: 'Implantação acompanhada', resto: 'pela nossa equipe' },
      { forte: 'Suporte prioritário', resto: '' },
    ],
  },
];

/** Célula da comparação: incluso, não incluso, em breve, ou um texto (limites, suporte). */
export type Celula = 'sim' | 'nao' | 'breve' | string;
export interface LinhaComparacao { nome: string; valores: [Celula, Celula, Celula] }
export interface GrupoComparacao { nome: string; linhas: LinhaComparacao[] }

/** Tabela "Compare os planos", na ordem Essencial, Profissional, Ilimitado. */
export const COMPARACAO: GrupoComparacao[] = [
  {
    nome: 'Limites', linhas: [
      { nome: 'Mesas', valores: ['até 15', 'até 50', 'sem limite'] },
      { nome: 'Usuários da equipe', valores: ['3', '10', 'sem limite'] },
    ],
  },
  {
    nome: 'Cliente na mesa', linhas: [
      { nome: 'Cardápio digital por QR Code, com fotos, adicionais e observações', valores: ['sim', 'sim', 'sim'] },
      { nome: 'Mesa protegida (QR único, salão confirma, código da mesa)', valores: ['sim', 'sim', 'sim'] },
      { nome: '"Minha conta" e "Pedir a conta" pelo celular', valores: ['sim', 'sim', 'sim'] },
      { nome: 'Destaques e promoções no cardápio', valores: ['nao', 'sim', 'sim'] },
      { nome: 'Chamar garçom pelo celular', valores: ['breve', 'breve', 'breve'] },
    ],
  },
  {
    nome: 'Cozinha', linhas: [
      { nome: 'Fila em tempo real com alarme e "O que acabou?"', valores: ['sim', 'sim', 'sim'] },
      { nome: 'Via impressa com um clique (80 mm)', valores: ['sim', 'sim', 'sim'] },
      { nome: 'Impressão automática por setor (cozinha e bar)', valores: ['nao', 'sim', 'sim'] },
      { nome: 'Tempo de preparo por item, com alerta de atraso', valores: ['nao', 'sim', 'sim'] },
    ],
  },
  {
    nome: 'Salão e caixa', linhas: [
      { nome: 'Salão em lista: abrir, liberar e fechar mesa', valores: ['sim', 'sim', 'sim'] },
      { nome: 'Receber (Pix, dinheiro, débito, crédito), desconto e conferência', valores: ['sim', 'sim', 'sim'] },
      { nome: 'Valor por pessoa na conferência', valores: ['sim', 'sim', 'sim'] },
      { nome: 'Mapa visual do salão e editor do mapa', valores: ['nao', 'sim', 'sim'] },
      { nome: 'Mover e juntar mesas', valores: ['nao', 'sim', 'sim'] },
      { nome: 'Conta separada e pagamento misto', valores: ['nao', 'sim', 'sim'] },
    ],
  },
  {
    nome: 'Equipe e pedidos', linhas: [
      { nome: 'Garçom e balcão lançam pedido pelo celular', valores: ['sim', 'sim', 'sim'] },
      { nome: 'Perfis dono, caixa, garçom e cozinha', valores: ['sim', 'sim', 'sim'] },
      { nome: 'Perfil gerente', valores: ['nao', 'sim', 'sim'] },
    ],
  },
  {
    nome: 'Cadastro', linhas: [
      { nome: 'Cardápio, adicionais, fotos e "em falta"', valores: ['sim', 'sim', 'sim'] },
      { nome: 'Mesas e QR Codes (gerar e imprimir)', valores: ['sim', 'sim', 'sim'] },
    ],
  },
  {
    nome: 'Gestão', linhas: [
      { nome: 'Painel de hoje (faturamento e ticket médio)', valores: ['sim', 'sim', 'sim'] },
      { nome: 'Painel completo (mais vendidos, formas de pagamento, últimos 7 dias, comparação com a semana anterior)', valores: ['nao', 'sim', 'sim'] },
      { nome: 'Histórico de contas', valores: ['últimos 30 dias', 'completo', 'completo'] },
      { nome: 'Exportar relatórios em planilha', valores: ['nao', 'breve', 'breve'] },
      { nome: 'Várias lojas na mesma conta', valores: ['nao', 'nao', 'breve'] },
    ],
  },
  {
    nome: 'Suporte', linhas: [
      { nome: 'Primeiro acesso guiado, termos e suporte por WhatsApp', valores: ['sim', 'sim', 'sim'] },
      { nome: 'Implantação acompanhada e suporte prioritário', valores: ['nao', 'nao', 'sim'] },
    ],
  },
];

export const menorPreco = Math.min(...PLANOS.map((p) => p.anual));
export const maiorPreco = Math.max(...PLANOS.map((p) => p.mensal));

/** "74,90" a partir de centavos. */
export const brl = (centavos: number) =>
  (centavos / 100).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export interface Pergunta { pergunta: string; resposta: string }
export interface GrupoPerguntas { id: string; nome: string; perguntas: Pergunta[] }

export const DUVIDAS: GrupoPerguntas[] = [
  {
    id: 'comecar', nome: 'Começando', perguntas: [
      { pergunta: 'Quanto tempo leva para começar a usar?', resposta: 'O cadastro leva poucos minutos e já cria as mesas. Depois é montar o cardápio e imprimir os QR Codes. Dá para receber o primeiro pedido no mesmo dia.' },
      { pergunta: 'Preciso instalar alguma coisa?', resposta: 'Não. O Comandaí funciona no navegador. Na cozinha e no salão, você pode instalar como app no tablet ou no celular para abrir mais rápido.' },
      { pergunta: 'Funciona para qualquer tipo de restaurante?', resposta: 'Funciona para quem atende na mesa: lanchonete, hamburgueria, pizzaria, bar, restaurante, açaí, espetinho. Ainda não temos delivery nem integração com o iFood.' },
    ],
  },
  {
    id: 'mesa', nome: 'Na mesa', perguntas: [
      { pergunta: 'O cliente precisa baixar app ou criar conta?', resposta: 'Não. Ele aponta a câmera para o QR Code e o cardápio abre no navegador. Pode informar o nome, se quiser.' },
      { pergunta: 'Várias pessoas da mesma mesa podem pedir?', resposta: 'Podem. Quem abriu a mesa vê um código de 4 números no celular. Os outros digitam esse código e todos pedem na mesma conta.' },
      { pergunta: 'E se alguém fotografar o QR Code e pedir de casa?', resposta: 'Não funciona. O primeiro pedido de uma mesa livre só vai para a cozinha depois que a equipe libera a mesa, e quem chega depois precisa do código.' },
      { pergunta: 'E o cliente que não quer usar o celular?', resposta: 'O garçom lança o pedido pelo celular dele, e o pedido segue o mesmo caminho até a cozinha.' },
    ],
  },
  {
    id: 'equipe', nome: 'Cozinha e equipe', perguntas: [
      { pergunta: 'Como a cozinha fica sabendo do pedido?', resposta: 'O pedido aparece na hora na tela da cozinha, com alarme sonoro. A tela também avisa quando um pedido está demorando.' },
      { pergunta: 'Dá para imprimir o pedido?', resposta: 'Dá. A via da cozinha e a conferência da conta saem com um clique em impressora térmica de 80 mm, pelo próprio navegador. A partir do Profissional, a via sai sozinha, separando cozinha e bar.' },
      { pergunta: 'Quantas pessoas da equipe podem usar?', resposta: 'Depende do plano: 3 no Essencial, 10 no Profissional e sem limite no Ilimitado. Cada pessoa tem o próprio login e perfil (dono, caixa, garçom ou cozinha; o perfil gerente vem a partir do Profissional).' },
      { pergunta: 'E se um item acabar no meio do serviço?', resposta: 'Marque como esgotado com um toque e ele some do cardápio do cliente na hora. O mesmo vale para adicionais, como o bacon.' },
    ],
  },
  {
    id: 'planos', nome: 'Planos e pagamento', perguntas: [
      { pergunta: 'Quanto custa?', resposta: `A partir de R$ ${brl(menorPreco)} por mês no plano anual do Essencial, que já faz o ciclo completo da mesa: cardápio digital por QR Code, cozinha e conta fechada. O Profissional soma o mapa do salão, a conta separada, a impressão automática e o painel completo; o Ilimitado tira os limites e inclui implantação acompanhada.` },
      { pergunta: 'Preciso de cartão de crédito para testar?', resposta: 'Não. Você cria a conta, usa por 14 dias com o plano Profissional liberado e só escolhe o plano se quiser continuar.' },
      { pergunta: 'Qual plano o teste grátis libera?', resposta: 'O teste libera o Profissional por 14 dias, para você conhecer tudo. No fim, escolhe o plano que cabe no seu salão; nada do que foi cadastrado se perde.' },
      { pergunta: 'Posso trocar de plano depois?', resposta: 'Pode, a qualquer momento: é só falar com o nosso suporte e a gente muda o plano da sua conta. Nada do que já está cadastrado se perde.' },
      { pergunta: 'Como funciona o pagamento?', resposta: 'No mensal, a cobrança é feita todo mês. No anual, você paga os 12 meses de uma vez, à vista ou no Pix, e economiza o equivalente a 2 meses.' },
      { pergunta: 'Tem fidelidade ou multa para cancelar?', resposta: 'Não. Você cancela quando quiser, sem multa, pelo e-mail do suporte, e o acesso vale até o fim do período já pago (o mês, no mensal; os 12 meses, no anual), sem devolução proporcional.' },
      { pergunta: 'O que acontece se eu não pagar?', resposta: 'Quando a assinatura vence, a equipe deixa de entrar e o QR das mesas para de aceitar pedidos. Seus dados ficam guardados e tudo volta assim que o pagamento é feito.' },
      { pergunta: 'O sistema emite nota fiscal?', resposta: 'Ainda não. O Comandaí imprime a conferência da conta, que não é documento fiscal. Se você já tem um emissor, continua usando ele.' },
    ],
  },
  {
    id: 'dados', nome: 'Segurança e dados', perguntas: [
      { pergunta: 'Os dados do meu restaurante ficam seguros?', resposta: 'Ficam. Cada restaurante só enxerga os próprios dados, as senhas são guardadas criptografadas e todo o acesso é por conexão segura (HTTPS).' },
      { pergunta: 'Onde os dados ficam guardados?', resposta: 'Em servidores no Brasil, com cópia de segurança diária. Os detalhes estão na Política de privacidade.' },
      { pergunta: 'E se eu cancelar?', resposta: 'O acesso é bloqueado no fim do período pago, mas nada é apagado na hora: os dados são excluídos em até 90 dias. Antes disso, você pode pedir uma cópia do cardápio, dos pedidos e das vendas, ou a exclusão imediata.' },
    ],
  },
];

/** Perguntas da página de planos (as do grupo "Planos e pagamento", sem repetir o preço). */
export const DUVIDAS_PLANOS = DUVIDAS.find((g) => g.id === 'planos')!.perguntas.filter((p) => p.pergunta !== 'Quanto custa?');
