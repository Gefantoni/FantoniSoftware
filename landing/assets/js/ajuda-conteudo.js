/*
 * Conteúdo do Treinamento (/treinamento) e do Suporte (/suporte).
 *
 * É o único lugar para editar aulas e dúvidas: as duas páginas leem daqui.
 * - Texto entre **asteriscos duplos** vira negrito.
 * - "aula" numa dúvida é o id da aula que ensina aquilo (vira o botão "Ver o passo a passo").
 * - "termos" são palavras que o cliente pode digitar na busca e que não aparecem no texto.
 *
 * Origem: trilha do painel antigo (central-negocio-old/frontend/painel/videoaulas.html),
 * escrita para o PDV+. Link e PDV+ são a mesma plataforma; conferir os nomes dos botões
 * no Link antes de divulgar.
 */
window.FS_AJUDA = {
  whatsapp: '5551996034862',

  modulos: [
    { id: 'comeco', titulo: 'Primeiros passos' },
    { id: 'caixa', titulo: 'Caixa e vendas' },
    { id: 'restaurante', titulo: 'Mesas e comandas' },
    { id: 'produtos', titulo: 'Produtos e estoque' },
    { id: 'config', titulo: 'Configurações' }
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
            'Vá em **Configurações**.',
            'Clique em **Sincronização** e ative o banco de dados em nuvem.',
            'Pronto: todos os seus aparelhos passam a usar os mesmos dados.'
          ]
        }
      ],
      avisos: [
        { tipo: 'dica', texto: 'Seu acesso já foi liberado pela nossa equipe. Basta usar o código que chegou no e-mail.' },
        { tipo: 'info', texto: 'Dá para fazer as configurações iniciais depois, em **Configurações**, no menu principal.' },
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
      resumo: 'Nome, grupo, preço, dados fiscais e foto.',
      minutos: 4,
      blocos: [
        {
          titulo: 'Novo produto',
          passos: [
            'No menu principal, clique em **Produtos** (no canto de baixo, à direita).',
            'Clique no botão **+** para começar o cadastro.',
            '**Código de barras:** se o produto tiver, passe o leitor que o campo é preenchido.',
            '**Identificação:** nome, grupo e subgrupo do produto.',
            '**Unidade:** unidade, quilo, litro ou metro.',
            '**Preços:** preço de custo e preço de venda.',
            '**Fiscal:** dados fiscais do produto (NCM, CEST e os outros pedidos).',
            '**Imagens:** coloque uma foto para achar o produto mais rápido no caixa.'
          ]
        }
      ],
      avisos: [
        { tipo: 'dica', texto: 'Dá para **duplicar** um produto. Duplique o "Pastel de Carne" para criar o "Pastel de Frango": dados fiscais, preço e foto vêm junto.' },
        { tipo: 'dica', texto: 'Produto com foto é achado mais rápido na hora de vender.' }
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
            'Dentro do Caixa, clique no ícone de **Menu**.',
            'Escolha **Totais em caixa**.',
            'Clique em **Fechar caixa**, depois **Confirmar** e **OK**.'
          ]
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
            'Clique em **Pagamento** (ou aperte **F9**).',
            'Escolha a forma: **Dinheiro**, **Cartão** ou **Pix**.',
            'Clique em **Finalizar negociação** (ou aperte **Enter**).'
          ]
        },
        {
          titulo: 'Pagamento no Pix',
          passos: [
            'Escolha **Pix** como forma de pagamento.',
            'O sistema gera o QR Code sozinho.',
            'O cliente lê o código e paga. Confirme e finalize.'
          ]
        },
        {
          titulo: 'Excluir uma venda',
          passos: [
            'No Caixa, clique em **Menu** e depois em **Buscar negociações**.',
            'Escolha a venda e clique em **Excluir**, depois **Confirmar**.'
          ]
        }
      ],
      avisos: [
        { tipo: 'dica', texto: 'Com leitor de código de barras, é só passar o produto que ele entra na venda.' },
        { tipo: 'atencao', texto: 'Se a venda teve NFC-e, a nota só pode ser cancelada na Sefaz até **30 minutos** depois de emitida.' }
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
            'Na tela inicial, clique em **Configurações** (ícone de engrenagem).',
            'Entre em **Mesas e comandas** e clique em **Habilitar mesas e comandas**.',
            'Escolha o tipo: **Mesas** ou **Comandas**.',
            'Clique em **Configurar mesas**, depois no **+**, e informe o número inicial e o final.',
            'Clique em **Adicionar** e depois em **Salvar**.'
          ]
        },
        {
          titulo: 'Taxa de serviço (opcional)',
          passos: [
            'Em **Mesas e comandas**, clique em **Configurar taxas de serviço** e no **+**.',
            'Dê um nome e escolha se é porcentagem ou valor fixo.',
            'Marque se é obrigatória ou opcional e clique em **Salvar**.'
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
            'As comandas não ficam todas na tela, como as mesas.',
            'Busque pelo número da comanda no campo **Identificador**.'
          ]
        }
      ],
      avisos: [
        { tipo: 'dica', texto: 'Use **Fechar conta** para travar novos pedidos e manter a mesa ocupada enquanto o cliente paga.' }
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
            'Preencha os dados e abra **Complementos do subgrupo**.',
            'Clique em **Adicionar complemento** e dê um nome.',
            'Clique em **Adicionar item** para cada opção (por exemplo, "Bacon" ou "Queijo extra").',
            'Informe o nome, o preço e o mínimo e o máximo de escolhas.',
            'Salve o produto no ícone de confirmar, no canto de cima.'
          ]
        },
        {
          titulo: 'Usar no caixa',
          passos: [
            'Adicione o produto no Caixa.',
            'No resumo da venda, clique no item e em **Alterar complementos**.',
            'Escolha os complementos e confirme.'
          ]
        }
      ],
      avisos: [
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
            'Abra a aba **Multissabor** e clique em **Habilitar**.',
            'Se quiser, defina o **limite de sabores** (por exemplo, 2).',
            'Escolha como calcular o preço: **Proporcional** ou **Maior preço**.',
            'Clique em **Adicionar sabor** e marque os produtos que podem ser sabores.',
            'Salve.'
          ]
        }
      ],
      avisos: [
        { tipo: 'info', texto: 'Os sabores são outros produtos já cadastrados. Cadastre os sabores antes.' },
        { tipo: 'dica', texto: 'No Caixa, os produtos multissabor aparecem separados, acima dos outros.' }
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
            'Entre em **Produtos** e clique em **Balanço de estoque**.',
            'Veja a quantidade de cada produto.',
            'Ajuste conforme a sua contagem e salve.'
          ]
        },
        {
          titulo: 'Entrada de mercadoria',
          passos: [
            'Entre em **Produtos** e clique em **Entrada manual**.',
            'Escolha o produto, informe a quantidade que chegou e confirme.'
          ]
        },
        {
          titulo: 'Mostrar o estoque no Caixa',
          passos: [
            'No menu do Caixa, entre em **Customizar PDV**.',
            'Ligue **Exibir quantidade de estoque** e, se quiser, **Exibir apenas produtos com estoque**.'
          ]
        }
      ],
      avisos: [
        { tipo: 'dica', texto: 'O estoque baixa sozinho a cada venda finalizada.' }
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
          titulo: 'Tipos de acesso',
          passos: [
            '**Administrador:** acesso a tudo.',
            '**Caixa:** Caixa, Clientes, Delivery e Mesas e comandas.',
            '**Atendente:** só Clientes e Mesas e comandas.'
          ]
        },
        {
          titulo: 'Como cadastrar',
          passos: [
            'Vá em **Configurações**, **Usuários** e clique no **+**.',
            'Informe nome, login e senha.',
            'Escolha o tipo de acesso e, se quiser, a porcentagem de comissão.',
            'Clique em **Salvar**.'
          ]
        }
      ],
      avisos: [
        { tipo: 'dica', texto: 'Para quem fica no balcão, use o acesso **Caixa**: assim a pessoa não mexe nas configurações.' }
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
            'Vá em **Configurações** e depois em **Impressora**.',
            'Escolha o modelo da sua impressora térmica.',
            'Faça um **teste de impressão** para conferir.'
          ]
        },
        {
          titulo: 'Imprimir sozinho a cada venda',
          passos: [
            'Vá em **Configurações** e depois em **Impressão automática**.',
            'Ligue a impressão automática ao finalizar a venda.'
          ]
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
            'Vá em **Configurações** e depois em **Chave Pix**.',
            'Informe a chave (CPF, CNPJ, e-mail ou telefone).',
            'Salve.',
            'Na próxima venda no Pix, o QR Code é gerado sozinho.'
          ]
        }
      ],
      avisos: [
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
      resposta: 'Ligue a nuvem: **Configurações**, **Sincronização** e ative o banco de dados em nuvem. Todos os aparelhos passam a usar os mesmos dados.',
      aula: 'ativar-conta',
      termos: 'nuvem sincronizar sincronizacao celular tablet computador dois aparelhos online painel'
    },
    {
      pergunta: 'As vendas não aparecem no painel online',
      resposta: 'O painel online só recebe as vendas com a nuvem ligada. Confira em **Configurações**, **Sincronização**. Se já estiver ligada, chame o suporte.',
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
      resposta: 'Em **Produtos**, clique no **+** e preencha nome, grupo, unidade, preços e dados fiscais. A foto é opcional.',
      aula: 'cadastrar-produto',
      termos: 'cadastro item mercadoria novo produto ncm codigo barras'
    },
    {
      pergunta: 'Dá para copiar um produto parecido?',
      resposta: 'Sim, use a opção de **duplicar** o produto. Dados fiscais, preço e foto vêm junto; você só troca o que muda.',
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
      resposta: 'No Caixa, adicione os produtos, clique em **Pagamento** (ou **F9**), escolha a forma e clique em **Finalizar negociação** (ou **Enter**).',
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
      resposta: 'Cadastre a chave Pix em **Configurações**, **Chave Pix**. Na venda, escolha **Pix** e o QR Code aparece sozinho.',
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
      resposta: 'Em **Configurações**, **Mesas e comandas**, clique em **Habilitar mesas e comandas** e configure os números.',
      aula: 'configurar-mesas',
      termos: 'mesa mesas comanda comandas restaurante bar habilitar'
    },
    {
      pergunta: 'Como cobro a taxa de serviço (10%)?',
      resposta: 'Em **Mesas e comandas**, **Configurar taxas de serviço**, clique no **+**, escolha porcentagem ou valor fixo e se é obrigatória.',
      aula: 'configurar-mesas',
      termos: 'taxa servico 10 dez por cento garcom gorjeta'
    },
    {
      pergunta: 'Não acho a comanda na tela',
      resposta: 'As comandas não ficam todas na tela, como as mesas. Busque pelo número no campo **Identificador**.',
      aula: 'atender-mesas',
      termos: 'comanda sumiu nao aparece achar buscar numero identificador'
    },
    {
      pergunta: 'Como coloco adicionais no lanche?',
      resposta: 'Use os **complementos**: no cadastro do produto, abra **Complementos do subgrupo** e adicione cada opção com o preço.',
      aula: 'complementos',
      termos: 'adicional adicionais extra bacon queijo complemento opcional observacao'
    },
    {
      pergunta: 'Como faço pizza meio a meio?',
      resposta: 'Cadastre a pizza como **multissabor**: aba **Multissabor**, **Habilitar**, defina o limite de sabores e o cálculo do preço.',
      aula: 'multissabor',
      termos: 'pizza meio a meio sabores sabor acai multissabor metade'
    },
    {
      pergunta: 'Como dou entrada de mercadoria no estoque?',
      resposta: 'Em **Produtos**, **Entrada manual**, escolha o produto e informe a quantidade que chegou.',
      aula: 'estoque',
      termos: 'estoque entrada mercadoria compra chegou repor'
    },
    {
      pergunta: 'Como ajusto o estoque?',
      resposta: 'Em **Produtos**, **Balanço de estoque**, corrija as quantidades conforme a sua contagem e salve.',
      aula: 'estoque',
      termos: 'balanco inventario contagem ajustar corrigir estoque errado'
    },
    {
      pergunta: 'Como cadastro um funcionário?',
      resposta: 'Em **Configurações**, **Usuários**, clique no **+**, informe nome, login e senha e escolha o tipo de acesso.',
      aula: 'usuarios',
      termos: 'funcionario usuario senha login acesso permissao garcom caixa comissao'
    },
    {
      pergunta: 'A impressora não imprime',
      resposta: 'Confira se a impressora está ligada, com papel e conectada. Depois vá em **Configurações**, **Impressora**, confira o modelo e faça um **teste de impressão**. Se não imprimir, chame o suporte.',
      aula: 'impressora',
      termos: 'impressora nao imprime cupom comprovante papel termica impressao'
    },
    {
      pergunta: 'Como faço imprimir sozinho a cada venda?',
      resposta: 'Em **Configurações**, **Impressão automática**, ligue a impressão ao finalizar a venda.',
      aula: 'impressora',
      termos: 'impressao automatica imprimir sozinho sempre'
    },
    {
      pergunta: 'Como peço o CPF na nota?',
      resposta: 'Em **Configurações**, **NFC-e**, ligue **Solicitar CPF na nota fiscal**.',
      aula: 'cpf-na-nota',
      termos: 'cpf nota fiscal nfce cupom cliente'
    }
  ]
};
