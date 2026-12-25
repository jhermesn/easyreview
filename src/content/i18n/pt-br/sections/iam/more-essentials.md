---
source: 4bda3f729792
title: Tipos de políticas e ferramentas de revisão do IAM
facts:
  access-analyzer-generation: O IAM Access Analyzer pode criar um modelo de política com base na atividade do CloudTrail de um usuário ou perfil do IAM.
  aws-managed: As políticas gerenciadas pela AWS são políticas autônomas criadas e administradas pela AWS; os clientes não podem modificá-las, e elas podem ser anexadas a várias identidades.
  customer-managed: As políticas gerenciadas pelo cliente são políticas autônomas criadas para casos de uso específicos, que você pode alterar quantas vezes quiser e anexar a várias identidades.
  inline: Uma política inline é criada para um único usuário, grupo ou perfil e mantém uma relação estrita de um para um com essa identidade.
  group-rules: Um grupo de usuários pode conter vários usuários e um usuário pode pertencer a vários grupos; grupos não podem ser aninhados e não há nenhum grupo padrão que inclua todos os usuários.
  group-change-job: Quando uma pessoa muda de função na empresa, o administrador pode remover o usuário dos grupos antigos e adicioná-lo aos novos, em vez de editar as permissões do usuário.
  credential-report: O relatório de credenciais do IAM (IAM credential report) lista todos os usuários da conta e o status de suas senhas, chaves de acesso e dispositivos de MFA.
  last-accessed: As informações de último acesso do IAM (IAM last accessed information) mostram quais serviços uma identidade ou política realmente usou, permitindo remover permissões não utilizadas e manter o privilégio mínimo.
  groups-flat: "Os grupos de usuários do IAM não podem ser aninhados: um grupo contém apenas usuários, e um usuário pode pertencer a vários grupos, até o limite da cota da conta."
  policy-simulator: O IAM policy simulator testa políticas baseadas em identidade, limites de permissões (permissions boundaries), SCPs e políticas baseadas em recursos em uma solicitação simulada, sem enviar uma solicitação real a nenhum serviço.
  external-zone: Um analisador externo usa uma conta ou organização como zona de confiança e relata os recursos compatíveis compartilhados fora dela.
  external-region: A análise de acesso externo abrange recursos na Região do analisador; crie analisadores em cada Região que possua recursos compatíveis.
  billing-console-gate: Para páginas do console de Billing controladas por Activate IAM Access, o usuário-raiz habilita essa configuração da conta quando necessário e o chamador precisa ter permissões do IAM adequadas; contas criadas como membros do AWS Organizations já têm essa configuração habilitada por padrão.
  server-certs: O ACM é o local preferido para certificados de servidor SSL/TLS; o IAM também pode armazenar certificados de servidor e deve ser usado em Regiões não compatíveis com o ACM.
cards:
  iam-131:
    q: Qual recurso do IAM pode gerar um modelo de política a partir da atividade no CloudTrail de um usuário ou perfil?
    a: Geração de políticas do IAM Access Analyzer.
  iam-079:
    q: Quais são os três tipos de políticas baseadas em identidade no IAM?
    a: |-
      - Gerenciada pela AWS (AWS managed): criada e mantida pela AWS, não pode ser editada
      - Gerenciada pelo cliente (customer managed): você cria e edita, reutilizável
      - Inline: incorporada a um único usuário, grupo ou perfil
  iam-081:
    q: Uma empresa precisa de uma política reutilizável que possa editar e anexar a vários perfis. Qual tipo de política do IAM é o adequado?
    a: Uma política gerenciada pelo cliente (customer managed policy).
  iam-082:
    q: Um grupo de usuários do IAM pode conter outro grupo?
    a: Não. Grupos não podem ser aninhados; eles contêm apenas usuários.
  iam-084:
    q: Um funcionário muda da equipe de suporte para a equipe financeira. Como o administrador deve alterar as permissões do IAM desse funcionário?
    a: Remover o usuário do grupo de suporte e adicioná-lo ao grupo financeiro, em vez de editar as permissões individuais do usuário.
  iam-095:
    q: Um auditor precisa de uma lista de todos os usuários do IAM com o status de suas senhas, chaves de acesso e MFA. Qual recurso do IAM fornece isso?
    a: O relatório de credenciais do IAM (IAM credential report).
  iam-096:
    q: Um administrador quer ver quais serviços permitidos um perfil do IAM nunca usa, para reduzir suas permissões. Qual recurso do IAM ajuda nisso?
    a: As informações de último acesso do IAM (IAM last accessed information), que mostram quando cada serviço foi usado pela última vez.
  iam-104:
    q: "O que é verdadeiro sobre grupos de usuários do IAM: eles podem ser aninhados, um usuário pode estar em vários grupos ou toda conta tem um grupo padrão com todos os usuários?"
    a: Um usuário pode pertencer a vários grupos. Grupos não podem ser aninhados e não existe um grupo padrão que reúna todos os usuários.
  iam-105:
    q: Qual recurso do IAM testa se as políticas permitiriam uma ação sem fazer a solicitação real?
    a: O IAM policy simulator. Ele avalia políticas baseadas em identidade, limites de permissões (permissions boundaries), SCPs e políticas baseadas em recursos em uma solicitação simulada.
  iam-026:
    q: Uma equipe de segurança quer encontrar recursos da AWS compatíveis compartilhados fora de sua conta ou organização. O que ela deve configurar?
    a: Analisadores de acesso externo do IAM Access Analyzer, usando essa conta ou organização como zona de confiança, em cada Região com recursos compatíveis.
  iam-117:
    q: Um perfil do IAM tem permissões de faturamento, mas não consegue abrir páginas do console de Billing controladas por Activate IAM Access. Qual configuração da conta o administrador deve verificar?
    a: Activate IAM Access. O usuário-raiz habilita a configuração quando necessário; o perfil também precisa das permissões do IAM adequadas. Contas-membro criadas pelo AWS Organizations já habilitam essa configuração por padrão.
  iam-107:
    q: Onde uma equipe deve armazenar um certificado de servidor em uma Região da AWS não compatível com o ACM?
    a: Use o IAM para armazenar o certificado de servidor nessa Região. O ACM é preferido onde há suporte.
