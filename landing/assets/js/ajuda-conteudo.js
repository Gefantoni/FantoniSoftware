/*
 * Conteúdo do Treinamento (/treinamento) e do Suporte (/suporte).
 *
 * É o único lugar para editar aulas e dúvidas: as duas páginas leem daqui.
 * - Texto entre **asteriscos duplos** vira negrito.
 * - "aula" numa dúvida é o id da aula que ensina aquilo (vira o botão "Ver o passo a passo").
 * - "termos" são palavras que o cliente pode digitar na busca e que não aparecem no texto.
 * - "imagem" num bloco é o print da tela (pasta assets/treinamento/pdvmais, sem a extensão).
 *
 * Origem: trilha do painel antigo (central-negocio-old/frontend/painel/videoaulas.html),
 * escrita para o PDV+. Textos e prints conferidos no PDV+ 20.5.2 (conta de demonstração,
 * dez/2026). Link e PDV+ são a mesma plataforma; conferir os nomes dos botões no Link.
 */
window.FS_AJUDA = {
  whatsapp: '5551996034862',

  modulos: [
    { id: 'comeco', titulo: 'Primeiros passos' },
    { id: 'caixa', titulo: 'Caixa e vendas' },
    { id: 'restaurante', titulo: 'Mesas e comandas' },
    { id: 'produtos', titulo: 'Produtos e estoque' },
    { id: 'config', titulo: 'Configurações' },
    { id: 'gestao', titulo: 'Clientes e relatórios' }
  ],

  aulas: [
    {
      id: 'ativar-conta',
      modulo: 'comeco',
      titulo: 'Ativar a conta e configurar o início',
      resumo: 'Ativação, dados da empresa, primeiro usuário e banco em nuvem.',
      minutos: 5,
      blocos: [
        {
          titulo: 'Ativando a conta',
          passos: [
            'Abra o sistema. Na tela inicial, clique em **Ativar conta**.',
            'Informe o CPF ou o CNPJ da empresa e clique em **Ativar**.',
            'Chega um **código de verificação** no seu e-mail. Digite o código na tela e pronto.'
          ]
        },
        {
          titulo: 'Configurações iniciais',
          passos: [
            '**NFC-e:** se a sua empresa precisa emitir nota fiscal, configure aqui. Se não precisa, clique em **Pular**.',
            '**Dados da empresa:** escolha se é **Varejo** ou **Bares e Restaurantes** e preencha os dados.',
            '**Usuário:** crie o seu usuário de administrador.'
          ]
        },
        {
          titulo: 'Ligando a nuvem (para usar em mais de um aparelho)',
          passos: [
            'Na tela inicial, clique em **Config**.',
            'Entre em **Sincronização** e ligue **Habilitar**.',
            'Em **Ambiente do servidor**, deixe **Nuvem** e salve no **✓**, no canto de cima.',
            'Quando aparecer **Sincronizado**, todos os seus aparelhos passam a usar os mesmos dados.'
          ],
          imagem: { src: '59-config-sincronizacao', alt: 'Tela de Sincronização do PDV+ com a nuvem ligada' }
        }
      ],
      avisos: [
        { tipo: 'dica', texto: 'Seu acesso já foi liberado pela nossa equipe. Basta usar o código que chegou no e-mail.' },
        { tipo: 'info', texto: 'Dá para fazer as configurações iniciais depois, em **Config**, na tela inicial.' },
        { tipo: 'ok', texto: 'Com a nuvem ligada, as vendas do caixa aparecem no painel online na hora.' }
      ]
    },
    {
      id: 'visao-geral',
      modulo: 'comeco',
      titulo: 'Visão geral do sistema',
      resumo: 'Veja o sistema funcionando do começo ao fim antes de começar.',
      minutos: 15,
      video: { id: 'flNkuKC8J2g', inicio: 622 },
      blocos: [],
      avisos: [
        { tipo: 'dica', texto: 'Assista antes de seguir. O vídeo mostra tudo o que as próximas aulas ensinam.' }
      ]
    },
    {
      id: 'cadastrar-produto',
      modulo: 'comeco',
      titulo: 'Cadastrar o primeiro produto',
      resumo: 'Descrição, grupo, preços, estoque e foto.',
      minutos: 4,
      blocos: [
        {
          titulo: 'Novo produto',
          passos: [
            'Na tela inicial, clique em **Produtos**.',
            'Clique no botão **+**, no canto de baixo, para começar o cadastro.',
            '**Foto:** clique no **+** embaixo da câmera para colocar a imagem do produto.',
            '**Descrição:** o nome do produto. Se quiser, preencha também a **Descrição detalhada**.',
            '**Unidade**, **Grupo** e **Subgrupo:** os três são obrigatórios.',
            '**Estoque** e **Estoque mínimo:** a quantidade que você tem e o mínimo para o aviso.',
            '**Preços:** preço de custo, outros custos, margem e preço de venda. Preencha a margem e o preço de venda é calculado.',
            'Salve no **✓**, no canto de cima.'
          ],
          imagem: { src: '12-produto-novo-topo', alt: 'Tela de cadastro de produto do PDV+' }
        },
        {
          titulo: 'Mais opções do produto',
          passos: [
            'Mais abaixo ficam as opções que abrem e fecham: **Multissabor**, **Complementos do subgrupo**, **Plataformas de venda**, **Códigos de barras**, **Ponto de impressão** e **Produção**.',
            'Em **Códigos de barras**, cadastre o código para vender passando o leitor.'
          ],
          imagem: { src: '13-produto-novo-precos', alt: 'Preços e opções extras no cadastro de produto do PDV+' }
        }
      ],
      avisos: [
        { tipo: 'dica', texto: 'Dá para **duplicar** um produto pelo ícone de copiar, no canto de cima. Duplique o "Pastel de Carne" para criar o "Pastel de Frango": preço, grupo e foto vêm junto.' },
        { tipo: 'info', texto: 'Produto com código de barras pode usar o **cadastro automático**: o sistema busca os dados pela internet.' },
        { tipo: 'dica', texto: 'Produto com foto é achado mais rápido na hora de vender.' }
      ]
    },
    {
      id: 'video-caixa',
      modulo: 'caixa',
      titulo: 'Módulo Caixa em vídeo',
      resumo: 'Tutorial completo do módulo Caixa do PDV+.',
      video: { id: 'tkfz18HZEB0' },
      blocos: [],
      avisos: [
        { tipo: 'dica', texto: 'Assista ao vídeo com o sistema aberto e acompanhe cada passo na sua tela.' }
      ]
    },
    {
      id: 'abrir-fechar-caixa',
      modulo: 'caixa',
      titulo: 'Abrir e fechar o caixa',
      resumo: 'Como começar e encerrar o dia de vendas.',
      minutos: 3,
      blocos: [
        {
          titulo: 'Abrir o caixa',
          passos: [
            'Na tela inicial, clique em **Caixa**.',
            'Aparece a janela de **Abertura do caixa**.',
            'Se quiser, informe o **suprimento** (o dinheiro que fica para troco).',
            'Clique em **Abrir caixa** e depois em **OK**.'
          ]
        },
        {
          titulo: 'Fechar o caixa',
          passos: [
            'Dentro do Caixa, clique no **Menu** (as três linhas, no canto de cima).',
            'Em **Outras operações**, escolha **Totais em caixa**.',
            'Confira os valores de cada forma de pagamento.',
            'Clique em **Fechar caixa**, depois **Confirmar** e **OK**.'
          ],
          imagem: { src: '47-caixa-totais', alt: 'Totais em caixa do PDV+ com o botão Fechar caixa' }
        }
      ],
      avisos: [
        { tipo: 'dica', texto: '**Suprimento** é o dinheiro de troco. Se não precisar, deixe R$ 0,00.' },
        { tipo: 'atencao', texto: 'Ao fechar o caixa, os totais do dia são zerados. Feche só no fim do expediente.' }
      ]
    },
    {
      id: 'fazer-venda',
      modulo: 'caixa',
      titulo: 'Fazer uma venda',
      resumo: 'Do produto ao pagamento: dinheiro, cartão e Pix. E como excluir uma venda.',
      minutos: 4,
      blocos: [
        {
          titulo: 'Venda rápida',
          passos: [
            'Abra o **Caixa**.',
            'Busque o produto pelo nome ou passe o código de barras no leitor.',
            'Clique no produto para adicionar. Clique de novo para aumentar a quantidade.',
            'Clique em **F9 - Pagamento** (ou aperte **F9**).',
            'Escolha a forma: **Dinheiro** (tecla D), **Cartão** (C), **Crediário** (N) ou **Pix** (P).',
            'Clique em **Finalizar** (ou aperte **Enter** ou **F9**).'
          ],
          imagem: { src: '42-caixa-pagamento', alt: 'Tela de pagamento do PDV+ com as formas de pagamento' }
        },
        {
          titulo: 'Mudar um item da venda',
          passos: [
            'No resumo da venda, à direita, clique no item.',
            'Escolha **Desconto**, **Quantidade**, **Complementos**, **Observação** ou **Deletar item**.',
            'Para dar desconto na venda inteira, aperte **F6** na tela de pagamento.'
          ],
          imagem: { src: '45-caixa-opcoes-item', alt: 'Opções de um item da venda no Caixa do PDV+' }
        },
        {
          titulo: 'Pagamento no Pix',
          passos: [
            'Escolha **Pix** como forma de pagamento.',
            'O sistema mostra o QR Code da sua chave Pix.',
            'O cliente lê o código e paga. Confira o recebimento no app do seu banco e finalize.'
          ]
        },
        {
          titulo: 'Excluir uma venda',
          passos: [
            'No Caixa, clique no **Menu** e depois em **Buscar negociações**.',
            'Escolha a venda e clique em **Excluir**, depois **Confirmar**.',
            'Para desistir da venda que ainda está aberta, use **Menu** e **Cancelar operação**.'
          ],
          imagem: { src: '43-caixa-menu-1', alt: 'Menu do Caixa do PDV+ com Buscar negociações' }
        }
      ],
      avisos: [
        { tipo: 'dica', texto: 'Com leitor de código de barras, é só passar o produto que ele entra na venda.' },
        { tipo: 'atencao', texto: 'Se a venda teve NFC-e, a nota só pode ser cancelada na Sefaz até **30 minutos** depois de emitida.' }
      ]
    },
    {
      id: 'video-mesas',
      modulo: 'restaurante',
      titulo: 'Módulo Mesas e comandas em vídeo',
      resumo: 'Tutorial completo do módulo de comandas e mesas.',
      video: { id: 'bF5HNgGPdx4' },
      blocos: [],
      avisos: [
        { tipo: 'dica', texto: 'Assista ao vídeo com o sistema aberto e acompanhe cada passo na sua tela.' }
      ]
    },
    {
      id: 'configurar-mesas',
      modulo: 'restaurante',
      titulo: 'Configurar mesas e comandas',
      resumo: 'Ligue o atendimento por mesa ou comanda e a taxa de serviço.',
      minutos: 3,
      blocos: [
        {
          titulo: 'Como ligar',
          passos: [
            'Na tela inicial, clique em **Config** (ícone de engrenagem).',
            'Entre em **Mesas e comandas** e ligue **Habilitar**.',
            'Em **Tipo de atendimento**, escolha **Mesas** ou **Comandas**.',
            'Clique em **Configurar mesas** (ou **Configurar comandas**) e depois no **+**.',
            'Informe o número **Inicial** e o **Final** e clique em **Adicionar**.',
            'Salve no **✓**, no canto de cima.'
          ],
          imagem: { src: '30-config-mesas-comandas', alt: 'Configuração de Mesas e comandas do PDV+' }
        },
        {
          titulo: 'Taxa de serviço (opcional)',
          passos: [
            'Em **Mesas e comandas**, clique em **Configurar taxas de serviço** e no **+**.',
            'Dê um nome e escolha o tipo: **Percentual** (por exemplo, 10%) ou **Valor monetário**.',
            'Informe o valor. Se marcar **Taxa obrigatória**, só um administrador consegue tirar a taxa da conta.',
            'Salve no **✓**.'
          ],
          imagem: { src: '31-config-taxa-servico', alt: 'Cadastro de taxa de serviço do PDV+' }
        },
        {
          titulo: 'Outras opções',
          passos: [
            '**Limitar consumo por atendimento:** passou do limite, precisa da autorização de um administrador.',
            '**Solicitar localização da comanda:** obriga a ligar a comanda a uma mesa ao salvar.'
          ]
        }
      ],
      avisos: [
        { tipo: 'info', texto: 'Esta parte é para **bares e restaurantes**. No varejo, pode pular.' }
      ]
    },
    {
      id: 'atender-mesas',
      modulo: 'restaurante',
      titulo: 'Atender por mesa e comanda',
      resumo: 'Lançar pedidos, deixar a mesa aberta e fechar a conta.',
      minutos: 4,
      blocos: [
        {
          titulo: 'Abrir uma mesa',
          passos: [
            'Na tela inicial, clique em **Mesas** (ou **Comandas**).',
            'Clique na mesa ou busque pelo número no campo **Identificador**.',
            'Adicione os produtos do pedido.',
            'Clique em **Salvar** para sair e deixar a mesa aberta.'
          ]
        },
        {
          titulo: 'Fechar a conta',
          passos: [
            'Entre na mesa e clique em **Pagamento**.',
            'Escolha a forma: Dinheiro, Crediário, Cartão ou Pix.',
            'Para dividir a conta, adicione cada forma de pagamento com o seu valor.',
            'Clique em **Finalizar** para encerrar e liberar a mesa.'
          ]
        },
        {
          titulo: 'Comandas',
          passos: [
            'Na tela inicial, clique em **Comandas**.',
            'As comandas não ficam todas na tela, como as mesas.',
            'Digite o número da comanda no campo **Identificador** e aperte **Enter**.'
          ],
          imagem: { src: '33-comandas', alt: 'Tela de Comandas do PDV+ com o campo Identificador' }
        }
      ],
      avisos: [
        { tipo: 'dica', texto: 'Use **Fechar conta** para travar novos pedidos e manter a mesa ocupada enquanto o cliente paga.' }
      ]
    },
    {
      id: 'video-produtos',
      modulo: 'produtos',
      titulo: 'Módulo Produtos em vídeo',
      resumo: 'Cadastro, edição e exclusão de produtos.',
      video: { id: 'CGaHPJpgCg4' },
      blocos: [],
      avisos: [
        { tipo: 'dica', texto: 'Assista ao vídeo com o sistema aberto e acompanhe cada passo na sua tela.' }
      ]
    },
    {
      id: 'complementos',
      modulo: 'produtos',
      titulo: 'Produtos com complementos',
      resumo: 'Adicionais, bebidas e opções extras no produto.',
      minutos: 4,
      blocos: [
        {
          titulo: 'Criar complementos',
          passos: [
            'Entre em **Produtos** e clique no **+**.',
            'Preencha os dados e escolha o **Subgrupo**. Depois abra **Complementos do subgrupo**.',
            'Clique em **Adicionar complemento** e dê um nome.',
            'Clique em **Adicionar item** para cada opção (por exemplo, "Bacon" ou "Queijo extra").',
            'Informe o nome, o preço e o mínimo e o máximo de escolhas.',
            'Salve o produto no **✓**, no canto de cima.'
          ]
        },
        {
          titulo: 'Usar no caixa',
          passos: [
            'Adicione o produto no Caixa.',
            'No resumo da venda, clique no item e em **Complementos**.',
            'Escolha os complementos e confirme.'
          ],
          imagem: { src: '45-caixa-opcoes-item', alt: 'Opção Complementos de um item no Caixa do PDV+' }
        }
      ],
      avisos: [
        { tipo: 'info', texto: 'Os complementos são do **subgrupo**: todos os produtos do mesmo subgrupo usam os mesmos complementos.' },
        { tipo: 'dica', texto: 'Se o complemento tiver **mínimo obrigatório**, o sistema pede a escolha na hora de adicionar o produto.' }
      ]
    },
    {
      id: 'multissabor',
      modulo: 'produtos',
      titulo: 'Produto com vários sabores',
      resumo: 'Pizza meio a meio, açaí e outros produtos multissabor.',
      minutos: 3,
      blocos: [
        {
          titulo: 'Como cadastrar',
          passos: [
            'Entre em **Produtos**, clique no **+** e dê um nome (por exemplo, "Pizza Grande").',
            'Abra a opção **Multissabor** e ligue **Habilitar**.',
            'Se quiser, marque **Limitar quantidade de sabores** (por exemplo, 2).',
            'Escolha como calcular o preço: **Proporcional** ou **Maior preço**.',
            'Clique em **Adicionar sabor** e marque os produtos que podem ser sabores.',
            'Salve no **✓**, no canto de cima.'
          ],
          imagem: { src: '14-produto-multissabor', alt: 'Opção Multissabor no cadastro de produto do PDV+' }
        }
      ],
      avisos: [
        { tipo: 'info', texto: 'Os sabores são outros produtos já cadastrados. Cadastre os sabores antes.' },
        { tipo: 'dica', texto: 'No Caixa, os produtos multissabor aparecem separados, acima dos outros.' }
      ]
    },
    {
      id: 'video-estoque',
      modulo: 'produtos',
      titulo: 'Módulo Estoque em vídeo',
      resumo: 'Tutorial completo do módulo Estoque do PDV+.',
      video: { id: 'V2LEDmbGjxU' },
      blocos: [],
      avisos: [
        { tipo: 'dica', texto: 'Assista ao vídeo com o sistema aberto e acompanhe cada passo na sua tela.' }
      ]
    },
    {
      id: 'estoque',
      modulo: 'produtos',
      titulo: 'Estoque: balanço e entrada',
      resumo: 'Conferir, ajustar e dar entrada em mercadoria.',
      minutos: 3,
      blocos: [
        {
          titulo: 'Balanço de estoque',
          passos: [
            'Na tela inicial, clique em **Estoque** e depois em **Balanço de estoque**.',
            'Clique no **+** para começar um balanço novo.',
            'Busque o produto pela descrição ou pelo código de barras e informe a **quantidade** contada.',
            'Clique em **Adicionar**. Repita para cada produto.',
            'No fim, clique em **Continuar** para gravar o balanço.'
          ],
          imagem: { src: '22-estoque-balanco-novo', alt: 'Balanço de estoque novo no PDV+' }
        },
        {
          titulo: 'Entrada de mercadoria',
          passos: [
            'Na tela inicial, clique em **Estoque** e depois em **Entrada manual**.',
            'Se quiser, escolha o **Fornecedor** em **Selecionar**.',
            'Busque o produto e informe o **preço de custo** e a **quantidade** que chegou. Clique em **Adicionar**.',
            'Com todos os produtos na lista, clique em **Gerência de custos** para terminar.'
          ],
          imagem: { src: '23-estoque-entrada-nova', alt: 'Entrada manual de mercadoria no PDV+' }
        },
        {
          titulo: 'Mostrar o estoque no Caixa',
          passos: [
            'No Caixa, abra o **Menu** e, em **Opções**, entre em **Customização PDV**.',
            'Ligue **Exibir quantidade de estoque** e, se quiser, **Exibir apenas produtos com estoque**.'
          ]
        }
      ],
      avisos: [
        { tipo: 'dica', texto: 'O estoque baixa sozinho a cada venda finalizada.' },
        { tipo: 'info', texto: 'Em **Estoque** também ficam as **Notas fiscais** de compra e a **Devolução para fornecedor**.' }
      ]
    },
    {
      id: 'video-config',
      modulo: 'config',
      titulo: 'Módulo Configurações em vídeo',
      resumo: 'Tutorial completo do módulo de Configurações.',
      video: { id: 'qs1wGdq7ZDQ' },
      blocos: [],
      avisos: [
        { tipo: 'dica', texto: 'Assista ao vídeo com o sistema aberto e acompanhe cada passo na sua tela.' }
      ]
    },
    {
      id: 'usuarios',
      modulo: 'config',
      titulo: 'Cadastrar funcionários',
      resumo: 'Acesso para cada funcionário, com a permissão certa.',
      minutos: 3,
      blocos: [
        {
          titulo: 'Funções',
          passos: [
            '**Administrador:** acesso a todo o sistema.',
            '**Supervisor:** só autoriza ações de administrador. Não entra no sistema.',
            '**Gerente:** cadastros, movimentações e relatórios. Não mexe nas configurações.',
            '**Caixa:** Caixa, Delivery, Autoatendimento e Mesas e comandas.',
            '**Atendente:** Autoatendimento e Mesas e comandas.'
          ]
        },
        {
          titulo: 'Como cadastrar',
          passos: [
            'Vá em **Config**, **Usuários** e clique no **+**.',
            'Informe **Nome**, **Login**, **Senha** e **Confirmar senha**.',
            'Se o funcionário ganha comissão, informe a porcentagem em **Comissão de venda**.',
            'Escolha a **Função** e salve no **✓**, no canto de cima.'
          ],
          imagem: { src: '58-config-usuario-novo', alt: 'Cadastro de usuário do PDV+ com as funções' }
        }
      ],
      avisos: [
        { tipo: 'dica', texto: 'Para quem fica no balcão, use a função **Caixa**: assim a pessoa não mexe nas configurações.' }
      ]
    },
    {
      id: 'impressora',
      modulo: 'config',
      titulo: 'Configurar a impressora',
      resumo: 'Imprimir o comprovante da venda.',
      minutos: 2,
      blocos: [
        {
          titulo: 'Ligar a impressora',
          passos: [
            'Vá em **Config** e depois em **Impressora**.',
            'Ligue **Habilitar impressão** e escolha **Impressão via USB** ou **Impressão via rede**.',
            'Escolha o **Tamanho bobina** do seu papel. Se a letra sair pequena, marque **Aumentar fonte da impressão**.',
            'Se tiver gaveta de dinheiro ligada na impressora, ligue **Habilitar gaveta de dinheiro**.',
            'Salve no **✓** e faça uma venda para conferir.'
          ],
          imagem: { src: '54-config-impressora', alt: 'Configuração da impressora no PDV+' }
        },
        {
          titulo: 'Imprimir sozinho a cada venda',
          passos: [
            'Vá em **Config** e depois em **Comprovantes**.',
            'Marque o que deve sair impresso sozinho: venda, NFC-e, fechamento de caixa, pedido de atendimento e os outros.',
            'Salve no **✓**.'
          ],
          imagem: { src: '55-config-comprovantes', alt: 'Comprovantes impressos automaticamente no PDV+' }
        }
      ],
      avisos: [
        { tipo: 'dica', texto: 'Impressora térmica (de cupom) é a mais indicada: não usa tinta e é rápida.' }
      ]
    },
    {
      id: 'pix',
      modulo: 'config',
      titulo: 'Cadastrar a chave Pix',
      resumo: 'QR Code do Pix gerado sozinho na venda.',
      minutos: 2,
      blocos: [
        {
          titulo: 'Como cadastrar',
          passos: [
            'Vá em **Config** e depois em **Pix**.',
            'Em **QR Code Pix**, ligue o **Caixa** (e o **Catálogo Online**, se usar).',
            'Escolha o **Tipo de chave** e informe a **Chave pix**.',
            'Preencha o **Nome do beneficiário** e a **Cidade do beneficiário**.',
            'Salve no **✓**. Na próxima venda no Pix, o QR Code aparece sozinho.'
          ],
          imagem: { src: '57-config-pix', alt: 'Configuração do Pix no PDV+' }
        }
      ],
      avisos: [
        { tipo: 'atencao', texto: 'O sistema mostra o QR Code, mas não confirma o pagamento. Confira o recebimento no **app do seu banco**.' },
        { tipo: 'dica', texto: 'Use a chave Pix do **CNPJ da empresa** para o dinheiro cair na conta da empresa.' }
      ]
    },
    {
      id: 'cpf-na-nota',
      modulo: 'config',
      titulo: 'Pedir CPF na nota',
      resumo: 'Perguntar o CPF do cliente ao emitir a NFC-e.',
      minutos: 2,
      blocos: [
        {
          titulo: 'Como ligar',
          passos: [
            'Vá em **Configurações** e depois em **NFC-e**.',
            'Ligue a opção **Solicitar CPF na nota fiscal**.',
            'Ao finalizar uma venda com NFC-e, o sistema pergunta o CPF.',
            'Se o cliente não quiser informar, a venda segue normal.'
          ]
        }
      ],
      avisos: [
        { tipo: 'dica', texto: 'Com o CPF na nota, o cliente participa dos programas de nota premiada do estado.' }
      ]
    },
    {
      id: 'video-clientes',
      modulo: 'gestao',
      titulo: 'Módulo Clientes em vídeo',
      resumo: 'Cadastro e consulta de clientes no PDV+.',
      video: { id: 'v8i_h-TR-7w' },
      blocos: [],
      avisos: [
        { tipo: 'dica', texto: 'Assista ao vídeo com o sistema aberto e acompanhe cada passo na sua tela.' }
      ]
    },
    {
      id: 'video-relatorios',
      modulo: 'gestao',
      titulo: 'Módulo Relatórios em vídeo',
      resumo: 'Como consultar os relatórios do PDV+.',
      video: { id: 'F55d-txZ-Bs' },
      blocos: [],
      avisos: [
        { tipo: 'dica', texto: 'Assista ao vídeo com o sistema aberto e acompanhe cada passo na sua tela.' }
      ]
    }
  ],

  duvidas: [
    {
      pergunta: 'Como ativo o sistema pela primeira vez?',
      resposta: 'Na tela inicial, clique em **Ativar conta**, informe o CPF ou CNPJ e digite o código que chega no seu e-mail.',
      aula: 'ativar-conta',
      termos: 'ativacao instalar comecar primeiro acesso codigo email login entrar'
    },
    {
      pergunta: 'O código de ativação não chegou no e-mail',
      resposta: 'Procure também na caixa de **spam** e em **promoções**. Se não estiver lá, chame o suporte no WhatsApp para conferirmos o e-mail cadastrado.',
      termos: 'codigo verificacao email nao chegou spam ativar'
    },
    {
      pergunta: 'Como uso o sistema em mais de um aparelho?',
      resposta: 'Ligue a nuvem: **Config**, **Sincronização**, **Habilitar** e ambiente **Nuvem**. Todos os aparelhos passam a usar os mesmos dados.',
      aula: 'ativar-conta',
      termos: 'nuvem sincronizar sincronizacao celular tablet computador dois aparelhos online painel'
    },
    {
      pergunta: 'As vendas não aparecem no painel online',
      resposta: 'O painel online só recebe as vendas com a nuvem ligada. Confira em **Config**, **Sincronização**: tem que aparecer **Sincronizado**. Se já estiver ligada, chame o suporte.',
      aula: 'ativar-conta',
      termos: 'painel online relatorio nao aparece sincronizacao nuvem'
    },
    {
      pergunta: 'Onde baixo o sistema?',
      resposta: 'Na página de **Downloads** tem o instalador para Windows e os links da Play Store e da App Store.',
      link: { texto: 'Abrir Downloads', url: '/downloads' },
      termos: 'baixar download instalar windows android iphone ios app aplicativo'
    },
    {
      pergunta: 'Como cadastro um produto?',
      resposta: 'Em **Produtos**, clique no **+** e preencha descrição, unidade, grupo, subgrupo e preços. Salve no **✓**. A foto é opcional.',
      aula: 'cadastrar-produto',
      termos: 'cadastro item mercadoria novo produto ncm codigo barras'
    },
    {
      pergunta: 'Dá para copiar um produto parecido?',
      resposta: 'Sim, abra o produto e use o ícone de **duplicar**, no canto de cima. Preço, grupo e foto vêm junto; você só troca o que muda.',
      aula: 'cadastrar-produto',
      termos: 'duplicar copiar clonar produto igual'
    },
    {
      pergunta: 'Como abro o caixa?',
      resposta: 'Na tela inicial, clique em **Caixa**, informe o suprimento (o troco, pode ser R$ 0,00) e clique em **Abrir caixa**.',
      aula: 'abrir-fechar-caixa',
      termos: 'abrir caixa comecar dia suprimento troco'
    },
    {
      pergunta: 'Como fecho o caixa?',
      resposta: 'Dentro do Caixa: **Menu**, **Totais em caixa**, **Fechar caixa**. Os totais do dia são zerados, então feche só no fim do expediente.',
      aula: 'abrir-fechar-caixa',
      termos: 'fechar caixa fechamento final do dia encerrar totais'
    },
    {
      pergunta: 'Como faço uma venda?',
      resposta: 'No Caixa, adicione os produtos, clique em **F9 - Pagamento**, escolha a forma e clique em **Finalizar** (ou aperte **Enter**).',
      aula: 'fazer-venda',
      termos: 'vender venda finalizar pagamento atalho f9'
    },
    {
      pergunta: 'Como excluo ou cancelo uma venda?',
      resposta: 'No Caixa: **Menu**, **Buscar negociações**, escolha a venda, **Excluir** e **Confirmar**. Se teve NFC-e, a nota só pode ser cancelada até 30 minutos depois de emitida.',
      aula: 'fazer-venda',
      termos: 'cancelar excluir apagar estornar desfazer venda errada nota cancelamento'
    },
    {
      pergunta: 'Como recebo no Pix?',
      resposta: 'Cadastre a chave em **Config**, **Pix**, e ligue o QR Code no **Caixa**. Na venda, escolha **Pix** e o QR Code aparece sozinho. A confirmação do pagamento é no app do seu banco.',
      aula: 'pix',
      termos: 'pix qr code qrcode chave receber'
    },
    {
      pergunta: 'Como divido a conta em mais de uma forma de pagamento?',
      resposta: 'Na hora do pagamento, adicione cada forma (dinheiro, cartão, Pix) com o seu valor e finalize.',
      aula: 'atender-mesas',
      termos: 'dividir conta rachar duas formas pagamento parte'
    },
    {
      pergunta: 'Como ligo mesas e comandas?',
      resposta: 'Em **Config**, **Mesas e comandas**, ligue **Habilitar**, escolha Mesas ou Comandas e configure os números.',
      aula: 'configurar-mesas',
      termos: 'mesa mesas comanda comandas restaurante bar habilitar'
    },
    {
      pergunta: 'Como cobro a taxa de serviço (10%)?',
      resposta: 'Em **Mesas e comandas**, **Configurar taxas de serviço**, clique no **+**, escolha **Percentual** ou **Valor monetário** e se é obrigatória.',
      aula: 'configurar-mesas',
      termos: 'taxa servico 10 dez por cento garcom gorjeta'
    },
    {
      pergunta: 'Não acho a comanda na tela',
      resposta: 'As comandas não ficam todas na tela, como as mesas. Em **Comandas**, digite o número no campo **Identificador** e aperte **Enter**.',
      aula: 'atender-mesas',
      termos: 'comanda sumiu nao aparece achar buscar numero identificador'
    },
    {
      pergunta: 'Como coloco adicionais no lanche?',
      resposta: 'Use os **complementos**: no cadastro do produto, escolha o subgrupo, abra **Complementos do subgrupo** e adicione cada opção com o preço.',
      aula: 'complementos',
      termos: 'adicional adicionais extra bacon queijo complemento opcional observacao'
    },
    {
      pergunta: 'Como faço pizza meio a meio?',
      resposta: 'Cadastre a pizza como **multissabor**: no cadastro do produto, abra **Multissabor**, ligue **Habilitar**, defina o limite de sabores e o cálculo do preço.',
      aula: 'multissabor',
      termos: 'pizza meio a meio sabores sabor acai multissabor metade'
    },
    {
      pergunta: 'Como dou entrada de mercadoria no estoque?',
      resposta: 'Na tela inicial, **Estoque**, **Entrada manual**. Busque o produto, informe o preço de custo e a quantidade que chegou.',
      aula: 'estoque',
      termos: 'estoque entrada mercadoria compra chegou repor'
    },
    {
      pergunta: 'Como ajusto o estoque?',
      resposta: 'Na tela inicial, **Estoque**, **Balanço de estoque** e **+**. Informe a quantidade contada de cada produto e clique em **Continuar**.',
      aula: 'estoque',
      termos: 'balanco inventario contagem ajustar corrigir estoque errado'
    },
    {
      pergunta: 'Como cadastro um funcionário?',
      resposta: 'Em **Config**, **Usuários**, clique no **+**, informe nome, login e senha e escolha a função: Administrador, Supervisor, Gerente, Caixa ou Atendente.',
      aula: 'usuarios',
      termos: 'funcionario usuario senha login acesso permissao funcao garcom caixa gerente supervisor comissao'
    },
    {
      pergunta: 'A impressora não imprime',
      resposta: 'Confira se a impressora está ligada, com papel e conectada. Depois vá em **Config**, **Impressora**, confira se **Habilitar impressão** está ligado e se a conexão (USB ou rede) está certa. Se não imprimir, chame o suporte.',
      aula: 'impressora',
      termos: 'impressora nao imprime cupom comprovante papel termica impressao'
    },
    {
      pergunta: 'Como faço imprimir sozinho a cada venda?',
      resposta: 'Em **Config**, **Comprovantes**, marque o que deve sair impresso sozinho (venda, NFC-e, fechamento de caixa e outros).',
      aula: 'impressora',
      termos: 'impressao automatica imprimir sozinho sempre comprovante cupom'
    },
    {
      pergunta: 'Como peço o CPF na nota?',
      resposta: 'Em **Configurações**, **NFC-e**, ligue **Solicitar CPF na nota fiscal**.',
      aula: 'cpf-na-nota',
      termos: 'cpf nota fiscal nfce cupom cliente'
    }
  ]
};
