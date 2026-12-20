![Laboratório de Segurança Digital](assets/banner.svg)

[![Trilha](https://img.shields.io/badge/Trilha-4_módulos-194B70)](docs/trilha.md)
[![Práticas](https://img.shields.io/badge/Práticas-3_simulações-147D6C)](docs/trilha.md#proteção-de-dispositivos)
[![Demo](https://img.shields.io/badge/Demo-HTML_offline-3552A4)](index.html)
[![Privacidade](https://img.shields.io/badge/Privacidade-sem_coleta-197557)](docs/trilha.md#registro-de-prática)
[![Fonte](https://img.shields.io/badge/Fonte-Cisco_Networking_Academy-049FD9)](https://www.netacad.com/trainings/digital-safety-security?courseLang=de-DE)

[![Credly](https://img.shields.io/badge/Credly-Credencial_verificada-147D6C)](https://www.credly.com/badges/f3d0cb71-8ad0-47d9-a4e8-4ed5a642e6a6)

# Digital Safety Lab | Segurança e cidadania digital

Laboratório defensivo de Ricardo Leite baseado nos quatro módulos de **Digital Safety and Security Awareness**, da Cisco Networking Academy em colaboração com a OpenEDG. O projeto pratica decisões seguras diante de mensagens suspeitas, configurações de dispositivos, compartilhamento de informações e hábitos digitais.

**Não é material oficial da Cisco.** A sequência e os objetivos seguem a ementa; as perguntas, cenários e telas foram escritos para este projeto. Não reproduz a prova nem pressupõe um capstone oficial.

## Como usar

1. Baixe ou clone o repositório e abra `index.html` no navegador. Não exige instalação, login ou conexão.
2. Responda aos nove cenários nos quatro módulos. Clique em **Conferir respostas** para ver os acertos e o comentário de cada decisão.
3. Abra a [trilha com o checklist de prática](docs/trilha.md) para registrar a execução. A página não pede PIN, senha, nomes, e-mails ou dados de rede e não grava respostas. Abrir o link de verificação do badge exige conexão.

## O que foi preservado do curso

| Módulo | Conteúdo | Evidência do laboratório |
|---|---|---|
| 1. Ameaças digitais | Risco e reconhecimento de ameaças e conteúdo falso | Dois cenários de triagem defensiva e verificação de origem |
| 2. Dispositivos e conteúdo | Proteção de dispositivos e rede doméstica | Três simulações de decisão alinhadas às práticas publicadas pela Cisco |
| 3. Privacidade e compartilhamento | Verificação antes de compartilhar, permissões e pegada digital | Dois casos de exposição de dados e controle de acesso |
| 4. Bem-estar digital | Hábitos equilibrados e proteção no uso cotidiano | Dois cenários e um plano de sete dias |

## Credencial oficial

<a href="https://www.credly.com/badges/f3d0cb71-8ad0-47d9-a4e8-4ed5a642e6a6"><img src="assets/badge-cisco.png" width="140" height="140" alt="Badge oficial Digital Safety and Security Awareness, emitido pela Cisco"></a>

**Digital Safety and Security Awareness** · Cisco, em colaboração com OpenEDG  
**Titular:** Ricardo Oliveira Junqueira Leite · **Emissão:** 1º de outubro de 2026  
[Verificar credencial no Credly](https://www.credly.com/badges/f3d0cb71-8ad0-47d9-a4e8-4ed5a642e6a6)

O badge comprova a credencial do autor, não a aprovação ou autoria do laboratório pela Cisco.

## Fontes

- [Ementa Cisco Networking Academy](https://moe.gov.pk/pdfs/Digital_Safety_and_Security_Awareness_Scope_and_Sequence.pdf) e [ficha das práticas](https://www.moe.gov.pk/pdfs/Digital_Safety_and_Security_Awareness.pdf).
- A Cisco estima **6 horas** para o curso, não para este laboratório. A documentação cita **cinco práticas** no total; a ficha pública identifica, entre elas, verificação completa do computador, alteração do PIN do Windows e atualização do firmware do roteador. O projeto não atribui à Cisco as demais atividades autorais.
- O badge de conclusão da Cisco é distinto da [certificação por exame da OpenEDG](https://openedg.org/digital-literacy).

## Validação local

Execute `node --test tests/lab.test.cjs` com Node.js 18+. Os testes conferem gabarito, questões em branco, respostas inválidas e integridade dos quatro módulos. Nenhuma ação é executada em equipamentos reais.