---
O IAM oferece diferentes tipos de políticas e ferramentas para gerenciar e revisar permissões. Os grupos de usuários ajudam os administradores a organizar os usuários conforme suas atribuições mudam.

### Como funciona

1. Escolha um tipo de política para a identidade.
2. Coloque os usuários em grupos. Quando alguém mudar de função, remova o usuário dos grupos antigos e adicione-o aos novos.
3. Revise o status das credenciais com o relatório de credenciais e use as informações de último acesso para identificar permissões não utilizadas.
4. Teste uma solicitação simulada com o IAM policy simulator, sem enviar uma solicitação real a um serviço.
5. Para páginas do console de Billing controladas por **Activate IAM Access**, o usuário-raiz ativa essa configuração da conta e o chamador ainda precisa de permissões do IAM. Contas criadas como membros do AWS Organizations já iniciam com ela habilitada.

| Tipo de política | Gerenciada por | Anexo |
|---|---|---|
| Gerenciada pela AWS | AWS; os clientes não podem modificá-la | Várias identidades |
| Gerenciada pelo cliente | Você a cria e edita | Várias identidades |
| Inline | Você a cria | Um usuário, grupo ou perfil |

### Dicas para a prova

- Se a questão mencionar criar uma política a partir da atividade registrada de um usuário ou perfil, pense na geração de políticas do IAM Access Analyzer, pois ela usa a atividade do CloudTrail.
- Se a questão mencionar uma política reutilizável que você pode editar, pense em política gerenciada pelo cliente, pois ela pode ser anexada a várias identidades.
- Se a questão mencionar que uma pessoa mudou de função, pense em alterar os grupos dos quais ela participa, pois o administrador pode mover o usuário dos grupos antigos para os novos.
- Se a questão mencionar auditar senhas, chaves de acesso e MFA dos usuários, pense no relatório de credenciais, pois ele lista esse status para todos os usuários da conta.
- Se a questão mencionar remover permissões de serviços não utilizados, pense nas informações de último acesso, pois elas mostram o uso de serviços por uma identidade ou política.
- Se a questão mencionar testar se uma solicitação seria permitida, pense no IAM policy simulator, pois ele avalia uma solicitação simulada.
- Se a questão mencionar que um perfil com permissões de faturamento ainda não consegue abrir algumas páginas do console de Billing, pense em **Activate IAM Access**, pois o usuário-raiz precisa habilitá-lo além das permissões do IAM.

### Para lembrar

- Um usuário pode pertencer a vários grupos; grupos contêm apenas usuários e não podem ser aninhados.
- Não existe um grupo padrão que contenha todos os usuários.
- O IAM policy simulator pode testar políticas baseadas em identidade, limites de permissões (permissions boundaries), políticas de controle de serviços (SCPs) e políticas baseadas em recursos.
- Páginas do console de Billing protegidas por Activate IAM Access exigem a configuração da conta mais as permissões do IAM.
- O IAM armazena certificados de servidor em Regiões onde o ACM não está disponível; o ACM é preferido nas demais.

> **Pegadinha:** Uma política gerenciada pela AWS não pode ser editada pelos clientes. Para uma política editável compartilhada por várias identidades, use uma política gerenciada pelo cliente.
