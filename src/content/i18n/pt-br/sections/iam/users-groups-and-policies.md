---
source: 1b8160e175b8
title: Usuários, grupos e políticas
facts:
  resource-wildcards: Curingas em um ARN de Resource do IAM podem corresponder a vários recursos.
  group: Um grupo de usuários do IAM é uma coleção de usuários do IAM; políticas anexadas ao grupo concedem suas permissões a cada usuário dele.
  least-privilege: Permissões de privilégio mínimo concedem apenas as permissões necessárias para uma tarefa, definindo as ações permitidas em recursos específicos sob condições específicas.
  start-managed: A AWS recomenda começar com políticas gerenciadas pela AWS para casos de uso comuns e avançar para o privilégio mínimo com políticas gerenciadas pelo cliente, pois as políticas gerenciadas pela AWS podem conceder mais do que um caso de uso específico precisa.
  temporary: A AWS recomenda que usuários humanos e cargas de trabalho usem credenciais temporárias, como perfis do IAM, em vez de usuários do IAM com senhas e chaves de acesso de longo prazo.
  best-practices: As práticas recomendadas do IAM incluem exigir MFA para usuários do IAM e para o usuário-raiz, atualizar chaves de acesso quando credenciais de longo prazo forem necessárias e remover regularmente usuários, perfis, permissões e credenciais não utilizados.
  action-element: Um valor de Action do IAM une o namespace de um serviço a um nome de operação, por exemplo s3:GetObject; um curinga pode corresponder a várias operações.
  account-alias: Um alias de conta substitui o ID numérico da conta na URL de login do usuário do IAM por um nome mais fácil.
  alias-signin-pattern: Um alias de conta do IAM pode aparecer em uma URL de login no formato https://<alias>.signin.aws.amazon.com/console/.
  administrator-managed-policy: AdministratorAccess é uma política gerenciada pela AWS que concede todas as ações em todos os serviços e recursos da AWS.
  admin-root-distinction: Um administrador do IAM ainda precisa do acesso de usuário-raiz para tarefas reservadas ao usuário-raiz da conta da AWS.
cards:
  iam-140:
    q: Por que uma equipe deve revisar ARNs de recursos com curinga em uma política do IAM?
    a: Um curinga pode corresponder a recursos além do recurso pretendido.
  iam-078:
    q: Dez desenvolvedores precisam das mesmas permissões na AWS. Qual é a maneira mais simples de gerenciá-los no IAM?
    a: Coloque os desenvolvedores em um grupo de usuários do IAM e anexe a política ao grupo. Cada usuário nele recebe as permissões.
  iam-080:
    q: O que significa o princípio de privilégio mínimo para permissões do IAM?
    a: Conceder apenas as permissões que uma tarefa precisa, em recursos específicos e sob condições específicas.
  iam-083:
    q: As políticas gerenciadas pela AWS sempre concedem permissões de privilégio mínimo?
    a: Não. Elas cobrem casos de uso comuns e podem conceder mais do que uma tarefa específica precisa. Migre para políticas gerenciadas pelo cliente para obter privilégio mínimo.
  iam-100:
    q: Quais práticas recomendadas do IAM se aplicam quando uma empresa ainda precisa de usuários do IAM com credenciais de longo prazo?
    a: Exigir MFA, atualizar (rotacionar) suas chaves de acesso e remover regularmente usuários e credenciais não utilizados.
  iam-119:
    q: Um autor do IAM precisa reconhecer uma operação como s3:GetObject e o escopo de s3:*. O que significam esses valores de Action?
    a: "`s3:GetObject` nomeia um serviço e uma operação. `s3:*` corresponde às ações nesse namespace de serviço."
  iam-106:
    q: Como um administrador pode tornar uma URL de login de usuário do IAM mais fácil de lembrar?
    a: Criar um alias de conta para substituir o ID numérico da conta na URL de login.
  iam-189:
    q: Qual é o padrão de URL de login de usuário do IAM para um alias de conta da AWS?
    a: https://<alias>.signin.aws.amazon.com/console/.
  iam-190:
    q: Qual política do IAM gerenciada pela AWS permite todas as ações em todos os recursos da AWS?
    a: AdministratorAccess. Ela concede acesso administrativo amplo, portanto use permissões mais restritas quando uma tarefa precisar de menos.
---
O IAM controla o acesso aos recursos da AWS. Grupos de usuários reúnem usuários do IAM e repassam a eles as permissões das políticas do grupo. O privilégio mínimo limita as permissões ao que uma tarefa exige.

### Como funciona

1. Crie identidades. A AWS prefere perfis com credenciais temporárias; um usuário do IAM possui credenciais de longo prazo.
2. Reúna usuários em um grupo quando eles precisarem das mesmas permissões de grupo.
3. Anexe uma política ao grupo para conceder suas permissões a cada usuário nele.
4. Comece pelas políticas gerenciadas pela AWS e depois restrinja-as em políticas gerenciadas pelo cliente que concedam apenas o que cada função precisa.

`AdministratorAccess` permite todas as ações em todos os recursos, mas tarefas exclusivas de raiz ainda exigem acesso do usuário-raiz. `IAMUserChangePassword` é uma política gerenciada pela AWS mais restrita para que os usuários alterem suas próprias senhas.

### Dicas para a prova

- Se a questão mencionar montar uma URL de login de alias de conta do IAM, pense em `<alias>.signin.aws.amazon.com/console/`, pois o alias substitui o ID da conta.
- Se a questão mencionar que um curinga de recurso do IAM concede acesso amplo demais, pense em múltiplos recursos correspondentes, pois um curinga de ARN pode ampliar o escopo.
- Se a questão mencionar que muitos usuários precisam das mesmas permissões, pense em grupo do IAM, pois uma política de grupo concede suas permissões a cada usuário do grupo.
- Se a questão mencionar apenas as permissões necessárias para uma tarefa, pense em privilégio mínimo, pois ele limita ações em recursos específicos sob condições específicas.

### Para lembrar

- Prefira credenciais temporárias (perfis) em vez de chaves de usuário do IAM de longo prazo.
- Para usuários do IAM com credenciais de longo prazo, exija MFA, atualize as chaves de acesso e remova usuários e credenciais não utilizados.

> **Pegadinha:** As políticas gerenciadas pela AWS nem sempre concedem privilégio mínimo. Elas cobrem casos de uso comuns e podem conceder mais do que uma tarefa específica precisa.
