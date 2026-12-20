'use strict';
const modules = [
  {
    "title": "1. Reconhecer ameaças digitais",
    "intro": "Avalie sinais de risco antes de agir. Exercício adaptado: nenhum e-mail é enviado e nenhum link é aberto.",
    "items": [
      [
        "Uma mensagem inesperada pede para atualizar a conta com urgência. Como você verifica?",
        [
          "Abrir o link e procurar o cadeado.",
          "Acessar o serviço pelo endereço conhecido e conferir se há aviso.",
          "Responder com os dados solicitados."
        ],
        1,
        "A confirmação por um canal independente evita confiar no remetente ou no link da mensagem."
      ],
      [
        "Um vídeo viral atribui uma fala surpreendente a uma pessoa. O que fazer antes de compartilhar?",
        [
          "Verificar a publicação original, a data e fontes independentes.",
          "Compartilhar se tiver muitas visualizações.",
          "Usar apenas os comentários como prova."
        ],
        0,
        "Popularidade não demonstra autenticidade. Preserve a dúvida quando a origem não for verificável."
      ]
    ]
  },
  {
    "title": "2. Proteger dispositivos e conteúdo",
    "intro": "Três simulações autorais de práticas citadas pela Cisco: verificação completa, PIN do Windows e atualização de firmware do roteador. Nenhum dispositivo é alterado.",
    "items": [
      [
        "No simulador de Segurança do Windows, a tarefa é examinar o computador todo. O que escolher?",
        [
          "Verificação completa nas opções de verificação.",
          "Verificação rápida.",
          "Apenas ver o histórico de proteção."
        ],
        0,
        "A verificação completa tem escopo maior. Registre a conclusão no checklist, sem colar caminhos ou dados do dispositivo."
      ],
      [
        "Você quer alterar o PIN no seu próprio Windows. Onde faria isso?",
        [
          "Na primeira página que pedir o PIN.",
          "Em Configurações > Contas > Opções de entrada > PIN (Windows Hello).",
          "Em um arquivo de texto compartilhado."
        ],
        1,
        "Use a área de configurações do próprio dispositivo. Este laboratório não solicita, exibe nem salva PIN."
      ],
      [
        "Antes de atualizar o firmware do seu roteador, o que você precisa confirmar?",
        [
          "Que o arquivo foi indicado por um comentário em rede social.",
          "Somente a velocidade contratada da internet.",
          "Modelo e revisão do equipamento, compatibilidade e instruções da fonte oficial."
        ],
        2,
        "Em equipamento gerenciado, siga o provedor ou administrador. Não use arquivos de origem desconhecida."
      ]
    ]
  },
  {
    "title": "3. Verificar antes de compartilhar",
    "intro": "Proteja dados pessoais, limite permissões e reduza a exposição desnecessária.",
    "items": [
      [
        "Uma captura de tela contém nome de aluno, e-mail e uma conversa privada. Como fazer uma demonstração pública?",
        [
          "Publicar a imagem original.",
          "Criar um exemplo fictício e compartilhar apenas o que a demonstração exige.",
          "Ocultar só o nome e deixar e-mail e conversa."
        ],
        1,
        "Use dados fictícios ou mínimos e confira também o conteúdo fora do recorte e a audiência."
      ],
      [
        "Um material de turma não precisa ficar público. Como rever o acesso?",
        [
          "Manter edição aberta por link.",
          "Apagar toda a pasta sem confirmar retenção.",
          "Revisar quem precisa de acesso, retirar permissões excedentes e seguir a política de retenção."
        ],
        2,
        "Privilégio mínimo e retenção definida reduzem exposição e acúmulo desnecessários."
      ]
    ]
  },
  {
    "title": "4. Bem-estar digital",
    "intro": "Proponha hábitos que possam ser testados sem coletar dados pessoais.",
    "items": [
      [
        "Qual plano permite avaliar uma mudança realista durante sete dias?",
        [
          "Definir pausas, limitar notificações não essenciais e anotar se a rotina foi cumprida.",
          "Excluir todas as ferramentas digitais de uma vez.",
          "Comparar seu tempo de tela com o de desconhecidos."
        ],
        0,
        "Uma mudança pequena e observável pode ser revista sem exigir dados de outras pessoas."
      ],
      [
        "Um usuário jovem relata conteúdo perturbador. Qual é a resposta adequada?",
        [
          "Pedir que replique o conteúdo em um grupo.",
          "Exigir a senha da conta.",
          "Acolher o relato, evitar redistribuir o conteúdo e usar os canais de apoio e denúncia adequados."
        ],
        2,
        "Priorize apoio e segurança. Não colete senhas nem redistribua material sensível."
      ]
    ]
  }
];

function evaluateAnswers(answers) {
  return modules.flatMap((m, mi) => m.items.map((item, qi) => {
    const answer = answers[mi + '-' + qi];
    const valid = Number.isInteger(answer) && answer >= 0 && answer < item[1].length;
    return {id: mi + '-' + qi, status: !valid ? 'blank' : answer === item[2] ? 'correct' : 'incorrect', explanation: item[3]};
  }));
}
if (typeof module === 'object' && module.exports) module.exports = {modules, evaluateAnswers};
