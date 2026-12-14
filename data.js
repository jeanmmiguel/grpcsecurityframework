/* gRPC Security Framework — dados (PT/EN). Cada item tem name/desc em português; a tradução fica em "en": {name, desc, notes}.
   Para adicionar algo, copie um item existente e edite. Detalhes no README. */
window.GRPC_MAP = {
  "meta": {
    "title": "gRPC Security Framework",
    "subtitle": "Mapa de pesquisa — segurança do ecossistema gRPC / gRPC-Web",
    "subtitle_en": "Research map — security of the gRPC / gRPC-Web ecosystem",
    "about": "Este framework é baseado na dissertação de mestrado de Jean Carlos Martins Miguel (PPGCC-CM/UTFPR Campo Mourão), sob orientação do Prof. Dr. Rodrigo Campiolo: «Metodologia de pentest para aplicações gRPC».",
"about_en": "This framework is based on the master's dissertation of Jean Carlos Martins Miguel (PPGCC-CM/UTFPR Campo Mourão), advised by Prof. Dr. Rodrigo Campiolo: “Pentest methodology for gRPC applications”.",
        "credits": [
      {
        "name": "Jean Carlos Martins Miguel",
        "role": "Autor",
        "role_en": "Author",
        "links": [
          { "label": "LinkedIn", "url": "https://www.linkedin.com/in/jeancmmiguel" },
          { "label": "Lattes", "url": "https://busca-cv-lattes.cnpq.br/curriculo/3782282929687519" }
        ]
      },
      {
        "name": "Prof. Dr. Rodrigo Campiolo",
        "role": "Orientador",
        "role_en": "Advisor",
        "links": [
          { "label": "Lattes", "url": "https://busca-cv-lattes.cnpq.br/curriculo/2822469089227391" }
        ]
      }
    ],
     "storageKey": "grpcmap-noptes.v2"
  },
  "types": {
    "cat": {
      "label": "Categoria",
      "letter": "▸",
      "color": "#64748b",
      "label_en": "Category"
    },
    "tool": {
      "label": "Ferramenta",
      "letter": "T",
      "color": "#0ea5e9",
      "label_en": "Tool"
    },
    "tech": {
      "label": "Técnica / Teste",
      "letter": "M",
      "color": "#10b981",
      "label_en": "Technique / Test"
    },
    "cve": {
      "label": "CVE",
      "letter": "C",
      "color": "#ef4444",
      "label_en": "CVE"
    },
    "attack": {
      "label": "Ataque",
      "letter": "A",
      "color": "#f97316",
      "label_en": "Attack"
    },
    "vuln": {
      "label": "Vulnerabilidade",
      "letter": "V",
      "color": "#e11d8f",
      "label_en": "Vulnerability"
    },
    "mitig": {
      "label": "Mitigação",
      "letter": "S",
      "color": "#22c55e",
      "label_en": "Mitigation"
    },
    "concept": {
      "label": "Conceito",
      "letter": "K",
      "color": "#eab308",
      "label_en": "Concept"
    },
    "doc": {
      "label": "Documentação",
      "letter": "D",
      "color": "#94a3b8",
      "label_en": "Documentation"
    }
  },
  "tree": {
    "name": "gRPC Security",
    "desc": "Mapa de pesquisa sobre segurança de aplicações gRPC e gRPC-Web: técnicas de teste, domínios do ecossistema, ferramentas, CVEs, ataques, mitigações e literatura. Clique nos círculos para expandir; clique no nome para ver detalhes.",
    "en": {
      "desc": "Research map on gRPC and gRPC-Web application security: testing techniques, ecosystem domains, tools, CVEs, attacks, mitigations and literature. Click the circles to expand; click a name to see details."
    },
    "children": [
      {
        "name": "Técnicas de teste",
        "desc": "Técnicas de teste específicas para gRPC / gRPC-Web, agrupadas por objetivo. Cada técnica traz o que testar e o que pode ser encontrado.",
        "en": {
          "name": "Testing techniques",
          "desc": "Testing techniques specific to gRPC / gRPC-Web, grouped by goal. Each technique lists what to test and what can be found."
        },
        "children": [
          {
            "name": "Enumeração e descoberta",
            "desc": "Mapear serviços, métodos, contratos e intermediários.",
            "en": {
              "name": "Enumeration and discovery",
              "desc": "Map services, methods, contracts and intermediaries."
            },
            "children": [
              {
                "name": "Descoberta de portas",
                "type": "tech",
                "desc": "Portas candidatas (não exclusivas do gRPC): 50051, 50052, 8080, 443.\n\nnmap -sV -p 50051,50052,8080,443 <alvo>",
                "tags": [
                  "nmap"
                ],
                "links": [
                  {
                    "label": "nmap",
                    "url": "https://nmap.org/"
                  }
                ],
                "en": {
                  "name": "Port discovery",
                  "desc": "Candidate ports (not exclusive to gRPC): 50051, 50052, 8080, 443.\n\nnmap -sV -p 50051,50052,8080,443 <target>"
                }
              },
              {
                "name": "Descoberta de serviços (Reflection)",
                "type": "tech",
                "desc": "Verificar se Server Reflection está habilitado e o que expõe.\n\ngrpcurl -plaintext <alvo>:50051 list\ngrpcurl -plaintext <alvo>:50051 describe pacote.Servico\n\n-plaintext apenas se o serviço realmente não usa TLS.",
                "tags": [
                  "grpcurl",
                  "reflection"
                ],
                "links": [
                  {
                    "label": "Reflection (gRPC)",
                    "url": "https://grpc.io/docs/guides/reflection/"
                  }
                ],
                "en": {
                  "name": "Service discovery (Reflection)",
                  "desc": "Check whether Server Reflection is enabled and what it exposes.\n\ngrpcurl -plaintext <target>:50051 list\ngrpcurl -plaintext <target>:50051 describe package.Service\n\n-plaintext only if the service really does not use TLS."
                }
              },
              {
                "name": "Descoberta de métodos",
                "type": "tech",
                "desc": "Assinaturas, tipos de mensagens de entrada/saída e modalidade de comunicação (unary/streaming). Identificar métodos administrativos e sensíveis.",
                "en": {
                  "name": "Method discovery",
                  "desc": "Signatures, input/output message types and communication mode (unary/streaming). Identify administrative and sensitive methods."
                }
              },
              {
                "name": "Descoberta de endpoints",
                "type": "tech",
                "desc": "Caminhos /pacote.Servico/Metodo, endpoints HTTP do gRPC-Web, pontos de entrada expostos. Verificar serviços acessíveis diretamente, sem passar pelo gateway.",
                "en": {
                  "name": "Endpoint discovery",
                  "desc": "/package.Service/Method paths, gRPC-Web HTTP endpoints, exposed entry points. Check services reachable directly, bypassing the gateway."
                }
              },
              {
                "name": "Análise de arquivos .proto",
                "type": "tech",
                "desc": "Serviços, métodos, mensagens, campos, tipos, enums, aninhados, repeated, oneof, opções. Procurar campos sensíveis (senhas, tokens), campos depreciados e diferenças contrato × implementação.",
                "en": {
                  "name": ".proto file analysis",
                  "desc": "Services, methods, messages, fields, types, enums, nested types, repeated, oneof, options. Look for sensitive fields (passwords, tokens), deprecated fields and contract × implementation differences."
                }
              },
              {
                "name": "Identificação de proxies",
                "type": "tech",
                "desc": "Gateways/proxies que fazem encaminhamento, terminação TLS ou tradução gRPC-Web ↔ gRPC (Envoy, NGINX).",
                "en": {
                  "name": "Proxy identification",
                  "desc": "Gateways/proxies that forward traffic, terminate TLS or translate gRPC-Web ↔ gRPC (Envoy, NGINX)."
                }
              },
              {
                "name": "Análise de JS / Web Bundles (gRPC-Web)",
                "type": "tech",
                "desc": "Engenharia reversa do JavaScript do cliente revela endpoints, nomes de métodos, definições Protobuf e arquitetura.",
                "tags": [
                  "gRPC-Web"
                ],
                "links": [
                  {
                    "label": "Vassallo — gRPC-Web recon",
                    "url": "https://blog.davidvassallo.me/2018/10/27/pentesting-grpc-web-recon-and-reverse-engineering/"
                  }
                ],
                "en": {
                  "name": "JS / web bundle analysis (gRPC-Web)",
                  "desc": "Reverse engineering the client-side JavaScript reveals endpoints, method names, Protobuf definitions and architecture."
                }
              },
              {
                "name": "Aspecto de segurança: Reflection ≠ vulnerabilidade",
                "type": "concept",
                "desc": "A disponibilidade de Reflection, isoladamente, não é necessariamente uma vulnerabilidade: o risco depende da exposição, das informações disponibilizadas e das possibilidades de abuso.",
                "en": {
                  "name": "Security note: Reflection ≠ vulnerability",
                  "desc": "Reflection being available is not necessarily a vulnerability on its own: the risk depends on exposure, the information disclosed and the possibilities for abuse."
                }
              }
            ]
          },
          {
            "name": "Validação de entradas e lógica",
            "desc": "Falhas de validação, tratamento de erros, regras de negócio e uso de recursos.",
            "en": {
              "name": "Input validation and logic",
              "desc": "Validation flaws, error handling, business rules and resource usage."
            },
            "children": [
              {
                "name": "Validação de entradas",
                "type": "tech",
                "desc": "Valores inesperados em campos Protobuf, campos ausentes/nulos/extremos, caracteres especiais, strings enormes, manipulação de IDs, enums fora do limite, validar se o servidor valida independentemente do cliente.\n\nPossíveis achados: SQL Injection, Command Injection, Path Traversal, SSRF, Mass Assignment.\n\nTipos Protobuf não garantem dados seguros.",
                "en": {
                  "name": "Input validation",
                  "desc": "Unexpected values in Protobuf fields, missing/null/extreme fields, special characters, huge strings, ID manipulation, out-of-range enums; check that the server validates independently of the client.\n\nPossible findings: SQL Injection, Command Injection, Path Traversal, SSRF, Mass Assignment.\n\nProtobuf types do not guarantee safe data."
                }
              },
              {
                "name": "Tratamento de erros",
                "type": "tech",
                "desc": "Mensagens Protobuf malformadas, métodos inexistentes, chamadas sem credenciais, análise de status codes e stack traces.\n\nINVALID_ARGUMENT, UNAUTHENTICATED, PERMISSION_DENIED, INTERNAL, UNAVAILABLE, RESOURCE_EXHAUSTED — não são vulnerabilidade por si; avaliar o uso e as informações associadas.",
                "en": {
                  "name": "Error handling",
                  "desc": "Malformed Protobuf messages, nonexistent methods, calls without credentials, analysis of status codes and stack traces.\n\nINVALID_ARGUMENT, UNAUTHENTICATED, PERMISSION_DENIED, INTERNAL, UNAVAILABLE, RESOURCE_EXHAUSTED — not vulnerabilities by themselves; evaluate their use and the associated information."
                }
              },
              {
                "name": "Lógica de negócio",
                "type": "tech",
                "desc": "Manipular parâmetros sensíveis, trocar IDs, operações fora de sequência, repetição de operações, pré-condições, teste entre usuários.\n\nPossíveis achados: BOLA/IDOR, authz horizontal/vertical, race conditions, replay, falhas de idempotência.",
                "en": {
                  "name": "Business logic",
                  "desc": "Manipulate sensitive parameters, swap IDs, out-of-sequence operations, repeated operations, preconditions, cross-user testing.\n\nPossible findings: BOLA/IDOR, horizontal/vertical authz, race conditions, replay, idempotency failures."
                }
              },
              {
                "name": "Gestão de recursos",
                "type": "tech",
                "desc": "Mensagens grandes, alta frequência, conexões longas, múltiplos streams, timeouts, rate limiting, limites de tamanho.\n\nPossíveis achados: DoS, exaustão de recursos/conexões.",
                "en": {
                  "name": "Resource management",
                  "desc": "Large messages, high frequency, long-lived connections, multiple streams, timeouts, rate limiting, size limits.\n\nPossible findings: DoS, resource/connection exhaustion."
                }
              }
            ]
          },
          {
            "name": "Ataques e abusos",
            "desc": "Técnicas para comprovar de forma controlada se uma falha é explorável.",
            "en": {
              "name": "Attacks and abuse",
              "desc": "Techniques to demonstrate, in a controlled way, whether a flaw is exploitable."
            },
            "children": [
              {
                "name": "DoS",
                "type": "tech",
                "desc": "Ausência/inadequação de limites de requisições, mensagens, conexões e streams.",
                "tags": [
                  "ghz"
                ],
                "en": {
                  "desc": "Missing/inadequate limits on requests, messages, connections and streams."
                }
              },
              {
                "name": "SSRF",
                "type": "tech",
                "desc": "Parâmetros controlados pelo cliente usados pelo servidor para requisitar serviços internos/externos sem validação.",
                "en": {
                  "desc": "Client-controlled parameters used by the server to request internal/external services without validation."
                }
              },
              {
                "name": "Injeção",
                "type": "tech",
                "desc": "Entradas dos métodos RPC alterando consultas, comandos ou operações do backend (ex.: SQLi no HTB «PC»).",
                "en": {
                  "name": "Injection",
                  "desc": "RPC method inputs altering backend queries, commands or operations (e.g. SQLi in HTB “PC”)."
                }
              },
              {
                "name": "Bypass de autenticação",
                "type": "tech",
                "desc": "Acessar métodos sem credenciais válidas ou explorar falhas na validação de identidade.",
                "en": {
                  "name": "Authentication bypass",
                  "desc": "Access methods without valid credentials or exploit flaws in identity validation."
                }
              },
              {
                "name": "Bypass de autorização",
                "type": "tech",
                "desc": "Executar operações sem privilégios (horizontal e vertical) — BFLA.",
                "en": {
                  "name": "Authorization bypass",
                  "desc": "Perform operations without privileges (horizontal and vertical) — BFLA."
                }
              }
            ]
          },
          {
            "name": "Impacto após comprometimento",
            "desc": "Avaliar o alcance de uma falha explorada, de forma controlada.",
            "en": {
              "name": "Post-compromise impact",
              "desc": "Assess the reach of an exploited flaw, in a controlled way."
            },
            "children": [
              {
                "name": "Escalação de privilégios",
                "type": "tech",
                "desc": "Usuário comum executando métodos administrativos; serviços acessando recursos de outro microsserviço; abuso de identidades de serviço.",
                "en": {
                  "name": "Privilege escalation",
                  "desc": "A regular user running administrative methods; services accessing another microservice's resources; abuse of service identities."
                }
              },
              {
                "name": "Movimentação lateral",
                "type": "tech",
                "desc": "Usar identidade comprometida em outros microsserviços; invocar RPCs internos; ausência de authn entre serviços; acesso via proxy.",
                "en": {
                  "name": "Lateral movement",
                  "desc": "Use a compromised identity on other microservices; invoke internal RPCs; missing authn between services; access via proxy."
                }
              },
              {
                "name": "Persistência",
                "type": "tech",
                "desc": "Credenciais de longa duração, criação indevida de identidades/tokens, alteração de configs. Avaliar de forma controlada — não é preciso criar persistência real.",
                "en": {
                  "name": "Persistence",
                  "desc": "Long-lived credentials, improper creation of identities/tokens, configuration changes. Assess in a controlled way — there is no need to create real persistence."
                }
              }
            ]
          },
          {
            "name": "Abordagem: Black / Gray / White box",
            "type": "concept",
            "desc": "White-box: .proto + código-fonte. Gray-box: informação parcial (tentar obter ao menos os .proto). Black-box: sem contratos — depende de Reflection, análise de tráfego e engenharia reversa.",
            "en": {
              "name": "Approach: Black / Gray / White box",
              "desc": "White-box: .proto + source code. Gray-box: partial information (try to obtain at least the .proto files). Black-box: no contracts — relies on Reflection, traffic analysis and reverse engineering."
            }
          }
        ]
      },
      {
        "name": "Ecossistema gRPC",
        "desc": "Dimensões técnicas que organizam a avaliação: autenticação/autorização, comunicação, transporte, serialização, proxies e aplicação. Cada dimensão é uma superfície de ataque. Muitas falhas vêm do ecossistema (HTTP/2, memória em C/C++, proxies) e não do design do gRPC.",
        "en": {
          "name": "gRPC ecosystem",
          "desc": "Technical dimensions that structure the assessment: authentication/authorization, communication, transport, serialization, proxies and application. Each dimension is an attack surface. Many flaws come from the ecosystem (HTTP/2, C/C++ memory, proxies) rather than from gRPC's design."
        },
        "children": [
          {
            "name": "Autenticação / Autorização",
            "desc": "gRPC oferece SSL/TLS, token (OAuth2/JWT) e ALTS, além de API de credenciais customizável. Dois níveis: call-level (token no metadata de cada RPC) e channel-level (TLS/mTLS). Recomendado: no mínimo channel-level; para controle granular combinar com call-level (defesa em profundidade).",
            "links": [
              {
                "label": "gRPC Auth",
                "url": "https://grpc.io/docs/guides/auth/"
              }
            ],
            "en": {
              "name": "Authentication / Authorization",
              "desc": "gRPC offers SSL/TLS, tokens (OAuth2/JWT) and ALTS, plus a customizable credentials API. Two levels: call-level (token in each RPC's metadata) and channel-level (TLS/mTLS). Recommended: at least channel-level; for granular control, combine with call-level (defense in depth)."
            },
            "children": [
              {
                "name": "JWT",
                "type": "tech",
                "desc": "Testes: sem JWT, expirado, conteúdo alterado, assinatura/algoritmo (alg confusion), emissores não confiáveis, validar iss/aud/exp/nbf, reutilizar token de outro usuário, políticas por método.\nProblemas: validação de assinatura inadequada, falha em expiração, replay, falta de segregação.",
                "en": {
                  "desc": "Tests: no JWT, expired, tampered content, signature/algorithm (alg confusion), untrusted issuers, validate iss/aud/exp/nbf, reuse another user's token, per-method policies.\nProblems: inadequate signature validation, expiry failures, replay, lack of segregation."
                }
              },
              {
                "name": "API Keys",
                "type": "tech",
                "desc": "Transmitidas em metadados? Expostas em logs? Chaves inválidas/revogadas, reutilização, acesso excessivo, rotação, segregação entre ambientes.",
                "en": {
                  "desc": "Sent in metadata? Exposed in logs? Invalid/revoked keys, reuse, excessive access, rotation, segregation between environments."
                }
              },
              {
                "name": "Metadata",
                "type": "tech",
                "desc": "Remover/alterar authorization, adicionar metadados arbitrários, alterar x-user-id, inconsistências proxy × serviço. Cenário crítico: backend confia em x-user-id enviado pelo cliente.\n\nauthorization: Bearer <token>\nx-api-key: <api-key>\nx-user-id: 123",
                "en": {
                  "desc": "Remove/alter authorization, add arbitrary metadata, change x-user-id, proxy × service inconsistencies. Critical scenario: the backend trusts an x-user-id sent by the client.\n\nauthorization: Bearer <token>\nx-api-key: <api-key>\nx-user-id: 123"
                }
              },
              {
                "name": "Interceptors",
                "type": "tech",
                "desc": "Middleware cliente/servidor (authn, authz, logging, métricas). Verificar se TODOS os métodos estão cobertos, tratamento de exceções, ops administrativas com controles extras. Falha típica: authz só em alguns métodos.",
                "links": [
                  {
                    "label": "Interceptors",
                    "url": "https://grpc.io/docs/guides/interceptors/"
                  }
                ],
                "en": {
                  "desc": "Client/server middleware (authn, authz, logging, metrics). Check that ALL methods are covered, exception handling, administrative operations with extra controls. Typical flaw: authz on only some methods."
                }
              },
              {
                "name": "mTLS",
                "type": "tech",
                "desc": "Conectar sem certificado de cliente quando exigido, certificado inválido/expirado/CA não confiável, validar identidade do certificado, revogação, serviços internos aceitando certs indevidos.",
                "en": {
                  "desc": "Connect without a client certificate when required, invalid/expired certificate/untrusted CA, validate certificate identity, revocation, internal services accepting improper certs."
                }
              },
              {
                "name": "OAuth 2.0 / OpenID Connect",
                "type": "concept",
                "desc": "Autenticação por chamada recomendada em IBM PTC Part 4 (OAuth2, JWT Bearer, OIDC).",
                "en": {
                  "desc": "Per-call authentication recommended in IBM PTC Part 4 (OAuth2, JWT Bearer, OIDC)."
                }
              },
              {
                "name": "ALTS",
                "type": "concept",
                "desc": "Application Layer Transport Security (Google): troca de chaves Diffie–Hellman; cliente e servidor precisam de certificados válidos.",
                "en": {
                  "desc": "Application Layer Transport Security (Google): Diffie–Hellman key exchange; client and server need valid certificates."
                }
              },
              {
                "name": "RBAC / ABAC",
                "type": "mitig",
                "desc": "Controle de acesso por papéis/atributos, em middleware antes da lógica do serviço; princípio do menor privilégio.",
                "en": {
                  "desc": "Role/attribute-based access control, in middleware before the service logic; principle of least privilege."
                }
              },
              {
                "name": "gRPC Authorization API (A43)",
                "type": "doc",
                "desc": "Proposta A43: políticas JSON declarativas per-RPC com deny rules → allow rules → negação por padrão. Casa identidade (SAN do cert), path e headers. Estática (string) ou dinâmica (arquivo recarregado). Baseada no RBAC do Envoy; coexiste com xDS (ambas devem permitir). C++, C-core e Go primeiro.",
                "links": [
                  {
                    "label": "Proposta A43",
                    "url": "https://github.com/grpc/proposal/blob/master/A43-grpc-authorization-api.md"
                  }
                ],
                "en": {
                  "desc": "Proposal A43: declarative per-RPC JSON policies with deny rules → allow rules → deny by default. Matches identity (cert SAN), path and headers. Static (string) or dynamic (reloaded file). Based on Envoy's RBAC; coexists with xDS (both must allow). C++, C-core and Go first."
                }
              }
            ]
          },
          {
            "name": "Comunicação",
            "desc": "Quatro modalidades de RPC; a avaliação de streaming deve cobrir o ciclo de vida completo (não só a autenticação inicial).",
            "en": {
              "name": "Communication",
              "desc": "Four RPC modes; streaming assessment must cover the full lifecycle (not only the initial authentication)."
            },
            "children": [
              {
                "name": "Unary RPC",
                "type": "concept",
                "desc": "1 request → 1 response.\nrpc GetUser(GetUserRequest) returns (GetUserResponse);\nTestar: manipular campos, trocar IDs, acesso a recursos de outros usuários, authn/authz, valores inesperados.",
                "en": {
                  "desc": "1 request → 1 response.\nrpc GetUser(GetUserRequest) returns (GetUserResponse);\nTest: manipulate fields, swap IDs, access other users' resources, authn/authz, unexpected values."
                }
              },
              {
                "name": "Client Streaming",
                "type": "concept",
                "desc": "rpc UploadData(stream UploadRequest) returns (UploadResponse);\nTestar: muitas mensagens (dentro do limite), ordem, interrupção no meio, duplicadas, limites de tamanho.",
                "en": {
                  "desc": "rpc UploadData(stream UploadRequest) returns (UploadResponse);\nTest: many messages (within the limit), ordering, mid-stream interruption, duplicates, size limits."
                }
              },
              {
                "name": "Server Streaming",
                "type": "concept",
                "desc": "rpc ListEvents(ListEventsRequest) returns (stream Event);\nTestar: autorização sobre todos os dados do stream, stream aberto indefinidamente, interrupções, limite de registros. (gRPC-Web só suporta em grpc-web-text/Base64.)",
                "en": {
                  "desc": "rpc ListEvents(ListEventsRequest) returns (stream Event);\nTest: authorization over all stream data, a stream left open indefinitely, interruptions, record limits. (gRPC-Web only supports this in grpc-web-text/Base64.)"
                }
              },
              {
                "name": "Bidirectional Streaming",
                "type": "concept",
                "desc": "rpc Chat(stream ChatMessage) returns (stream ChatMessage);\nTestar: concorrência, ordem, isolamento entre sessões, reconexão, authz durante toda a comunicação, consumo com múltiplos streams.",
                "en": {
                  "desc": "rpc Chat(stream ChatMessage) returns (stream ChatMessage);\nTest: concurrency, ordering, isolation between sessions, reconnection, authz throughout the whole communication, consumption with multiple streams."
                }
              },
              {
                "name": "Keepalive",
                "type": "concept",
                "desc": "Usa PING frames do HTTP/2. Parâmetros mal configurados → sobrecarga/DoS.",
                "links": [
                  {
                    "label": "Keepalive",
                    "url": "https://grpc.io/docs/guides/keepalive/"
                  }
                ],
                "en": {
                  "desc": "Uses HTTP/2 PING frames. Misconfigured parameters → overload/DoS."
                }
              },
              {
                "name": "Deadlines / timeouts",
                "type": "concept",
                "desc": "Sem deadline, recursos ficam alocados até o timeout padrão → exaustão, latência, memória.",
                "links": [
                  {
                    "label": "Deadlines",
                    "url": "https://grpc.io/blog/deadlines/"
                  }
                ],
                "en": {
                  "desc": "Without a deadline, resources stay allocated until the default timeout → exhaustion, latency, memory."
                }
              },
              {
                "name": "Metadata",
                "type": "concept",
                "desc": "Pares chave-valor por chamada. Ver ramo Autenticação.",
                "en": {
                  "desc": "Key-value pairs per call. See the Authentication branch."
                }
              },
              {
                "name": "Status codes & erro",
                "type": "concept",
                "desc": "OK, INVALID_ARGUMENT, UNAUTHENTICATED, PERMISSION_DENIED, RESOURCE_EXHAUSTED, INTERNAL… Cuidado com vazamento de detalhes em mensagens/trailers. No gRPC-Web: HTTP 200 não significa RPC bem-sucedida (ver grpc-status).",
                "links": [
                  {
                    "label": "Error handling",
                    "url": "https://grpc.io/docs/guides/error/"
                  }
                ],
                "en": {
                  "name": "Status codes & errors",
                  "desc": "OK, INVALID_ARGUMENT, UNAUTHENTICATED, PERMISSION_DENIED, RESOURCE_EXHAUSTED, INTERNAL… Beware of detail leakage in messages/trailers. In gRPC-Web: HTTP 200 does not mean the RPC succeeded (check grpc-status)."
                }
              },
              {
                "name": "Server Reflection",
                "type": "concept",
                "desc": "Expõe serviços/mensagens em runtime. Facilita dev/testes, mas permite enumeração. Desabilitar em produção.",
                "links": [
                  {
                    "label": "Reflection",
                    "url": "https://grpc.io/docs/guides/reflection/"
                  }
                ],
                "en": {
                  "desc": "Exposes services/messages at runtime. Eases development/testing but allows enumeration. Disable in production."
                }
              }
            ]
          },
          {
            "name": "Transporte",
            "desc": "HTTP/2 + TLS. Em arquiteturas com proxy avaliar cliente→proxy e proxy→microsserviço: proteger o primeiro trecho não garante o interno.",
            "en": {
              "name": "Transport",
              "desc": "HTTP/2 + TLS. In proxy architectures assess client→proxy and proxy→microservice: protecting the first hop does not guarantee the internal one."
            },
            "children": [
              {
                "name": "HTTP/2",
                "desc": "Multiplexação de streams, compressão de cabeçalhos (HPACK), full-duplex. Checar: versão negociada, limites de conexões/streams, frames malformados, tamanho de headers, CVEs conhecidos (Rapid Reset).",
                "links": [
                  {
                    "label": "RFC 9113",
                    "url": "https://datatracker.ietf.org/doc/html/rfc9113"
                  }
                ],
                "en": {
                  "desc": "Stream multiplexing, header compression (HPACK), full-duplex. Check: negotiated version, connection/stream limits, malformed frames, header size, known CVEs (Rapid Reset)."
                },
                "children": [
                  {
                    "name": "Rapid Reset",
                    "type": "attack",
                    "desc": "Cancelar requisições e reiniciar múltiplos streams rapidamente → DoS (CVE-2023-44487).",
                    "en": {
                      "desc": "Cancelling requests and resetting many streams rapidly → DoS (CVE-2023-44487)."
                    }
                  },
                  {
                    "name": "HTTP/2 flood (h2load)",
                    "type": "attack",
                    "desc": "Inundação HTTP/2 em L7; difícil de detectar.",
                    "links": [
                      {
                        "label": "h2load",
                        "url": "https://nghttp2.org/documentation/h2load-howto.html"
                      }
                    ],
                    "en": {
                      "desc": "HTTP/2 flood at L7; hard to detect."
                    }
                  },
                  {
                    "name": "Slow POST",
                    "type": "attack",
                    "desc": "Requisições parciais mantêm a conexão aberta.",
                    "en": {
                      "desc": "Partial requests keep the connection open."
                    }
                  },
                  {
                    "name": "HTTP/2 settings flood",
                    "type": "attack",
                    "desc": "Frames SETTINGS vazios consumindo recursos.",
                    "en": {
                      "desc": "Empty SETTINGS frames consuming resources."
                    }
                  },
                  {
                    "name": "HPACK desync / contabilidade",
                    "type": "vuln",
                    "desc": "Falhas no HPACK → dessincronização proxy/backend e vazamento de headers (CVE-2023-32731), desconexões/DoS (CVE-2023-33953).",
                    "en": {
                      "name": "HPACK desync / accounting",
                      "desc": "HPACK flaws → proxy/backend desynchronization and header leakage (CVE-2023-32731), disconnections/DoS (CVE-2023-33953)."
                    }
                  },
                  {
                    "name": "Single Packet Attack (Race Condition)",
                    "type": "attack",
                    "desc": "Exploração de race conditions via HTTP/2 com pacote único.",
                    "tags": [
                      "h2spacex"
                    ],
                    "links": [
                      {
                        "label": "h2spacex",
                        "url": "https://github.com/nxenon/h2spacex"
                      }
                    ],
                    "en": {
                      "desc": "Exploiting race conditions over HTTP/2 with a single packet."
                    }
                  }
                ]
              },
              {
                "name": "TLS",
                "desc": "Versões habilitadas, cipher suites, validade/cadeia/identidade/expiração/revogação do certificado, versões obsoletas, TLS entre proxy e backend, possibilidade de comunicação sem criptografia.",
                "en": {
                  "desc": "Enabled versions, cipher suites, certificate validity/chain/identity/expiry/revocation, obsolete versions, TLS between proxy and backend, possibility of unencrypted communication."
                },
                "children": [
                  {
                    "name": "Plaintext em produção",
                    "type": "vuln",
                    "desc": "usePlaintext() / InsecureChannelCredentials esquecidos. Trend Micro achou >11.000 projetos C++ no GitHub usando credenciais por canal inseguro. Detectar com grpcurl -plaintext + Wireshark.",
                    "en": {
                      "name": "Plaintext in production",
                      "desc": "usePlaintext() / InsecureChannelCredentials left in. Trend Micro found >11,000 C++ projects on GitHub using insecure channel credentials. Detect with grpcurl -plaintext + Wireshark."
                    }
                  },
                  {
                    "name": "Cifras fracas / TLS obsoleto",
                    "type": "vuln",
                    "desc": "Cipher suites inadequadas, versões TLS antigas.",
                    "en": {
                      "name": "Weak ciphers / obsolete TLS",
                      "desc": "Inadequate cipher suites, old TLS versions."
                    }
                  },
                  {
                    "name": "Certificados inválidos/expirados",
                    "type": "vuln",
                    "desc": "Falta de validação do certificado do servidor; gestão e rotação de certificados.",
                    "en": {
                      "name": "Invalid/expired certificates",
                      "desc": "Missing server certificate validation; certificate management and rotation."
                    }
                  },
                  {
                    "name": "Man-in-the-Middle",
                    "type": "attack",
                    "desc": "Interceptação/alteração de RPC sem TLS.",
                    "en": {
                      "desc": "RPC interception/tampering without TLS."
                    }
                  }
                ]
              },
              {
                "name": "HTTP/3 + AES-256 + HMAC (proposta acadêmica)",
                "type": "doc",
                "desc": "Khan & Ahamad (2024): framework com HTTP/3 e AES-256; reduz latência ~20%; não avaliou injeção/DDoS.",
                "en": {
                  "name": "HTTP/3 + AES-256 + HMAC (academic proposal)",
                  "desc": "Khan & Ahamad (2024): framework with HTTP/3 and AES-256; reduces latency by ~20%; did not evaluate injection/DDoS."
                }
              }
            ]
          },
          {
            "name": "Serialização (Protocol Buffers)",
            "desc": "Protobuf não é desserialização insegura por si só (formato tipado, não reconstrói objetos arbitrários), mas há risco em parser, validação semântica, processamento posterior e limites de recursos.",
            "links": [
              {
                "label": "Protobuf",
                "url": "https://protobuf.dev/"
              }
            ],
            "en": {
              "name": "Serialization (Protocol Buffers)",
              "desc": "Protobuf is not insecure deserialization by itself (typed format, does not rebuild arbitrary objects), but there is risk in the parser, semantic validation, downstream processing and resource limits."
            },
            "children": [
              {
                "name": "Exposição de .proto",
                "type": "vuln",
                "desc": "Revela serviços, estrutura de mensagens e padrões de comunicação ao atacante.",
                "en": {
                  "name": ".proto exposure",
                  "desc": "Reveals services, message structure and communication patterns to the attacker."
                }
              },
              {
                "name": "Campos sensíveis no schema",
                "type": "vuln",
                "desc": "Senhas, tokens, dados pessoais em mensagens aumentam o impacto de vazamentos (logs, transmissão).",
                "en": {
                  "name": "Sensitive fields in the schema",
                  "desc": "Passwords, tokens and personal data in messages increase the impact of leaks (logs, transmission)."
                }
              },
              {
                "name": "Campos repeated / mensagens aninhadas",
                "type": "vuln",
                "desc": "Payloads enormes e consumo excessivo de memória → exaustão de recursos.",
                "en": {
                  "name": "Repeated fields / nested messages",
                  "desc": "Huge payloads and excessive memory consumption → resource exhaustion."
                }
              },
              {
                "name": "Campos depreciados",
                "type": "tech",
                "desc": "Deprecated ≠ inseguro, mas verificar se ainda são aceitos e se mantêm comportamento inseguro/funcionalidade antiga.",
                "en": {
                  "name": "Deprecated fields",
                  "desc": "Deprecated ≠ insecure, but check whether they are still accepted and whether they keep insecure behavior/legacy functionality."
                }
              },
              {
                "name": "Fuzzing e manipulação de mensagens",
                "type": "tech",
                "desc": "Alterar valores, remover campos, adicionar campos desconhecidos, manipular repeated/enums/aninhadas, valores extremos.",
                "en": {
                  "name": "Fuzzing and message manipulation",
                  "desc": "Change values, remove fields, add unknown fields, manipulate repeated/enums/nested types, extreme values."
                }
              },
              {
                "name": "Black-box Protobuf (sem .proto)",
                "type": "tech",
                "desc": "Reconstruir/inferir tipos a partir do tráfego (Wireshark + xxd + protoc --decode_raw; BBPB; bRPC-Web).",
                "tags": [
                  "BBPB"
                ],
                "links": [
                  {
                    "label": "Vassallo — decoding",
                    "url": "https://blog.davidvassallo.me/2018/10/17/pentesting-grpc-protobuf-decoding-first-steps/"
                  }
                ],
                "en": {
                  "name": "Black-box Protobuf (no .proto)",
                  "desc": "Reconstruct/infer types from traffic (Wireshark + xxd + protoc --decode_raw; BBPB; bRPC-Web)."
                }
              },
              {
                "name": "Insecure Deserialization (Python/pickle)",
                "type": "vuln",
                "desc": "Tese SJSU: scanner (masscan, nmap, requests, base64, pickle) para detectar desserialização insegura em apps Python. Relevante para a camada de aplicação, não para Protobuf em si.",
                "links": [
                  {
                    "label": "SJSU",
                    "url": "https://scholarworks.sjsu.edu/etd_projects/1270/"
                  }
                ],
                "en": {
                  "desc": "SJSU thesis: scanner (masscan, nmap, requests, base64, pickle) to detect insecure deserialization in Python apps. Relevant to the application layer, not to Protobuf itself."
                }
              }
            ]
          },
          {
            "name": "Proxies, mesh e infraestrutura",
            "desc": "Proxies/gateways ampliam a superfície: requisições passam por vários componentes. Verificar listeners, portas administrativas, clusters, roteamento gRPC, validação de certificados, filtros HTTP, limites de mensagem, timeouts, tradução gRPC-Web e se o backend também aplica os controles (aceita chamadas diretas?).",
            "en": {
              "name": "Proxies, mesh and infrastructure",
              "desc": "Proxies/gateways widen the surface: requests pass through several components. Check listeners, admin ports, clusters, gRPC routing, certificate validation, HTTP filters, message limits, timeouts, gRPC-Web translation, and whether the backend also enforces the controls (does it accept direct calls?)."
            },
            "children": [
              {
                "name": "Envoy",
                "desc": "Proxy L7 com suporte nativo a gRPC; roteamento, balanceamento, gRPC-Web. ~88 vulnerabilidades catalogadas (overflows, memória) segundo CVEdetails.",
                "tags": [
                  "proxy"
                ],
                "links": [
                  {
                    "label": "Envoy",
                    "url": "https://www.envoyproxy.io/"
                  },
                  {
                    "label": "CVEdetails",
                    "url": "https://www.cvedetails.com/product/53798/Envoyproxy-Envoy.html"
                  }
                ],
                "en": {
                  "desc": "L7 proxy with native gRPC support; routing, load balancing, gRPC-Web. ~88 cataloged vulnerabilities (overflows, memory) according to CVEdetails."
                }
              },
              {
                "name": "NGINX",
                "desc": "Proxy/gateway; ingress. NGINX App Protect DoS protege L7 com detecção comportamental.",
                "tags": [
                  "proxy"
                ],
                "links": [
                  {
                    "label": "nginx",
                    "url": "https://nginx.org/"
                  }
                ],
                "en": {
                  "desc": "Proxy/gateway; ingress. NGINX App Protect DoS protects L7 with behavioral detection."
                }
              },
              {
                "name": "Istio",
                "desc": "Service mesh sobre Envoy (sidecar): mTLS automático, RBAC, telemetria. Riscos: política mal configurada, exposição do mesh, CVEs (ex.: CVE-2022-21679 bypass de authz por hosts/notHosts). Alto consumo e complexidade.",
                "tags": [
                  "mesh"
                ],
                "links": [
                  {
                    "label": "Security bulletins",
                    "url": "https://istio.io/latest/news/security/"
                  },
                  {
                    "label": "CVEdetails",
                    "url": "https://www.cvedetails.com/vendor/19931/"
                  }
                ],
                "en": {
                  "desc": "Service mesh on top of Envoy (sidecar): automatic mTLS, RBAC, telemetry. Risks: misconfigured policy, mesh exposure, CVEs (e.g. CVE-2022-21679 authz bypass via hosts/notHosts). High resource consumption and complexity."
                }
              },
              {
                "name": "Linkerd",
                "desc": "Service mesh leve para Kubernetes; mTLS automático e rotação de certs. CVEs reportados incluem SSRF e DoS.",
                "tags": [
                  "mesh"
                ],
                "links": [
                  {
                    "label": "Linkerd",
                    "url": "https://linkerd.io/"
                  }
                ],
                "en": {
                  "desc": "Lightweight service mesh for Kubernetes; automatic mTLS and certificate rotation. Reported CVEs include SSRF and DoS."
                }
              },
              {
                "name": "Kubernetes",
                "desc": "Orquestração. ~109 vulnerabilidades catalogadas (Directory Traversal, CSRF, SSRF, Open Redirect). Misconfigs: ausência de NetworkPolicies, isolamento fraco entre namespaces, RBAC permissivo → movimentação lateral.",
                "tags": [
                  "infra"
                ],
                "links": [
                  {
                    "label": "CVEdetails",
                    "url": "https://www.cvedetails.com/vendor/15867/"
                  }
                ],
                "en": {
                  "desc": "Orchestration. ~109 cataloged vulnerabilities (Directory Traversal, CSRF, SSRF, Open Redirect). Misconfigs: missing NetworkPolicies, weak isolation between namespaces, permissive RBAC → lateral movement."
                }
              },
              {
                "name": "Proxy de segurança centralizado (proposta)",
                "type": "doc",
                "desc": "Thiyagarajan et al. (2025): alternativa leve a Istio/Envoy unificando mTLS + JWT + RBAC sem sidecars.",
                "links": [
                  {
                    "label": "IJCA 2025",
                    "url": "https://doi.org/10.5120/ijca2025925359"
                  }
                ],
                "en": {
                  "name": "Centralized security proxy (proposal)",
                  "desc": "Thiyagarajan et al. (2025): a lightweight alternative to Istio/Envoy unifying mTLS + JWT + RBAC without sidecars."
                }
              },
              {
                "name": "Bypass do proxy (backend exposto)",
                "type": "vuln",
                "desc": "Proxy aplica a política, mas o backend aceita chamadas diretas sem os mesmos controles.",
                "en": {
                  "name": "Proxy bypass (exposed backend)",
                  "desc": "The proxy enforces the policy, but the backend accepts direct calls without the same controls."
                }
              },
              {
                "name": "Interface administrativa exposta",
                "type": "vuln",
                "desc": "Porta de admin do proxy acessível; TLS mal configurado; roteamento incorreto; exposição de serviços internos.",
                "en": {
                  "name": "Exposed administrative interface",
                  "desc": "Proxy admin port reachable; misconfigured TLS; incorrect routing; exposure of internal services."
                }
              },
              {
                "name": "Banco de dados",
                "type": "concept",
                "desc": "Repositório persistente: injeção, DoS e acesso não autorizado.",
                "en": {
                  "name": "Database",
                  "desc": "Persistent repository: injection, DoS and unauthorized access."
                }
              }
            ]
          },
          {
            "name": "Aplicação / implementação",
            "desc": "Escolha de linguagem, bibliotecas e práticas de código.",
            "en": {
              "name": "Application / implementation",
              "desc": "Choice of language, libraries and coding practices."
            },
            "children": [
              {
                "name": "Linguagem: C-core vs Go/Java",
                "type": "concept",
                "desc": "Wrappers de C-core exigem gestão manual de memória (buffer overflow, use-after-free). Go e Java reduzem esse risco.",
                "en": {
                  "name": "Language: C-core vs Go/Java",
                  "desc": "C-core wrappers require manual memory management (buffer overflow, use-after-free). Go and Java reduce this risk."
                }
              },
              {
                "name": "Credenciais hard-coded",
                "type": "vuln",
                "desc": "Credenciais de serviços gRPC expostas em repositórios GitHub.",
                "en": {
                  "name": "Hard-coded credentials",
                  "desc": "gRPC service credentials exposed in GitHub repositories."
                }
              },
              {
                "name": "Dependências vulneráveis",
                "type": "vuln",
                "desc": "Versões vulneráveis do protobuf/gRPC permitem prototype pollution e RCE; usar SCA (Snyk).",
                "tags": [
                  "SCA"
                ],
                "en": {
                  "name": "Vulnerable dependencies",
                  "desc": "Vulnerable versions of protobuf/gRPC allow prototype pollution and RCE; use SCA (Snyk)."
                }
              },
              {
                "name": "Prototype Pollution (JS)",
                "type": "vuln",
                "desc": "Bibliotecas JavaScript usadas em ambientes gRPC-Web.",
                "links": [
                  {
                    "label": "Snyk",
                    "url": "https://security.snyk.io/vuln/SNYK-JS-GRPC-598671"
                  },
                  {
                    "label": "CVE-2020-7768",
                    "url": "https://nvd.nist.gov/vuln/detail/CVE-2020-7768"
                  }
                ],
                "en": {
                  "desc": "JavaScript libraries used in gRPC-Web environments."
                }
              },
              {
                "name": "SQL Injection / XSS",
                "type": "vuln",
                "desc": "Falta de validação e sanitização de entrada (HTB «PC», F5 «Hello Nerd»).",
                "en": {
                  "desc": "Missing input validation and sanitization (HTB “PC”, F5 “Hello Nerd”)."
                }
              },
              {
                "name": "Escolha do padrão de comunicação",
                "type": "vuln",
                "desc": "Sem definir o tipo correto, é possível forçar várias respostas em um serviço que deveria ser unary (IBM Part 4).",
                "en": {
                  "name": "Choosing the communication pattern",
                  "desc": "Without defining the correct type, it is possible to force multiple responses from a service that should be unary (IBM Part 4)."
                }
              }
            ]
          },
          {
            "name": "gRPC-Web",
            "desc": "Extensão para navegadores: cliente JS fala HTTP/1.1 com um proxy (Envoy/NGINX) que traduz para gRPC/HTTP2. Suporta unary e server-streaming apenas em grpc-web-text (Base64). Amplia a superfície por expor gRPC em endpoints HTTP públicos.",
            "links": [
              {
                "label": "grpc-web",
                "url": "https://github.com/grpc/grpc-web"
              },
              {
                "label": "Tutorial",
                "url": "https://grpc.io/docs/platforms/web/basics/"
              }
            ],
            "en": {
              "desc": "A browser extension: the JS client speaks HTTP/1.1 to a proxy (Envoy/NGINX) that translates to gRPC/HTTP2. Supports unary and server-streaming only in grpc-web-text (Base64). Widens the surface by exposing gRPC on public HTTP endpoints."
            },
            "children": [
              {
                "name": "CORS",
                "type": "vuln",
                "desc": "Origens não confiáveis autorizadas / reflexão de Origin / coringa. CORS não substitui authn/authz.",
                "links": [
                  {
                    "label": "Connect CORS",
                    "url": "https://connectrpc.com/docs/cors/"
                  }
                ],
                "en": {
                  "desc": "Untrusted origins allowed / Origin reflection / wildcard. CORS is not a substitute for authn/authz."
                }
              },
              {
                "name": "XSS → roubo de JWT",
                "type": "attack",
                "desc": "Tokens expostos no navegador (localStorage) podem ser capturados e reutilizados.",
                "en": {
                  "name": "XSS → JWT theft",
                  "desc": "Tokens exposed in the browser (localStorage) can be captured and reused."
                }
              },
              {
                "name": "CSRF",
                "type": "vuln",
                "desc": "Em autenticação por sessão/cookies; mitigar com token CSRF / double-submit.",
                "links": [
                  {
                    "label": "CSRF interceptor (rk-boot)",
                    "url": "https://medium.com/@mofcloud/grpc-csrf-interceptor-on-grpc-gateway-31559f477918"
                  }
                ],
                "en": {
                  "desc": "In session/cookie authentication; mitigate with a CSRF token / double-submit."
                }
              },
              {
                "name": "Auth por token vs sessão",
                "type": "concept",
                "desc": "Bearer token no metadata (HTTP headers) é mais robusto e compatível, inclusive com WebSocket. Sessão atrás de middleware: frágil (metadata como headers é detalhe de implementação; conexão longa autenticada só no início).",
                "links": [
                  {
                    "label": "StackOverflow",
                    "url": "https://stackoverflow.com/questions/54883895/securely-exposing-a-grpc-service-with-authentication-using-grpc-web"
                  }
                ],
                "en": {
                  "name": "Token vs session auth",
                  "desc": "A bearer token in metadata (HTTP headers) is more robust and compatible, including with WebSocket. Session behind middleware: fragile (metadata as headers is an implementation detail; a long-lived connection authenticated only at the start)."
                }
              },
              {
                "name": "Replay attacks",
                "type": "attack",
                "desc": "Reutilização de requisições legítimas sem nonce / tokens de curta duração.",
                "en": {
                  "desc": "Reuse of legitimate requests without a nonce / short-lived tokens."
                }
              },
              {
                "name": "Formato de payload",
                "type": "concept",
                "desc": "application/grpc-web+proto vs application/grpc-web-text (Base64). Detecção de gRPC-Web: Content-Type, base64, parsing do tamanho.",
                "tags": [
                  "BBPB"
                ],
                "en": {
                  "name": "Payload format",
                  "desc": "application/grpc-web+proto vs application/grpc-web-text (Base64). Detecting gRPC-Web: Content-Type, base64, length parsing."
                }
              },
              {
                "name": "Frameworks relacionados",
                "type": "concept",
                "desc": "Connect (família de libs compatíveis com gRPC e browsers), improbable-eng/grpc-web, grpc-gateway, rk-boot.",
                "links": [
                  {
                    "label": "improbable grpc-web",
                    "url": "https://github.com/improbable-eng/grpc-web"
                  },
                  {
                    "label": "grpc-gateway",
                    "url": "https://github.com/grpc-ecosystem/grpc-gateway"
                  },
                  {
                    "label": "Connect",
                    "url": "https://connectrpc.com/docs/cors/"
                  }
                ],
                "en": {
                  "name": "Related frameworks",
                  "desc": "Connect (a family of libraries compatible with gRPC and browsers), improbable-eng/grpc-web, grpc-gateway, rk-boot."
                }
              },
              {
                "name": "Falta de guia oficial de segurança",
                "type": "doc",
                "desc": "Issue #338 no repo grpc-web pede documentação de boas práticas (XSS/CSRF, authn).",
                "links": [
                  {
                    "label": "Issue #338",
                    "url": "https://github.com/grpc/grpc-web/issues/338"
                  }
                ],
                "en": {
                  "name": "Lack of an official security guide",
                  "desc": "Issue #338 in the grpc-web repo asks for best-practice documentation (XSS/CSRF, authn)."
                }
              },
              {
                "name": "Reversing / hooking (Android)",
                "type": "tech",
                "desc": "Alterar valores em memória em apps Android com Frida e Brida (Burp).",
                "tags": [
                  "Frida",
                  "Brida"
                ],
                "en": {
                  "name": "Reversing / hooking (Android)",
                  "desc": "Change in-memory values in Android apps with Frida and Brida (Burp)."
                }
              }
            ]
          }
        ]
      },
      {
        "name": "Fluxos de avaliação",
        "desc": "Fluxogramas do framework (Figuras 16–26 da qualificação) separados para gRPC nativo e gRPC-Web.",
        "en": {
          "name": "Assessment flows",
          "desc": "Framework flowcharts (Figures 16–26 of the qualification), separated for native gRPC and gRPC-Web."
        },
        "children": [
          {
            "name": "Fluxo gRPC",
            "desc": "Decisão central: .proto disponível? Sim → white/gray-box. Não → black-box (Reflection, tráfego, engenharia reversa, fuzzing).",
            "en": {
              "name": "gRPC flow",
              "desc": "Central decision: is the .proto available? Yes → white/gray-box. No → black-box (Reflection, traffic, reverse engineering, fuzzing)."
            },
            "children": [
              {
                "name": "1. Identificação inicial",
                "type": "tech",
                "desc": "Servidor, endereço, porta, transporte, TLS, Reflection; serviços e métodos expostos.",
                "en": {
                  "name": "1. Initial identification",
                  "desc": "Server, address, port, transport, TLS, Reflection; exposed services and methods."
                }
              },
              {
                "name": "2. Decisão sobre .proto",
                "type": "tech",
                "desc": "Com .proto: enumerar serviços/métodos/mensagens/campos/ops sensíveis. Sem .proto: Reflection, análise de tráfego, engenharia reversa de clientes, fuzzing.",
                "en": {
                  "name": "2. Decision on .proto",
                  "desc": "With .proto: enumerate services/methods/messages/fields/sensitive operations. Without .proto: Reflection, traffic analysis, client reverse engineering, fuzzing."
                }
              },
              {
                "name": "3. Enumeração de serviços e métodos",
                "type": "tech",
                "desc": "Enumerar serviços RPC, endpoints expostos, métodos; reflexão; escaneamento nas portas 50051, 50052, 8080, 443; identificar proxies e métodos administrativos.",
                "tags": [
                  "grpcurl",
                  "nmap"
                ],
                "en": {
                  "name": "3. Service and method enumeration",
                  "desc": "Enumerate RPC services, exposed endpoints, methods; reflection; scan ports 50051, 50052, 8080, 443; identify proxies and administrative methods."
                }
              },
              {
                "name": "4. Status codes, erros, vazamento",
                "type": "tech",
                "desc": "Respostas válidas/inválidas/não autorizadas; stack traces, caminhos, classes, bibliotecas; códigos de status, metadados e trailers.",
                "en": {
                  "name": "4. Status codes, errors, leakage",
                  "desc": "Valid/invalid/unauthorized responses; stack traces, paths, classes, libraries; status codes, metadata and trailers."
                }
              },
              {
                "name": "5. AuthN/AuthZ, metadados, TLS/mTLS",
                "type": "tech",
                "desc": "Quatro grupos: (1) Metadados; (2) Autenticação; (3) TLS/mTLS; (4) Autorização.",
                "en": {
                  "name": "5. AuthN/AuthZ, metadata, TLS/mTLS",
                  "desc": "Four groups: (1) Metadata; (2) Authentication; (3) TLS/mTLS; (4) Authorization."
                }
              },
              {
                "name": "6. Manipulação de streams e tamanho",
                "type": "tech",
                "desc": "Múltiplos streams, mensagens fora de ordem, interrupções, conexões longas, repetição, concorrência; mensagens de tamanhos variados, limites, repeated/aninhadas, consumo de memória.",
                "en": {
                  "name": "6. Stream and size manipulation",
                  "desc": "Multiple streams, out-of-order messages, interruptions, long-lived connections, repetition, concurrency; messages of varying sizes, limits, repeated/nested fields, memory consumption."
                }
              },
              {
                "name": "7. Certificados, cifras, HTTP/2",
                "type": "tech",
                "desc": "Validade, cadeia, identidade, expiração, revogação; versões TLS; ciphers; limites de streams, controle de fluxo e CVEs do HTTP/2.",
                "en": {
                  "name": "7. Certificates, ciphers, HTTP/2",
                  "desc": "Validity, chain, identity, expiry, revocation; TLS versions; ciphers; stream limits, flow control and HTTP/2 CVEs."
                }
              },
              {
                "name": "8. Campos, tipos, limites, regras de negócio",
                "type": "tech",
                "desc": "Valores extremos, campos ausentes/adicionais/desconhecidos/repetidos, operações fora de sequência, IDs, mudança de estado, repetição; campos depreciados.",
                "en": {
                  "name": "8. Fields, types, limits, business rules",
                  "desc": "Extreme values, missing/additional/unknown/repeated fields, out-of-sequence operations, IDs, state changes, repetition; deprecated fields."
                }
              }
            ]
          },
          {
            "name": "Fluxo gRPC-Web",
            "desc": "Considera comunicação via aplicação web e presença de proxy compatível.",
            "en": {
              "name": "gRPC-Web flow",
              "desc": "Considers communication through a web application and the presence of a compatible proxy."
            },
            "children": [
              {
                "name": "1. Identificação inicial",
                "type": "tech",
                "desc": "Endpoint gRPC-Web, proxy, protocolo, métodos, tráfego HTTP, metadados, autenticação e artefatos do cliente (JS / Web Bundles).",
                "en": {
                  "name": "1. Initial identification",
                  "desc": "gRPC-Web endpoint, proxy, protocol, methods, HTTP traffic, metadata, authentication and client artifacts (JS / web bundles)."
                }
              },
              {
                "name": "2. Decisão sobre definições",
                "type": "tech",
                "desc": "Com definições: enumerar e identificar gateway/transformações. Sem: engenharia reversa de JS, Web Bundles, requisições capturadas no browser, fuzzing, buscar Protobuf em artefatos.",
                "en": {
                  "name": "2. Decision on definitions",
                  "desc": "With definitions: enumerate and identify the gateway/transformations. Without: reverse engineer JS, web bundles, requests captured in the browser, fuzzing, look for Protobuf in artifacts."
                }
              },
              {
                "name": "3. Enumeração de serviços e métodos",
                "type": "tech",
                "desc": "Endpoints HTTP, métodos RPC nas requisições, headers, metadados de auth, proxy de tradução, serviços acessíveis diretamente sem gateway.",
                "tags": [
                  "Burp",
                  "gRPC-Scan"
                ],
                "en": {
                  "name": "3. Service and method enumeration",
                  "desc": "HTTP endpoints, RPC methods in requests, headers, auth metadata, translation proxy, services reachable directly without the gateway."
                }
              },
              {
                "name": "4. Erros e vazamento",
                "type": "tech",
                "desc": "HTTP status, grpc-status, grpc-message, stack traces; comparar gRPC × gRPC-Web. HTTP 200 ≠ sucesso da RPC.",
                "en": {
                  "name": "4. Errors and leakage",
                  "desc": "HTTP status, grpc-status, grpc-message, stack traces; compare gRPC × gRPC-Web. HTTP 200 ≠ RPC success."
                }
              },
              {
                "name": "5. Metadados, autenticação, CORS, autorização",
                "type": "tech",
                "desc": "Manipular cabeçalhos/metadados, métodos sem credenciais, tokens inválidos, trocar IDs; política de CORS e origens não confiáveis.",
                "en": {
                  "name": "5. Metadata, authentication, CORS, authorization",
                  "desc": "Manipulate headers/metadata, methods without credentials, invalid tokens, swap IDs; CORS policy and untrusted origins."
                }
              },
              {
                "name": "6. Referência ao WSTG",
                "type": "doc",
                "desc": "Info gathering, configuração, identidade, authn, authz, sessão, validação de entrada, erros, lógica de negócio, client-side.",
                "links": [
                  {
                    "label": "WSTG",
                    "url": "https://owasp.org/www-project-web-security-testing-guide/"
                  }
                ],
                "en": {
                  "name": "6. WSTG reference",
                  "desc": "Info gathering, configuration, identity, authn, authz, session, input validation, errors, business logic, client-side."
                }
              },
              {
                "name": "7. Vulnerabilidades e configs do proxy",
                "type": "tech",
                "desc": "Versão do proxy, CVEs publicados, configs inseguras, interfaces admin, tradução, metadados, TLS, CORS, roteamento, acesso direto ao backend.",
                "en": {
                  "name": "7. Proxy vulnerabilities and configs",
                  "desc": "Proxy version, published CVEs, insecure configs, admin interfaces, translation, metadata, TLS, CORS, routing, direct backend access."
                }
              }
            ]
          }
        ]
      },
      {
        "name": "Ferramentas",
        "desc": "Ferramentas de apoio (Figura 27 e Survey §4.2). Servem a execução, observação e documentação — não substituem a análise técnica.",
        "en": {
          "name": "Tools",
          "desc": "Supporting tools (Figure 27 and Survey §4.2). They serve execution, observation and documentation — they do not replace technical analysis."
        },
        "children": [
          {
            "name": "Interceptação e manipulação",
            "en": {
              "name": "Interception and manipulation"
            },
            "children": [
              {
                "name": "Burp Suite",
                "type": "tool",
                "desc": "Interceptação/manipulação de requisições; ótimo para gRPC-Web, cabeçalhos, auth, CORS, metadados. Não suporta gRPC nativo — depende de extensões.",
                "tags": [
                  "GUI",
                  "proxy",
                  "gRPC-Web"
                ],
                "links": [
                  {
                    "label": "Burp",
                    "url": "https://portswigger.net/burp"
                  }
                ],
                "en": {
                  "desc": "Request interception/manipulation; great for gRPC-Web, headers, auth, CORS, metadata. Does not support native gRPC — depends on extensions."
                }
              },
              {
                "name": "gRPC-Web Coder (Burp ext.)",
                "type": "tool",
                "desc": "Codifica/decodifica payloads gRPC-Web (grpc-web-text e +proto) para manipulação. Parte do gRPC Pentest Suite.",
                "tags": [
                  "Burp",
                  "gRPC-Web"
                ],
                "links": [
                  {
                    "label": "BApp Store",
                    "url": "https://portswigger.net/bappstore/63b92be302fa4521bf18d74b3adbbc00"
                  },
                  {
                    "label": "Repo",
                    "url": "https://github.com/nxenon/grpc-pentest-suite"
                  }
                ],
                "en": {
                  "desc": "Encodes/decodes gRPC-Web payloads (grpc-web-text and +proto) for manipulation. Part of the gRPC Pentest Suite."
                }
              },
              {
                "name": "bRPC-Web (Burp ext.)",
                "type": "tool",
                "desc": "Desmonta/modifica requisições e respostas gRPC-Web sem .proto (heurística + Protoscope). Só gRPC-Web.",
                "tags": [
                  "Burp",
                  "gRPC-Web",
                  "heurística"
                ],
                "links": [
                  {
                    "label": "Repo",
                    "url": "https://github.com/CompassSecurity/bRPC"
                  },
                  {
                    "label": "Blog Compass",
                    "url": "https://blog.compass-security.com/?p=9666"
                  }
                ],
                "en": {
                  "desc": "Disassembles/modifies gRPC-Web requests and responses without a .proto (heuristics + Protoscope). gRPC-Web only."
                }
              },
              {
                "name": "Blackbox Protobuf (BBPB)",
                "type": "tool",
                "desc": "Decodifica/edita Protobuf sem definição (lib Python bbpb, CLI, extensão Burp/Jython, addon mitmproxy). Pode ser estendida para gRPC-Web.",
                "tags": [
                  "Burp",
                  "Python",
                  "black-box"
                ],
                "links": [
                  {
                    "label": "NCC Group",
                    "url": "https://github.com/nccgroup/blackboxprotobuf"
                  }
                ],
                "en": {
                  "desc": "Decodes/edits Protobuf without a definition (Python bbpb lib, CLI, Burp/Jython extension, mitmproxy addon). Can be extended to gRPC-Web."
                }
              },
              {
                "name": "OWASP ZAP",
                "type": "tool",
                "desc": "Suporte a gRPC com encode/decode de Protobuf (add-on).",
                "tags": [
                  "GUI",
                  "grátis"
                ],
                "links": [
                  {
                    "label": "gRPC support",
                    "url": "https://www.zaproxy.org/docs/desktop/addons/grpc-support/"
                  }
                ],
                "en": {
                  "desc": "gRPC support with Protobuf encode/decode (add-on)."
                }
              },
              {
                "name": "Postman",
                "type": "tool",
                "desc": "Executa chamadas gRPC, importa .proto ou usa Reflection.",
                "tags": [
                  "GUI",
                  "reflection"
                ],
                "links": [
                  {
                    "label": "Docs gRPC",
                    "url": "https://learning.postman.com/docs/sending-requests/grpc/grpc-request-interface/"
                  }
                ],
                "en": {
                  "desc": "Runs gRPC calls, imports .proto or uses Reflection."
                }
              },
              {
                "name": "Insomnia",
                "type": "tool",
                "desc": "Alternativa ao Postman; importa .proto, executa chamadas e analisa respostas.",
                "tags": [
                  "GUI"
                ],
                "links": [
                  {
                    "label": "Insomnia",
                    "url": "https://insomnia.rest"
                  },
                  {
                    "label": "gRPC requests",
                    "url": "https://developer.konghq.com/insomnia/grpc-requests/"
                  }
                ],
                "en": {
                  "desc": "Alternative to Postman; imports .proto, runs calls and analyzes responses."
                }
              },
              {
                "name": "Frida / Brida",
                "type": "tool",
                "desc": "Hooking dinâmico em apps Android que usam gRPC; Brida integra Frida ao Burp.",
                "tags": [
                  "mobile",
                  "hooking"
                ],
                "links": [
                  {
                    "label": "Frida",
                    "url": "https://frida.re"
                  },
                  {
                    "label": "Brida",
                    "url": "https://github.com/federicodotta/Brida"
                  }
                ],
                "en": {
                  "desc": "Dynamic hooking in Android apps that use gRPC; Brida integrates Frida with Burp."
                }
              }
            ]
          },
          {
            "name": "Enumeração e clientes gRPC",
            "en": {
              "name": "Enumeration and gRPC clients"
            },
            "children": [
              {
                "name": "grpcurl",
                "type": "tool",
                "desc": "«curl para gRPC». list, describe, -d para enviar dados, -msg-template, -plaintext. Usa .proto ou Reflection.\n\ngrpcurl -plaintext host:50051 list\ngrpcurl -plaintext host:50051 describe pkg.Svc.Method",
                "tags": [
                  "CLI",
                  "reflection"
                ],
                "links": [
                  {
                    "label": "Repo",
                    "url": "https://github.com/fullstorydev/grpcurl"
                  }
                ],
                "en": {
                  "desc": "“curl for gRPC”. list, describe, -d to send data, -msg-template, -plaintext. Uses .proto or Reflection.\n\ngrpcurl -plaintext host:50051 list\ngrpcurl -plaintext host:50051 describe pkg.Svc.Method"
                }
              },
              {
                "name": "gRPC UI (grpcui)",
                "type": "tool",
                "desc": "Interface web (tipo Swagger UI) para descobrir e executar métodos.\n\ngrpcui -plaintext localhost:50051",
                "tags": [
                  "GUI",
                  "Go"
                ],
                "links": [
                  {
                    "label": "Repo",
                    "url": "https://github.com/fullstorydev/grpcui"
                  }
                ],
                "en": {
                  "desc": "Web interface (Swagger UI-like) to discover and run methods.\n\ngrpcui -plaintext localhost:50051"
                }
              },
              {
                "name": "Evans CLI",
                "type": "tool",
                "desc": "Cliente REPL interativo com sugestões. ./evans -r -p 50051 → show package, package X, show service, service Y, call Method.",
                "tags": [
                  "CLI"
                ],
                "links": [
                  {
                    "label": "Repo",
                    "url": "https://github.com/ktr0731/evans"
                  }
                ],
                "en": {
                  "desc": "Interactive REPL client with suggestions. ./evans -r -p 50051 → show package, package X, show service, service Y, call Method."
                }
              },
              {
                "name": "BloomRPC",
                "type": "tool",
                "desc": "Cliente gráfico: carrega o .proto e permite enviar payloads; suporta TLS customizado. Projeto descontinuado («former GUI client»).",
                "tags": [
                  "GUI"
                ],
                "links": [
                  {
                    "label": "Repo",
                    "url": "https://github.com/bloomrpc/bloomrpc"
                  }
                ],
                "notes": "Alternativas ativas: grpcui, Postman, Insomnia.",
                "en": {
                  "desc": "Graphical client: loads the .proto and lets you send payloads; supports custom TLS. Discontinued project (“former GUI client”).",
                  "notes": "Active alternatives: grpcui, Postman, Insomnia."
                }
              },
              {
                "name": "buf curl",
                "type": "tool",
                "desc": "Invoca endpoints gRPC, gRPC-Web e Connect; schema via Reflection, .proto local, BSR, git. Equivalente moderno ao grpcurl.",
                "tags": [
                  "CLI",
                  "Connect",
                  "gRPC-Web"
                ],
                "links": [
                  {
                    "label": "Docs",
                    "url": "https://buf.build/docs/reference/cli/buf/curl/"
                  }
                ],
                "en": {
                  "desc": "Invokes gRPC, gRPC-Web and Connect endpoints; schema via Reflection, local .proto, BSR, git. A modern equivalent to grpcurl."
                }
              }
            ]
          },
          {
            "name": "Reconhecimento e tráfego",
            "en": {
              "name": "Reconnaissance and traffic"
            },
            "children": [
              {
                "name": "nmap",
                "type": "tool",
                "desc": "Descoberta de portas/serviços e identificação inicial da superfície.",
                "tags": [
                  "CLI"
                ],
                "links": [
                  {
                    "label": "nmap",
                    "url": "https://nmap.org/"
                  }
                ],
                "en": {
                  "desc": "Port/service discovery and initial identification of the surface."
                }
              },
              {
                "name": "Wireshark",
                "type": "tool",
                "desc": "Análise de tráfego, headers HTTP/2, TLS. Detecta dados em texto claro. Conteúdo criptografado exige chaves/acesso aos endpoints.",
                "tags": [
                  "GUI"
                ],
                "links": [
                  {
                    "label": "Wireshark",
                    "url": "https://www.wireshark.org/"
                  }
                ],
                "en": {
                  "desc": "Traffic analysis, HTTP/2 headers, TLS. Detects cleartext data. Encrypted content requires keys/access to the endpoints."
                }
              },
              {
                "name": "gRPC-Scan (gRPC Pentest Suite)",
                "type": "tool",
                "desc": "Escaneia arquivos JavaScript (webpack) do gRPC-Web para detectar endpoints, serviços, mensagens e tipos de campos.\n\npython3 grpc-scan.py --file main.js",
                "tags": [
                  "gRPC-Web",
                  "Python"
                ],
                "links": [
                  {
                    "label": "Repo",
                    "url": "https://github.com/nxenon/grpc-pentest-suite"
                  }
                ],
                "notes": "Existe outro «grpc-scan» (enumeração cega por diferenças de código de erro) — confirmar a qual você se refere no diagrama.",
                "en": {
                  "desc": "Scans gRPC-Web JavaScript files (webpack) to detect endpoints, services, messages and field types.\n\npython3 grpc-scan.py --file main.js",
                  "notes": "There is another “grpc-scan” (blind enumeration via error-code differences) — confirm which one you mean in the diagram."
                }
              },
              {
                "name": "gRPClyzer",
                "type": "tool",
                "desc": "Scanner de descoberta de serviços gRPC em portas comuns (sugestão encontrada na busca — avaliar).",
                "tags": [
                  "Go",
                  "sugerido"
                ],
                "links": [
                  {
                    "label": "Repo",
                    "url": "https://github.com/0x4f53/gRPClyzer",
                    "verify": true
                  }
                ],
                "en": {
                  "desc": "Scanner for discovering gRPC services on common ports (suggestion found in the search — evaluate)."
                }
              }
            ]
          },
          {
            "name": "Fuzzing e carga",
            "en": {
              "name": "Fuzzing and load"
            },
            "children": [
              {
                "name": "proto-fuzzer",
                "type": "tool",
                "desc": "Fuzz tester para gRPC + proto3: mensagens aleatórias válidas (randomProtoMessage.js), mutações determinísticas (mutateProtoMessage.js), runner.js até o serviço cair.",
                "tags": [
                  "fuzzing",
                  "Node.js"
                ],
                "links": [
                  {
                    "label": "Repo",
                    "url": "https://github.com/ChaosCabbage/proto-fuzzer"
                  }
                ],
                "en": {
                  "desc": "Fuzz tester for gRPC + proto3: valid random messages (randomProtoMessage.js), deterministic mutations (mutateProtoMessage.js), runner.js until the service goes down."
                }
              },
              {
                "name": "ProtoFuzz (Trail of Bits)",
                "type": "tool",
                "desc": "Fuzzer genérico de Protocol Buffers que deriva entradas da definição do formato.",
                "tags": [
                  "fuzzing",
                  "Python"
                ],
                "links": [
                  {
                    "label": "Repo",
                    "url": "https://github.com/trailofbits/protofuzz"
                  }
                ],
                "notes": "No diagrama: «gRPC protofuzz».",
                "en": {
                  "desc": "Generic Protocol Buffers fuzzer that derives inputs from the format definition.",
                  "notes": "In the diagram: “gRPC protofuzz”."
                }
              },
              {
                "name": "gRPC-Fuzzer (Viasat)",
                "type": "tool",
                "desc": "Fuzzer para serviços gRPC baseado em protofuzz.",
                "tags": [
                  "fuzzing",
                  "Python"
                ],
                "links": [
                  {
                    "label": "Repo",
                    "url": "https://github.com/Viasat/gRPC-Fuzzer"
                  }
                ],
                "en": {
                  "desc": "Fuzzer for gRPC services based on protofuzz."
                }
              },
              {
                "name": "grpc-fuzz",
                "type": "tool",
                "desc": "Citado por Tanner Security para automatizar descoberta de SQLi e corrupção de memória.",
                "tags": [
                  "fuzzing"
                ],
                "links": [
                  {
                    "label": "Tanner Security",
                    "url": "https://tannersecurity.com/grpc-penetration-testing/"
                  }
                ],
                "notes": "Repositório não confirmado.",
                "en": {
                  "desc": "Cited by Tanner Security to automate discovery of SQLi and memory corruption.",
                  "notes": "Repository not confirmed."
                }
              },
              {
                "name": "ghz",
                "type": "tool",
                "desc": "Teste de carga gRPC. Útil para verificar a ausência de rate limiting sob alta concorrência.",
                "tags": [
                  "carga",
                  "DoS",
                  "Go"
                ],
                "links": [
                  {
                    "label": "Repo",
                    "url": "https://github.com/bojand/ghz"
                  }
                ],
                "en": {
                  "desc": "gRPC load testing. Useful for checking the absence of rate limiting under high concurrency."
                }
              },
              {
                "name": "Coverage-guided fuzzing de gRPC (Lappalainen, 2021)",
                "type": "doc",
                "desc": "Fuzzer que gera entradas a partir de .proto e muta a estrutura das mensagens (structure-aware).",
                "en": {
                  "name": "Coverage-guided fuzzing of gRPC (Lappalainen, 2021)",
                  "desc": "Fuzzer that generates inputs from .proto and mutates message structure (structure-aware)."
                }
              }
            ]
          },
          {
            "name": "Comerciais / SAST / DAST",
            "en": {
              "name": "Commercial / SAST / DAST"
            },
            "children": [
              {
                "name": "StackHawk (HawkScan)",
                "type": "tool",
                "desc": "Scanner dinâmico para gRPC (usa descriptor set).",
                "tags": [
                  "comercial",
                  "DAST"
                ],
                "links": [
                  {
                    "label": "gRPC",
                    "url": "https://www.stackhawk.com/solutions/grpc"
                  }
                ],
                "en": {
                  "desc": "Dynamic scanner for gRPC (uses a descriptor set)."
                }
              },
              {
                "name": "Snyk",
                "type": "tool",
                "desc": "Análise estática e SCA para dependências vulneráveis.",
                "tags": [
                  "comercial",
                  "SCA",
                  "SAST"
                ],
                "links": [
                  {
                    "label": "Snyk",
                    "url": "https://snyk.io/"
                  }
                ],
                "en": {
                  "desc": "Static analysis and SCA for vulnerable dependencies."
                }
              },
              {
                "name": "Black Duck Defensics",
                "type": "tool",
                "desc": "Fuzzer baseado em modelo com suporte a gRPC (importa .proto).",
                "tags": [
                  "comercial",
                  "fuzzing"
                ],
                "links": [
                  {
                    "label": "Blog",
                    "url": "https://www.blackduck.com/blog/defensics-grpc-support-for-web-mobile-app-testing.html"
                  }
                ],
                "en": {
                  "desc": "Model-based fuzzer with gRPC support (imports .proto)."
                }
              },
              {
                "name": "Wallarm",
                "type": "tool",
                "desc": "WAF com parsing de gRPC (Node ≥ 2.14).",
                "tags": [
                  "comercial",
                  "WAF"
                ],
                "links": [
                  {
                    "label": "Post",
                    "url": "https://lab.wallarm.com/protecting-grpc-applications-and-apis/"
                  }
                ],
                "en": {
                  "desc": "WAF with gRPC parsing (Node ≥ 2.14)."
                }
              },
              {
                "name": "NGINX App Protect DoS",
                "type": "tool",
                "desc": "Proteção L7 contra DoS em gRPC com detecção estatística/comportamental.",
                "tags": [
                  "comercial",
                  "DoS"
                ],
                "links": [
                  {
                    "label": "F5",
                    "url": "https://www.f5.com/company/blog/nginx/secure-grpc-apps-against-severe-dos-attacks-nginx-app-protect-dos"
                  }
                ],
                "en": {
                  "desc": "L7 DoS protection for gRPC with statistical/behavioral detection."
                }
              }
            ]
          },
          {
            "name": "Labs e alvos vulneráveis",
            "en": {
              "name": "Labs and vulnerable targets"
            },
            "children": [
              {
                "name": "grpc-lab (nxenon)",
                "type": "tool",
                "desc": "Laboratório gRPC-Web com SQLi ocultos.",
                "tags": [
                  "lab"
                ],
                "links": [
                  {
                    "label": "Repo",
                    "url": "https://github.com/nxenon/grpc-lab"
                  }
                ],
                "en": {
                  "desc": "gRPC-Web lab with hidden SQLi."
                }
              },
              {
                "name": "Hello Nerd (F5 Labs)",
                "type": "tool",
                "desc": "App gRPC propositalmente vulnerável (injeção, exposição de dados, indisponibilidade).",
                "tags": [
                  "lab"
                ],
                "links": [
                  {
                    "label": "Artigo",
                    "url": "https://www.f5.com/labs/articles/will-grpc-be-the-next-protocol-to-slip-by-your-defenses",
                    "label_en": "Article"
                  }
                ],
                "en": {
                  "desc": "Intentionally vulnerable gRPC app (injection, data exposure, unavailability)."
                }
              },
              {
                "name": "Hack The Box — PC",
                "type": "tool",
                "desc": "Máquina Linux com serviço gRPC: SQL Injection via id + RCE no pyLoad.",
                "tags": [
                  "lab",
                  "CTF"
                ],
                "links": [
                  {
                    "label": "HTB",
                    "url": "https://www.hackthebox.com/machines/pc"
                  }
                ],
                "en": {
                  "desc": "Linux machine with a gRPC service: SQL Injection via id + RCE in pyLoad."
                }
              }
            ]
          },
          {
            "name": "Modelagem de ameaças (ferramentas)",
            "en": {
              "name": "Threat modeling (tools)"
            },
            "children": [
              {
                "name": "Microsoft Threat Modeling Tool",
                "type": "tool",
                "desc": "DFDs, limites de confiança e identificação de ameaças STRIDE. Usada no estudo (~100 ameaças).",
                "tags": [
                  "STRIDE",
                  "DFD"
                ],
                "links": [
                  {
                    "label": "Docs",
                    "url": "https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool"
                  }
                ],
                "en": {
                  "desc": "DFDs, trust boundaries and STRIDE threat identification. Used in the study (~100 threats)."
                }
              },
              {
                "name": "OWASP Threat Dragon",
                "type": "tool",
                "desc": "Modelagem, documentação de componentes, fluxos e ameaças.",
                "links": [
                  {
                    "label": "Projeto",
                    "url": "https://owasp.org/www-project-threat-dragon/",
                    "label_en": "Project"
                  }
                ],
                "en": {
                  "desc": "Modeling, documentation of components, flows and threats."
                }
              },
              {
                "name": "Threagile",
                "type": "tool",
                "desc": "Modelagem arquitetural e identificação de riscos.",
                "links": [
                  {
                    "label": "Site",
                    "url": "https://threagile.io"
                  }
                ],
                "en": {
                  "desc": "Architectural modeling and risk identification."
                }
              },
              {
                "name": "AWS Threat Composer",
                "type": "tool",
                "desc": "Apoio à documentação de ameaças e mitigações.",
                "links": [
                  {
                    "label": "Repo",
                    "url": "https://github.com/awslabs/threat-composer"
                  }
                ],
                "en": {
                  "desc": "Support for documenting threats and mitigations."
                }
              },
              {
                "name": "draw.io",
                "type": "tool",
                "desc": "Diagramas de arquitetura/DFD. Diagramação — não identifica vulnerabilidades automaticamente.",
                "tags": [
                  "diagramação"
                ],
                "links": [
                  {
                    "label": "draw.io",
                    "url": "https://www.drawio.com"
                  }
                ],
                "en": {
                  "desc": "Architecture/DFD diagrams. Diagramming — does not identify vulnerabilities automatically."
                }
              },
              {
                "name": "Miro",
                "type": "tool",
                "desc": "Organização colaborativa de cenários de ameaça e fluxos de ataque.",
                "tags": [
                  "colaboração"
                ],
                "links": [
                  {
                    "label": "Miro",
                    "url": "https://miro.com"
                  }
                ],
                "en": {
                  "desc": "Collaborative organization of threat scenarios and attack flows."
                }
              }
            ]
          }
        ]
      },
      {
        "name": "CVEs",
        "desc": "Vulnerabilidades catalogadas do ecossistema gRPC (Tabela 1 e Apêndice A da qualificação + Survey). Confirmar scores/detalhes no NVD antes de publicar.",
        "links": [
          {
            "label": "CVEdetails — gRPC",
            "url": "https://www.cvedetails.com/vulnerability-list/vendor_id-16352/Grpc.html"
          }
        ],
        "en": {
          "desc": "Cataloged vulnerabilities of the gRPC ecosystem (Table 1 and Appendix A of the qualification + Survey). Confirm scores/details in the NVD before publishing."
        },
        "children": [
          {
            "name": "Memória (C/C++) — 2017",
            "en": {
              "name": "Memory (C/C++) — 2017"
            },
            "children": [
              {
                "name": "CVE-2017-9431",
                "type": "cve",
                "desc": "Buffer overflow baseado em heap em core/lib/iomgr/error.c → escrita fora dos limites.",
                "tags": [
                  "buffer overflow",
                  "C"
                ],
                "links": [
                  {
                    "label": "NVD",
                    "url": "https://nvd.nist.gov/vuln/detail/CVE-2017-9431"
                  }
                ],
                "cve": {
                  "cvss": 9.8,
                  "affected": "gRPC < abr/2017 (C core)",
                  "status": "catalogado",
                  "status_en": "cataloged"
                },
                "en": {
                  "desc": "Heap-based buffer overflow in core/lib/iomgr/error.c → out-of-bounds write."
                }
              },
              {
                "name": "CVE-2017-7860",
                "type": "cve",
                "desc": "Heap buffer overflow na função parse_unix (não valida o tamanho da entrada).",
                "tags": [
                  "buffer overflow",
                  "C"
                ],
                "links": [
                  {
                    "label": "NVD",
                    "url": "https://nvd.nist.gov/vuln/detail/CVE-2017-7860"
                  }
                ],
                "cve": {
                  "cvss": 9.8,
                  "affected": "gRPC C core",
                  "status": "catalogado",
                  "status_en": "cataloged"
                },
                "en": {
                  "desc": "Heap buffer overflow in the parse_unix function (does not validate input size)."
                }
              },
              {
                "name": "CVE-2017-7861",
                "type": "cve",
                "desc": "Escrita fora dos limites durante gpr_free (gerência de ponteiros) → corrupção de dados / execução arbitrária.",
                "tags": [
                  "memória",
                  "C"
                ],
                "links": [
                  {
                    "label": "NVD",
                    "url": "https://nvd.nist.gov/vuln/detail/CVE-2017-7861"
                  }
                ],
                "cve": {
                  "cvss": 9.8,
                  "affected": "gRPC C core",
                  "status": "catalogado",
                  "status_en": "cataloged"
                },
                "en": {
                  "desc": "Out-of-bounds write during gpr_free (pointer management) → data corruption / arbitrary execution."
                }
              },
              {
                "name": "CVE-2017-8359",
                "type": "cve",
                "desc": "Use-after-free baseado em heap em grpc_call_destroy.",
                "tags": [
                  "use-after-free",
                  "C"
                ],
                "links": [
                  {
                    "label": "NVD",
                    "url": "https://nvd.nist.gov/vuln/detail/CVE-2017-8359"
                  }
                ],
                "cve": {
                  "cvss": 9.8,
                  "affected": "gRPC C core",
                  "status": "catalogado",
                  "status_en": "cataloged"
                },
                "en": {
                  "desc": "Heap-based use-after-free in grpc_call_destroy."
                }
              }
            ]
          },
          {
            "name": "HTTP/2 e HPACK — 2023",
            "en": {
              "name": "HTTP/2 and HPACK — 2023"
            },
            "children": [
              {
                "name": "CVE-2023-44487",
                "type": "cve",
                "desc": "HTTP/2 Rapid Reset: cancelamento rápido de streams → DoS em larga escala.",
                "tags": [
                  "HTTP/2",
                  "DoS"
                ],
                "links": [
                  {
                    "label": "NVD",
                    "url": "https://nvd.nist.gov/vuln/detail/CVE-2023-44487"
                  },
                  {
                    "label": "Google Cloud",
                    "url": "https://cloud.google.com/blog/products/identity-security/how-it-works-the-novel-http2-rapid-reset-ddos-attack"
                  }
                ],
                "cve": {
                  "cvss": 7.5,
                  "affected": "HTTP/2 (protocolo) — impacta gRPC",
                  "status": "catalogado",
                  "status_en": "cataloged",
                  "affected_en": "HTTP/2 (protocol) — affects gRPC"
                },
                "en": {
                  "desc": "HTTP/2 Rapid Reset: rapid stream cancellation → large-scale DoS."
                }
              },
              {
                "name": "CVE-2023-32731",
                "type": "cve",
                "desc": "Bug no HPACK ignora parsing/mutações → dessincroniza tabelas proxy/backend e permite vazamento de headers.",
                "tags": [
                  "HPACK",
                  "proxy",
                  "info leak"
                ],
                "links": [
                  {
                    "label": "NVD",
                    "url": "https://nvd.nist.gov/vuln/detail/CVE-2023-32731"
                  }
                ],
                "cve": {
                  "cvss": 7.5,
                  "affected": "gRPC (HPACK)",
                  "status": "catalogado",
                  "status_en": "cataloged"
                },
                "en": {
                  "desc": "A bug in HPACK skips parsing/mutations → desynchronizes proxy/backend tables and allows header leakage."
                }
              },
              {
                "name": "CVE-2023-33953",
                "type": "cve",
                "desc": "Erros de contabilidade na tabela HPACK → desconexões e DoS.",
                "tags": [
                  "HPACK",
                  "DoS"
                ],
                "links": [
                  {
                    "label": "NVD",
                    "url": "https://nvd.nist.gov/vuln/detail/CVE-2023-33953"
                  }
                ],
                "cve": {
                  "cvss": 7.5,
                  "affected": "gRPC (HPACK)",
                  "status": "catalogado",
                  "status_en": "cataloged"
                },
                "en": {
                  "desc": "Accounting errors in the HPACK table → disconnections and DoS."
                }
              }
            ]
          },
          {
            "name": "DoS em implementações",
            "en": {
              "name": "DoS in implementations"
            },
            "children": [
              {
                "name": "CVE-2023-4785",
                "type": "cve",
                "desc": "Ausência de tratamento de erros adequado → crash remoto / DoS.",
                "tags": [
                  "DoS"
                ],
                "links": [
                  {
                    "label": "NVD",
                    "url": "https://nvd.nist.gov/vuln/detail/CVE-2023-4785"
                  }
                ],
                "cve": {
                  "cvss": 7.5,
                  "affected": "gRPC",
                  "status": "catalogado",
                  "status_en": "cataloged"
                },
                "en": {
                  "desc": "Lack of proper error handling → remote crash / DoS."
                }
              },
              {
                "name": "CVE-2024-11407",
                "type": "cve",
                "desc": "DoS por corrupção de dados no processamento de mensagens.",
                "tags": [
                  "DoS",
                  "C++"
                ],
                "links": [
                  {
                    "label": "NVD",
                    "url": "https://nvd.nist.gov/vuln/detail/CVE-2024-11407"
                  }
                ],
                "cve": {
                  "cvss": 7.5,
                  "affected": "gRPC C++",
                  "status": "catalogado",
                  "status_en": "cataloged"
                },
                "en": {
                  "desc": "DoS through data corruption in message processing."
                }
              },
              {
                "name": "CVE-2021-36153",
                "type": "cve",
                "desc": "Validação de entrada incompleta (estados internos) permite DoS remoto sem autenticação.",
                "tags": [
                  "DoS",
                  "Swift",
                  "gRPC-Web"
                ],
                "links": [
                  {
                    "label": "NVD",
                    "url": "https://nvd.nist.gov/vuln/detail/CVE-2021-36153"
                  }
                ],
                "cve": {
                  "affected": "gRPC Swift (GRPCWebToHTTP2ServerCodec)",
                  "status": "Apêndice A",
                  "status_en": "Appendix A"
                },
                "en": {
                  "desc": "Incomplete input validation (internal states) allows unauthenticated remote DoS."
                }
              },
              {
                "name": "CVE-2026-84445",
                "type": "cve",
                "desc": "RPC sem :authority/Host causa panic em RouteAndProcess (internal/xds/server/routing.go) fora do recover por RPC → encerra o servidor.",
                "tags": [
                  "DoS",
                  "Go",
                  "xDS"
                ],
                "links": [
                  {
                    "label": "NVD",
                    "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-84445"
                  }
                ],
                "cve": {
                  "affected": "gRPC-Go (xds.NewGRPCServer)",
                  "status": "Apêndice A — severidade alta",
                  "status_en": "Appendix A — high severity"
                },
                "notes": "Confirmar o ID no NVD (extraído da qualificação).",
                "en": {
                  "desc": "An RPC without :authority/Host causes a panic in RouteAndProcess (internal/xds/server/routing.go) outside the per-RPC recover → terminates the server.",
                  "notes": "Confirm the ID in the NVD (extracted from the qualification)."
                }
              },
              {
                "name": "CVE-2026-48069",
                "type": "cve",
                "desc": "Mensagem comprimida inválida → erro não tratado na descompressão derruba o processo; explorável sem autenticação.",
                "tags": [
                  "DoS",
                  "Node.js"
                ],
                "links": [
                  {
                    "label": "NVD",
                    "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-48069"
                  }
                ],
                "cve": {
                  "affected": "@grpc/grpc-js (Node.js)",
                  "status": "Apêndice A",
                  "status_en": "Appendix A"
                },
                "notes": "Confirmar o ID no NVD (extraído da qualificação).",
                "en": {
                  "desc": "Invalid compressed message → unhandled error in decompression brings the process down; exploitable without authentication.",
                  "notes": "Confirm the ID in the NVD (extracted from the qualification)."
                }
              }
            ]
          },
          {
            "name": "Ecossistema (JS, mesh, proxies)",
            "en": {
              "name": "Ecosystem (JS, mesh, proxies)"
            },
            "children": [
              {
                "name": "CVE-2020-7768",
                "type": "cve",
                "desc": "Prototype pollution em biblioteca JS de gRPC, relevante para gRPC-Web.",
                "tags": [
                  "prototype pollution",
                  "JS"
                ],
                "links": [
                  {
                    "label": "NVD",
                    "url": "https://nvd.nist.gov/vuln/detail/CVE-2020-7768"
                  },
                  {
                    "label": "Snyk",
                    "url": "https://security.snyk.io/vuln/SNYK-JS-GRPC-598671"
                  }
                ],
                "cve": {
                  "affected": "gRPC (npm) — Prototype Pollution",
                  "status": "Survey"
                },
                "en": {
                  "desc": "Prototype pollution in a gRPC JS library, relevant to gRPC-Web."
                }
              },
              {
                "name": "CVE-2022-21679",
                "type": "cve",
                "desc": "Bypass de políticas de autorização baseadas em hosts/notHosts → acesso não autorizado.",
                "tags": [
                  "Istio",
                  "authz bypass"
                ],
                "links": [
                  {
                    "label": "Istio-security-2022-001",
                    "url": "https://istio.io/latest/news/security/istio-security-2022-001/"
                  }
                ],
                "cve": {
                  "affected": "Istio",
                  "status": "Survey"
                },
                "en": {
                  "desc": "Bypass of authorization policies based on hosts/notHosts → unauthorized access."
                }
              },
              {
                "name": "CVEs de proxies citados na qualificação (§5.15)",
                "type": "cve",
                "desc": "A seção de Proxies lista «2026-42945, 2026-9256, 2026-123633, 2026-123007» sem produto nem descrição. Identificar o produto (Envoy/NGINX/Istio?), descrever e classificar.",
                "tags": [
                  "a verificar",
                  "proxy"
                ],
                "cve": {
                  "status": "A VERIFICAR",
                  "status_en": "TO VERIFY"
                },
                "notes": "TODO: confirmar cada ID no NVD, associar produto/versão e preencher descrição.",
                "en": {
                  "name": "Proxy CVEs cited in the qualification (§5.15)",
                  "desc": "The Proxies section lists “2026-42945, 2026-9256, 2026-123633, 2026-123007” with no product or description. Identify the product (Envoy/NGINX/Istio?), describe and classify.",
                  "notes": "TODO: confirm each ID in the NVD, associate product/version and fill in the description."
                }
              }
            ]
          },
          {
            "name": "Auditorias",
            "en": {
              "name": "Audits"
            },
            "children": [
              {
                "name": "Cure53 / CNCF (2019) — gRPC C++ v1.24.x",
                "type": "doc",
                "desc": "Auditoria white-box + pentest assistido por código (GCP) sobre HTTP/2 stack, criptografia/autenticação, compressão e buffering. 3 achados, 1 relevante:\n• DoS por ponteiro não inicializado: path vazio em cabeçalho → null deref → crash.\n• gpr_free não zera ponteiros (dangling).\n• Possível overflow de inteiro em gpr_malloc ao multiplicar tamanhos.",
                "links": [
                  {
                    "label": "Relatório",
                    "url": "https://github.com/grpc/grpc/blob/master/doc/security_audit.md",
                    "label_en": "Report"
                  }
                ],
                "en": {
                  "name": "Cure53 / CNCF (2019) — gRPC C++ v1.24.x",
                  "desc": "White-box audit + code-assisted pentest (GCP) on the HTTP/2 stack, cryptography/authentication, compression and buffering. 3 findings, 1 relevant:\n• DoS via uninitialized pointer: empty header path → null deref → crash.\n• gpr_free does not zero pointers (dangling).\n• Possible integer overflow in gpr_malloc when multiplying sizes."
                }
              },
              {
                "name": "Trend Micro (2020) — DoS em C/C++",
                "type": "doc",
                "desc": "DoS em implementação C/C++ ao abrir/fechar conexões em curto período; não reproduzido em Java e Go. >11.000 projetos C++ com InsecureChannelCredentials.",
                "links": [
                  {
                    "label": "Artigo",
                    "url": "https://www.trendmicro.com/en_us/research/20/h/how-unsecure-grpc-implementations-can-compromise-apis.html",
                    "label_en": "Article"
                  }
                ],
                "en": {
                  "name": "Trend Micro (2020) — DoS in C/C++",
                  "desc": "DoS in C/C++ implementation when opening/closing connections in a short period; not reproduced in Java and Go. >11,000 C++ projects with InsecureChannelCredentials."
                }
              }
            ]
          }
        ]
      },
      {
        "name": "Ataques e vulnerabilidades",
        "desc": "Visão por categoria de risco (Survey Tabela 3 + literatura cinzenta).",
        "en": {
          "name": "Attacks and vulnerabilities",
          "desc": "View by risk category (Survey Table 3 + grey literature)."
        },
        "children": [
          {
            "name": "RPC genérico",
            "desc": "10 métodos de ataque a chamadas RPC (artigo LinkedIn / V. Goyal).",
            "links": [
              {
                "label": "LinkedIn",
                "url": "https://www.linkedin.com/pulse/attack-methods-rpc-calls-ethical-hacker-vartul-goyal",
                "verify": true
              },
              {
                "label": "CQR — Unsecured RPC",
                "url": "https://cqr.company/web-vulnerabilities/unsecured-remote-procedure-calls-rpc/",
                "verify": true
              }
            ],
            "en": {
              "name": "Generic RPC",
              "desc": "10 attack methods against RPC calls (LinkedIn article / V. Goyal)."
            },
            "children": [
              {
                "name": "Buffer Overflow",
                "type": "attack",
                "desc": "Sobrescrever o buffer do servidor RPC para executar código arbitrário.",
                "en": {
                  "desc": "Overwrite the RPC server's buffer to execute arbitrary code."
                }
              },
              {
                "name": "Man-in-the-Middle",
                "type": "attack",
                "desc": "Interceptar e modificar a transmissão RPC.",
                "en": {
                  "desc": "Intercept and modify the RPC transmission."
                }
              },
              {
                "name": "Reflection attack",
                "type": "attack",
                "desc": "Enviar conteúdo malicioso ao servidor RPC para que o reflita à vítima.",
                "en": {
                  "desc": "Send malicious content to the RPC server so that it reflects it to the victim."
                }
              },
              {
                "name": "Brute-force",
                "type": "attack",
                "desc": "Scripts gerando muitas requisições com diferentes parâmetros.",
                "en": {
                  "desc": "Scripts generating many requests with different parameters."
                }
              },
              {
                "name": "Null Session",
                "type": "attack",
                "desc": "Sessão nula para obter informações sensíveis.",
                "en": {
                  "desc": "Null session to obtain sensitive information."
                }
              },
              {
                "name": "DoS",
                "type": "attack",
                "desc": "Sobrecarga de requisições.",
                "en": {
                  "desc": "Request overload."
                }
              },
              {
                "name": "Authentication Bypass",
                "type": "attack",
                "desc": "Burlar mecanismos de autenticação.",
                "en": {
                  "desc": "Circumvent authentication mechanisms."
                }
              },
              {
                "name": "Directory Traversal",
                "type": "attack",
                "desc": "Acessar diretórios sem permissão.",
                "en": {
                  "desc": "Access directories without permission."
                }
              },
              {
                "name": "Parameter Tampering",
                "type": "attack",
                "desc": "Modificar parâmetros de requisições RPC.",
                "en": {
                  "desc": "Modify RPC request parameters."
                }
              },
              {
                "name": "Code Injection",
                "type": "attack",
                "desc": "Injeção de comandos → execução arbitrária no servidor.",
                "en": {
                  "desc": "Command injection → arbitrary execution on the server."
                }
              },
              {
                "name": "Pyro4 / XHR / iframe",
                "type": "vuln",
                "desc": "Pyro4 com multiplex≠False (socket hijacking); XHR sem validar origem (CSRF); iframe sem X-Frame-Options/CSP.",
                "en": {
                  "name": "Pyro4 / XHR / iframe",
                  "desc": "Pyro4 with multiplex≠False (socket hijacking); XHR without origin validation (CSRF); iframe without X-Frame-Options/CSP."
                }
              },
              {
                "name": "Vulnerabilidades RPC famosas",
                "type": "doc",
                "desc": "BlueKeep (2019), EternalBlue (2017), TeamViewer (2016), Heartbleed (2014).",
                "en": {
                  "name": "Well-known RPC vulnerabilities",
                  "desc": "BlueKeep (2019), EternalBlue (2017), TeamViewer (2016), Heartbleed (2014)."
                }
              }
            ]
          },
          {
            "name": "Específicas do gRPC",
            "en": {
              "name": "gRPC-specific"
            },
            "children": [
              {
                "name": "Insecure Deserialization",
                "type": "vuln",
                "desc": "Falta de validação antes de desserializar (camada de aplicação, ex.: pickle).",
                "en": {
                  "desc": "Missing validation before deserializing (application layer, e.g. pickle)."
                }
              },
              {
                "name": "JWT (replay, roubo, alg confusion)",
                "type": "vuln",
                "desc": "Tokens mal implementados/validados.",
                "en": {
                  "name": "JWT (replay, theft, alg confusion)",
                  "desc": "Poorly implemented/validated tokens."
                }
              },
              {
                "name": "CORS mal configurado",
                "type": "vuln",
                "desc": "Origens maliciosas enviando requisições a apps gRPC-Web.",
                "en": {
                  "name": "Misconfigured CORS",
                  "desc": "Malicious origins sending requests to gRPC-Web apps."
                }
              },
              {
                "name": "Excesso de informação (Reflection, erros)",
                "type": "vuln",
                "desc": "Falta de criptografia, exposição de serviços via Reflection, mensagens verbosas.",
                "en": {
                  "name": "Excessive information (Reflection, errors)",
                  "desc": "Missing encryption, services exposed via Reflection, verbose messages."
                }
              },
              {
                "name": "Buffer Overflow / memória",
                "type": "vuln",
                "desc": "Servidores em C/C++.",
                "en": {
                  "name": "Buffer overflow / memory",
                  "desc": "C/C++ servers."
                }
              },
              {
                "name": "DDoS / ausência de rate limiting",
                "type": "vuln",
                "desc": "Abuso de recursos HTTP/2, streams e keepalive.",
                "en": {
                  "name": "DDoS / missing rate limiting",
                  "desc": "Abuse of HTTP/2 resources, streams and keepalive."
                }
              },
              {
                "name": "Injeção (SQLi / XSS)",
                "type": "vuln",
                "desc": "Manipulação de payload sem sanitização.",
                "en": {
                  "name": "Injection (SQLi / XSS)",
                  "desc": "Payload manipulation without sanitization."
                }
              },
              {
                "name": "Prototype Pollution",
                "type": "vuln",
                "desc": "Bibliotecas JS em gRPC-Web.",
                "en": {
                  "desc": "JS libraries in gRPC-Web."
                }
              },
              {
                "name": "MITM",
                "type": "vuln",
                "desc": "Ausência de TLS entre serviços.",
                "en": {
                  "desc": "No TLS between services."
                }
              },
              {
                "name": "BFLA / BOLA",
                "type": "vuln",
                "desc": "Métodos críticos sem autenticação/autorização; acesso a objetos de outros usuários.",
                "en": {
                  "desc": "Critical methods without authentication/authorization; access to other users' objects."
                }
              },
              {
                "name": "Service Reflection exposto",
                "type": "vuln",
                "desc": "Enumeração de serviços (IBM Part 3).",
                "en": {
                  "name": "Exposed Service Reflection",
                  "desc": "Service enumeration (IBM Part 3)."
                }
              },
              {
                "name": "Definição Protobuf insegura",
                "type": "vuln",
                "desc": "Serviços/campos que não deveriam estar expostos.",
                "en": {
                  "name": "Insecure Protobuf definition",
                  "desc": "Services/fields that should not be exposed."
                }
              }
            ]
          },
          {
            "name": "Microsserviços / infraestrutura",
            "en": {
              "name": "Microservices / infrastructure"
            },
            "children": [
              {
                "name": "Broken access control",
                "type": "vuln",
                "desc": "Falhas de controle de acesso na API.",
                "en": {
                  "desc": "Access control flaws in the API."
                }
              },
              {
                "name": "Tokens em armazenamento inseguro",
                "type": "vuln",
                "desc": "Uso de localStorage.",
                "en": {
                  "name": "Tokens in insecure storage",
                  "desc": "Use of localStorage."
                }
              },
              {
                "name": "Movimentação lateral",
                "type": "attack",
                "desc": "Sem NetworkPolicies / RBAC permissivo no Kubernetes.",
                "en": {
                  "name": "Lateral movement",
                  "desc": "No NetworkPolicies / permissive RBAC in Kubernetes."
                }
              },
              {
                "name": "Serviços impostores",
                "type": "attack",
                "desc": "Sem mTLS, um serviço malicioso se passa por legítimo.",
                "en": {
                  "name": "Impostor services",
                  "desc": "Without mTLS, a malicious service impersonates a legitimate one."
                }
              },
              {
                "name": "Bibliotecas de terceiros vulneráveis",
                "type": "vuln",
                "desc": "Containers e dependências.",
                "en": {
                  "name": "Vulnerable third-party libraries",
                  "desc": "Containers and dependencies."
                }
              }
            ]
          }
        ]
      },
      {
        "name": "Mitigações e boas práticas",
        "desc": "Defesa em profundidade para gRPC.",
        "links": [
          {
            "label": "OWASP gRPC Cheat Sheet",
            "url": "https://cheatsheetseries.owasp.org/cheatsheets/gRPC_Security_Cheat_Sheet.html"
          },
          {
            "label": "StackHawk best practices",
            "url": "https://www.stackhawk.com/blog/best-practices-for-grpc-security/"
          }
        ],
        "en": {
          "name": "Mitigations and best practices",
          "desc": "Defense in depth for gRPC."
        },
        "children": [
          {
            "name": "TLS em todo canal (nunca plaintext em prod)",
            "type": "mitig",
            "desc": "Configurar TLS em servidor e cliente com CA; evitar InsecureChannelCredentials/usePlaintext.",
            "en": {
              "name": "TLS on every channel (never plaintext in prod)",
              "desc": "Configure TLS on server and client with a CA; avoid InsecureChannelCredentials/usePlaintext."
            }
          },
          {
            "name": "mTLS entre serviços",
            "type": "mitig",
            "desc": "Autenticação mútua; rotação regular de certificados.",
            "en": {
              "name": "mTLS between services",
              "desc": "Mutual authentication; regular certificate rotation."
            }
          },
          {
            "name": "JWT/OAuth2 assinado (ex.: RS256) por chamada",
            "type": "mitig",
            "desc": "Validar iss, aud, exp, escopo; chaves rotacionadas; chaves/segredos em secret manager.",
            "en": {
              "name": "Signed JWT/OAuth2 (e.g. RS256) per call",
              "desc": "Validate iss, aud, exp, scope; rotated keys; keys/secrets in a secret manager."
            }
          },
          {
            "name": "RBAC / ABAC por método",
            "type": "mitig",
            "desc": "Menor privilégio; autorização no edge E em cada serviço de backend.",
            "en": {
              "name": "RBAC / ABAC per method",
              "desc": "Least privilege; authorization at the edge AND in each backend service."
            }
          },
          {
            "name": "Validação e sanitização server-side",
            "type": "mitig",
            "desc": "Validar schema Protobuf + regras de negócio + limites; sanitizar CR/LF e caracteres especiais; usar queries parametrizadas.",
            "en": {
              "name": "Server-side validation and sanitization",
              "desc": "Validate Protobuf schema + business rules + limits; sanitize CR/LF and special characters; use parameterized queries."
            }
          },
          {
            "name": "Rate limiting, quotas, deadlines, limite de mensagem",
            "type": "mitig",
            "desc": "Reduzem DoS; circuit breakers; limites de streams/conexões; API gateway/service mesh.",
            "en": {
              "name": "Rate limiting, quotas, deadlines, message size limit",
              "desc": "Reduce DoS; circuit breakers; stream/connection limits; API gateway/service mesh."
            }
          },
          {
            "name": "Desabilitar Reflection em produção",
            "type": "mitig",
            "desc": "Restringir acesso aos contratos .proto.",
            "en": {
              "name": "Disable Reflection in production",
              "desc": "Restrict access to the .proto contracts."
            }
          },
          {
            "name": "Logs, tracing e monitoramento",
            "type": "mitig",
            "desc": "Logs centralizados e protegidos contra adulteração; trace IDs propagados; SIEM; alertas de anomalia.",
            "en": {
              "name": "Logs, tracing and monitoring",
              "desc": "Centralized logs protected against tampering; propagated trace IDs; SIEM; anomaly alerts."
            }
          },
          {
            "name": "Mascarar dados sensíveis",
            "type": "mitig",
            "desc": "Minimização de dados; técnicas de anonimização via interceptors (Pallas 2024).",
            "en": {
              "name": "Mask sensitive data",
              "desc": "Data minimization; anonymization techniques via interceptors (Pallas 2024)."
            }
          },
          {
            "name": "Zero Trust",
            "type": "mitig",
            "desc": "Nenhum serviço é confiável por padrão, mesmo na rede interna.",
            "en": {
              "desc": "No service is trusted by default, even on the internal network."
            }
          },
          {
            "name": "Linguagem e desenvolvimento seguro",
            "type": "mitig",
            "desc": "Preferir linguagens com gestão de memória; evitar credenciais hard-coded; manter dependências atualizadas (SCA).",
            "en": {
              "name": "Language choice and secure development",
              "desc": "Prefer memory-managed languages; avoid hard-coded credentials; keep dependencies up to date (SCA)."
            }
          },
          {
            "name": "Escolher o padrão de comunicação correto",
            "type": "mitig",
            "desc": "Definir explicitamente unary vs streaming por serviço.",
            "en": {
              "name": "Choose the right communication pattern",
              "desc": "Explicitly define unary vs streaming per service."
            }
          },
          {
            "name": "gRPC-Web: CORS restritivo + CSRF + proteção de token",
            "type": "mitig",
            "desc": "Listar origens explicitamente, sem coringa; cookies seguros; evitar localStorage para tokens.",
            "en": {
              "name": "gRPC-Web: restrictive CORS + CSRF + token protection",
              "desc": "List origins explicitly, no wildcard; secure cookies; avoid localStorage for tokens."
            }
          },
          {
            "name": "Atualizar proxies e mesh",
            "type": "mitig",
            "desc": "Aplicar patches do Envoy/NGINX/Istio e revisar configurações de política.",
            "en": {
              "name": "Keep proxies and mesh up to date",
              "desc": "Apply Envoy/NGINX/Istio patches and review policy configurations."
            }
          }
        ]
      },
      {
        "name": "Modelagem de ameaças",
        "desc": "Tabela 4 da qualificação / Survey: STRIDE aplicado a gRPC (arquitetura gRPC-Web: navegador → proxy Envoy → microsserviços Go/Python → banco em nuvem; ~100 ameaças no Microsoft TMT). Cada nó mostra exemplo, mitigação e pilar.",
        "en": {
          "name": "Threat modeling",
          "desc": "Table 4 of the qualification / Survey: STRIDE applied to gRPC (gRPC-Web architecture: browser → Envoy proxy → Go/Python microservices → cloud database; ~100 threats in the Microsoft TMT). Each node shows an example, mitigation and pillar."
        },
        "children": [
          {
            "name": "Spoofing",
            "type": "concept",
            "desc": "Exemplo: atacante se passa por cliente ou serviço legítimo.\nMitigação: mTLS, OAuth2/JWT (RS256), validar claims, rotação de chaves, Zero Trust.\nPilar: Confidencialidade.",
            "en": {
              "desc": "Example: an attacker impersonates a legitimate client or service.\nMitigation: mTLS, OAuth2/JWT (RS256), validate claims, key rotation, Zero Trust.\nPillar: Confidentiality."
            }
          },
          {
            "name": "Tampering",
            "type": "concept",
            "desc": "Exemplo: interceptação e modificação de mensagens RPC ou metadados.\nMitigação: TLS, integridade das mensagens, validação estrita de schema, assinatura quando cabível.\nPilar: Integridade.",
            "en": {
              "desc": "Example: interception and modification of RPC messages or metadata.\nMitigation: TLS, message integrity, strict schema validation, signing where appropriate.\nPillar: Integrity."
            }
          },
          {
            "name": "Repudiation",
            "type": "concept",
            "desc": "Exemplo: cliente/serviço nega ter invocado um método RPC.\nMitigação: logs centralizados e à prova de adulteração, trace IDs, auditoria, SIEM.\nPilar: Não repúdio.",
            "en": {
              "desc": "Example: a client/service denies having invoked an RPC method.\nMitigation: centralized, tamper-proof logs, trace IDs, auditing, SIEM.\nPillar: Non-repudiation."
            }
          },
          {
            "name": "Information Disclosure",
            "type": "concept",
            "desc": "Exemplo: dados expostos por falta de criptografia ou tratamento inadequado de metadados/Reflection.\nMitigação: TLS, controle de acesso, desabilitar Reflection, mascaramento, secret manager.\nPilar: Confidencialidade.",
            "en": {
              "desc": "Example: data exposed through missing encryption or improper handling of metadata/Reflection.\nMitigation: TLS, access control, disable Reflection, masking, secret manager.\nPillar: Confidentiality."
            }
          },
          {
            "name": "Denial of Service",
            "type": "concept",
            "desc": "Exemplo: chamadas RPC excessivas ou abuso de keepalive/streams longos.\nMitigação: rate limiting, deadlines, quotas, timeouts, circuit breakers.\nPilar: Disponibilidade.",
            "en": {
              "desc": "Example: excessive RPC calls or abuse of keepalive/long-lived streams.\nMitigation: rate limiting, deadlines, quotas, timeouts, circuit breakers.\nPillar: Availability."
            }
          },
          {
            "name": "Elevation of Privilege",
            "type": "concept",
            "desc": "Exemplo: manipulação de metadados ou tokens para obter privilégios.\nMitigação: autenticação forte, RBAC/ABAC, validar autorização em cada fronteira de serviço.\nPilar: Integridade.",
            "en": {
              "desc": "Example: manipulation of metadata or tokens to gain privileges.\nMitigation: strong authentication, RBAC/ABAC, validate authorization at every service boundary.\nPillar: Integrity."
            }
          },
          {
            "name": "Componentes do DFD",
            "en": {
              "name": "DFD components"
            },
            "children": [
              {
                "name": "Cliente (Web/Mobile/Serviços)",
                "type": "concept",
                "desc": "Entidade não confiável. Ameaças: roubo de JWT via XSS, armazenamento inseguro (localStorage), replay.",
                "en": {
                  "name": "Client (Web/Mobile/Services)",
                  "desc": "Untrusted entity. Threats: JWT theft via XSS, insecure storage (localStorage), replay."
                }
              },
              {
                "name": "Proxy gRPC-Web (Envoy/NGINX)",
                "type": "concept",
                "desc": "Ameaça: authn bypass (JWT inválido/expirado, sem validar escopo/audience/exp).",
                "en": {
                  "desc": "Threat: authn bypass (invalid/expired JWT, no scope/audience/exp validation)."
                }
              },
              {
                "name": "Comunicação entre microsserviços",
                "type": "concept",
                "desc": "MITM e serviços impostores sem mTLS.",
                "en": {
                  "name": "Microservice-to-microservice communication",
                  "desc": "MITM and impostor services without mTLS."
                }
              },
              {
                "name": "Protocol Buffers / .proto",
                "type": "concept",
                "desc": "Campos sensíveis; repeated → exaustão de memória.",
                "en": {
                  "desc": "Sensitive fields; repeated → memory exhaustion."
                }
              },
              {
                "name": "Infraestrutura (K8s / nuvem)",
                "type": "concept",
                "desc": "Sem NetworkPolicies, namespaces mal isolados, RBAC permissivo → movimentação lateral.",
                "en": {
                  "name": "Infrastructure (K8s / cloud)",
                  "desc": "No NetworkPolicies, poorly isolated namespaces, permissive RBAC → lateral movement."
                }
              },
              {
                "name": "Banco de dados",
                "type": "concept",
                "desc": "Injeção, DoS, vazamento.",
                "en": {
                  "name": "Database",
                  "desc": "Injection, DoS, leakage."
                }
              },
              {
                "name": "Ameaças específicas do gRPC-Web",
                "type": "concept",
                "desc": "Expõe gRPC em endpoints HTTP públicos; CORS inadequado.",
                "en": {
                  "name": "gRPC-Web-specific threats",
                  "desc": "Exposes gRPC on public HTTP endpoints; inadequate CORS."
                }
              }
            ]
          },
          {
            "name": "PASTA",
            "type": "concept",
            "desc": "Organiza a análise por objetivos de negócio, arquitetura, ativos, cenários de ataque e riscos.",
            "en": {
              "desc": "Organizes the analysis around business objectives, architecture, assets, attack scenarios and risks."
            }
          },
          {
            "name": "Attack Tree",
            "type": "concept",
            "desc": "Representação gráfica dos caminhos que um atacante pode seguir para atingir um objetivo.",
            "en": {
              "desc": "Graphical representation of the paths an attacker can follow to reach a goal."
            }
          },
          {
            "name": "Limites de confiança (Trust Boundaries)",
            "type": "concept",
            "desc": "cliente → proxy/gateway; proxy → microsserviços; microsserviço ↔ microsserviço; microsserviço → banco de dados. Cada fluxo: protocolo, dados, identidade, proteção e componente que valida.",
            "en": {
              "name": "Trust boundaries",
              "desc": "client → proxy/gateway; proxy → microservices; microservice ↔ microservice; microservice → database. For each flow: protocol, data, identity, protection and the component that validates."
            }
          }
        ]
      },
      {
        "name": "Metodologias e padrões de referência",
        "desc": "Frameworks e guias citados no referencial teórico.",
        "en": {
          "name": "Reference methodologies and standards",
          "desc": "Frameworks and guides cited in the theoretical background."
        },
        "children": [
          {
            "name": "OWASP (Top 10, ASVS, WSTG)",
            "type": "doc",
            "links": [
              {
                "label": "OWASP",
                "url": "https://owasp.org/"
              }
            ]
          },
          {
            "name": "NIST SP 800-115",
            "type": "doc",
            "links": [
              {
                "label": "NIST",
                "url": "https://csrc.nist.gov/pubs/sp/800/115/final"
              }
            ]
          },
          {
            "name": "OSSTMM 3",
            "type": "doc",
            "links": [
              {
                "label": "PDF",
                "url": "https://www.isecom.org/OSSTMM.3.pdf"
              }
            ]
          },
          {
            "name": "ISSAF",
            "type": "doc",
            "links": [
              {
                "label": "OISSG",
                "url": "https://www.oissg.org/issaf"
              }
            ]
          },
          {
            "name": "MITRE ATT&CK",
            "type": "doc",
            "links": [
              {
                "label": "ATT&CK",
                "url": "https://attack.mitre.org/"
              }
            ]
          },
          {
            "name": "ISO/IEC 27002:2022",
            "type": "doc",
            "links": [
              {
                "label": "ISO",
                "url": "https://www.iso.org/standard/75652.html"
              }
            ]
          },
          {
            "name": "OWASP WSTG como referência",
            "type": "doc",
            "desc": "Categorias do WSTG adaptadas ao gRPC/gRPC-Web.",
            "links": [
              {
                "label": "WSTG",
                "url": "https://owasp.org/www-project-web-security-testing-guide/"
              }
            ],
            "en": {
              "name": "OWASP WSTG as a reference",
              "desc": "WSTG categories adapted to gRPC/gRPC-Web."
            }
          },
          {
            "name": "CVSS 3.1 (ou 4.0)",
            "type": "tech",
            "desc": "Informar versão explicitamente.",
            "links": [
              {
                "label": "Calculadora CVSS 3.1",
                "url": "https://www.first.org/cvss/calculator/3.1",
                "label_en": "CVSS 3.1 calculator"
              }
            ],
            "en": {
              "name": "CVSS 3.1 (or 4.0)",
              "desc": "State the version explicitly."
            }
          },
          {
            "name": "Mapeamento OWASP API Top 10",
            "type": "tech",
            "desc": "Sem presumir equivalência automática entre categorias web e problemas específicos de gRPC.",
            "links": [
              {
                "label": "OWASP API Security",
                "url": "https://owasp.org/API-Security/"
              }
            ],
            "en": {
              "name": "OWASP API Top 10 mapping",
              "desc": "Without assuming automatic equivalence between web categories and gRPC-specific issues."
            }
          }
        ]
      },
      {
        "name": "Literatura e referências",
        "desc": "Notas de leitura (arquivo «gRPC.pdf»), literatura cinzenta e branca da qualificação / survey.",
        "en": {
          "name": "Literature and references",
          "desc": "Reading notes (the “gRPC.pdf” file), grey and white literature from the qualification / survey."
        },
        "children": [
          {
            "name": "Cinzenta — guias, blogs, write-ups",
            "en": {
              "name": "Grey literature — guides, blogs, write-ups"
            },
            "children": [
              {
                "name": "ByteSizeGo — Enhancing gRPC Security",
                "type": "doc",
                "desc": "Config padrão não é segura. TLS + CA, JWT/mTLS, RBAC/ABAC, logs e monitoramento; desafios: rotação de certs, overhead.",
                "links": [
                  {
                    "label": "Link",
                    "url": "https://www.bytesizego.com/blog/grpc-security"
                  }
                ],
                "en": {
                  "desc": "The default configuration is not secure. TLS + CA, JWT/mTLS, RBAC/ABAC, logging and monitoring; challenges: cert rotation, overhead."
                }
              },
              {
                "name": "Mayhem — Testing gRPC Endpoints",
                "type": "doc",
                "desc": "Testes de integração com BloomRPC/Postman; pentest, fuzzing, análise estática/dinâmica; OWASP API.",
                "links": [
                  {
                    "label": "Link",
                    "url": "https://www.mayhem.security/blog/testing-grpc-endpoints-how-to-test-api-endpoints-for-vulnerabilities"
                  }
                ],
                "en": {
                  "desc": "Integration tests with BloomRPC/Postman; pentest, fuzzing, static/dynamic analysis; OWASP API."
                }
              },
              {
                "name": "Trend Micro — How Unsecure gRPC Implementations Can Compromise APIs",
                "type": "doc",
                "desc": "Riscos por linguagem (C-core), InsecureChannelCredentials, credenciais expostas, DoS em C/C++.",
                "links": [
                  {
                    "label": "Link",
                    "url": "https://www.trendmicro.com/en_us/research/20/h/how-unsecure-grpc-implementations-can-compromise-apis.html"
                  }
                ],
                "en": {
                  "desc": "Risks by language (C-core), InsecureChannelCredentials, exposed credentials, DoS in C/C++."
                }
              },
              {
                "name": "F5 Labs — Will gRPC be the next protocol to slip by your defenses?",
                "type": "doc",
                "desc": "Hello Nerd: injeção, exposição de cartões, indisponibilidade; dificuldade com zero trust.",
                "links": [
                  {
                    "label": "Link",
                    "url": "https://www.f5.com/labs/articles/will-grpc-be-the-next-protocol-to-slip-by-your-defenses"
                  }
                ],
                "en": {
                  "desc": "Hello Nerd: injection, card exposure, unavailability; difficulty with zero trust."
                }
              },
              {
                "name": "Wallarm — Protecting gRPC applications and APIs",
                "type": "doc",
                "desc": "WAF para gRPC com parsing inteligente.",
                "links": [
                  {
                    "label": "Link",
                    "url": "https://lab.wallarm.com/protecting-grpc-applications-and-apis/"
                  }
                ],
                "en": {
                  "desc": "WAF for gRPC with intelligent parsing."
                }
              },
              {
                "name": "HTB PC — write-up automatizado",
                "type": "doc",
                "desc": "SQLi em serviço gRPC + RCE em pyLoad.",
                "links": [
                  {
                    "label": "HTB",
                    "url": "https://www.hackthebox.com/machines/pc"
                  }
                ],
                "en": {
                  "name": "HTB PC — automated write-up",
                  "desc": "SQLi in a gRPC service + RCE in pyLoad."
                }
              },
              {
                "name": "Vassallo — Pentesting gRPC/Protobuf: decoding first steps",
                "type": "doc",
                "desc": "protoc --decode_raw, xxd e Wireshark; dificuldade em black-box sem .proto.",
                "links": [
                  {
                    "label": "Link",
                    "url": "https://blog.davidvassallo.me/2018/10/17/pentesting-grpc-protobuf-decoding-first-steps/"
                  }
                ],
                "en": {
                  "desc": "protoc --decode_raw, xxd and Wireshark; difficulty in black-box without .proto."
                }
              },
              {
                "name": "Vassallo — Pentesting gRPC-Web: recon & reverse-engineering",
                "type": "doc",
                "links": [
                  {
                    "label": "Link",
                    "url": "https://blog.davidvassallo.me/2018/10/27/pentesting-grpc-web-recon-and-reverse-engineering/"
                  }
                ]
              },
              {
                "name": "IBM PTC — gRPC Security Series Part 1",
                "type": "doc",
                "desc": "Conceitos: 4 tipos de comunicação, Protobuf, vantagens vs REST.",
                "links": [
                  {
                    "label": "Link",
                    "url": "https://medium.com/@ibm_ptc_security/grpc-security-series-part-1-c0059362c4b5"
                  }
                ],
                "en": {
                  "desc": "Concepts: 4 communication types, Protobuf, advantages vs REST."
                }
              },
              {
                "name": "IBM PTC — Part 2 (ferramentas)",
                "type": "doc",
                "desc": "grpcurl, gRPC UI, Evans, BloomRPC, Insomnia.",
                "links": [
                  {
                    "label": "Link",
                    "url": "https://medium.com/@ibm_ptc_security/grpc-security-series-part-2-b1fd38f8cd88"
                  }
                ],
                "en": {
                  "name": "IBM PTC — Part 2 (tools)",
                  "desc": "grpcurl, gRPC UI, Evans, BloomRPC, Insomnia."
                }
              },
              {
                "name": "IBM PTC — Part 3 (vulnerabilidades)",
                "type": "doc",
                "desc": "usePlaintext, Reflection, dependências vulneráveis, Protobuf inseguro, SQLi.",
                "links": [
                  {
                    "label": "Link",
                    "url": "https://medium.com/@ibm_ptc_security/grpc-security-series-part-3-c92f3b687dd9"
                  }
                ],
                "en": {
                  "name": "IBM PTC — Part 3 (vulnerabilities)",
                  "desc": "usePlaintext, Reflection, vulnerable dependencies, insecure Protobuf, SQLi."
                }
              },
              {
                "name": "IBM PTC — Part 4 (boas práticas)",
                "type": "doc",
                "desc": "Padrão de comunicação, canal seguro, sanitização, auth por chamada (OAuth2/JWT/OIDC).",
                "links": [
                  {
                    "label": "Link",
                    "url": "https://medium.com/@ibm_ptc_security/grpc-security-series-part-4-f1c260bbb00a"
                  }
                ],
                "en": {
                  "name": "IBM PTC — Part 4 (best practices)",
                  "desc": "Communication pattern, secure channel, sanitization, per-call auth (OAuth2/JWT/OIDC)."
                }
              },
              {
                "name": "Securify — Security assessing gRPC & gRPC-Web",
                "type": "doc",
                "desc": "Postman/Burp, Reflection, Frida/Brida, BBPB; estender BBPB para gRPC-Web.",
                "links": [
                  {
                    "label": "Link",
                    "url": "https://www.securify.nl/blog/security-assessing-grpc-grpc-web-services/"
                  }
                ],
                "en": {
                  "desc": "Postman/Burp, Reflection, Frida/Brida, BBPB; extend BBPB to gRPC-Web."
                }
              },
              {
                "name": "Tanner Security — Understanding gRPC Penetration Testing",
                "type": "doc",
                "desc": "Abordagem estruturada: entender a app, ambiente de teste, superfície, protobuf, fuzzing, authn/authz, transporte, lógica de negócio.",
                "links": [
                  {
                    "label": "Link",
                    "url": "https://tannersecurity.com/grpc-penetration-testing/"
                  }
                ],
                "en": {
                  "desc": "Structured approach: understand the app, test environment, surface, protobuf, fuzzing, authn/authz, transport, business logic."
                }
              },
              {
                "name": "gRPC Pentest Suite (Nasiri)",
                "type": "doc",
                "desc": "grpc-scan, grpc-coder, extensão Burp.",
                "links": [
                  {
                    "label": "Repo",
                    "url": "https://github.com/nxenon/grpc-pentest-suite"
                  }
                ],
                "en": {
                  "desc": "grpc-scan, grpc-coder, Burp extension."
                }
              },
              {
                "name": "Nasiri — Hacking into gRPC-Web",
                "type": "doc",
                "links": [
                  {
                    "label": "Link",
                    "url": "https://infosecwriteups.com/hacking-into-grpc-web-a54053757a45"
                  }
                ]
              },
              {
                "name": "NGINX App Protect DoS (F5)",
                "type": "doc",
                "desc": "HTTP/2 flood (h2load), Slow POST, settings flood; proteção L7.",
                "links": [
                  {
                    "label": "Link",
                    "url": "https://www.f5.com/company/blog/nginx/secure-grpc-apps-against-severe-dos-attacks-nginx-app-protect-dos"
                  }
                ],
                "en": {
                  "desc": "HTTP/2 flood (h2load), Slow POST, settings flood; L7 protection."
                }
              },
              {
                "name": "rk-boot — CORS no grpc-gateway",
                "type": "doc",
                "links": [
                  {
                    "label": "Link",
                    "url": "https://medium.com/@mofcloud/grpc-enable-cors-on-grpc-gateway-85ebad14faae"
                  }
                ],
                "en": {
                  "name": "rk-boot — CORS in grpc-gateway"
                }
              },
              {
                "name": "rk-boot — CSRF interceptor",
                "type": "doc",
                "links": [
                  {
                    "label": "Link",
                    "url": "https://medium.com/@mofcloud/grpc-csrf-interceptor-on-grpc-gateway-31559f477918"
                  }
                ]
              },
              {
                "name": "OWASP gRPC Security Cheat Sheet",
                "type": "doc",
                "desc": "mTLS, authn entre serviços, menor privilégio por método, validação server-side de Protobuf, limites de mensagem.",
                "links": [
                  {
                    "label": "Link",
                    "url": "https://cheatsheetseries.owasp.org/cheatsheets/gRPC_Security_Cheat_Sheet.html"
                  }
                ],
                "en": {
                  "desc": "mTLS, authn between services, least privilege per method, server-side Protobuf validation, message limits."
                }
              },
              {
                "name": "StackHawk — Developer's Guide to gRPC Security Best Practices",
                "type": "doc",
                "links": [
                  {
                    "label": "Link",
                    "url": "https://www.stackhawk.com/blog/best-practices-for-grpc-security/"
                  }
                ]
              },
              {
                "name": "BloomRPC — alternativa open source (R. Groffe)",
                "type": "doc",
                "links": [
                  {
                    "label": "Link",
                    "url": "https://renatogroffe.medium.com/bloomrpc-uma-alternativa-open-source-para-testar-servi%C3%A7os-grpc-c13053ef883a"
                  }
                ],
                "en": {
                  "name": "BloomRPC — open-source alternative (R. Groffe)"
                }
              }
            ]
          },
          {
            "name": "Branca — artigos acadêmicos",
            "en": {
              "name": "White literature — academic papers"
            },
            "children": [
              {
                "name": "Thiyagarajan et al. (2025) — Proxy para mTLS, JWT e RBAC",
                "type": "doc",
                "links": [
                  {
                    "label": "DOI",
                    "url": "https://doi.org/10.5120/ijca2025925359"
                  }
                ],
                "en": {
                  "name": "Thiyagarajan et al. (2025) — Proxy for mTLS, JWT and RBAC"
                }
              },
              {
                "name": "Basri & Hasan (2024) — gRPC vs REST: vulnerabilidades",
                "type": "doc",
                "desc": "Só 3 ferramentas (grpcurl, Postman, MiTM proxy); sem considerar ameaças em navegadores.",
                "en": {
                  "name": "Basri & Hasan (2024) — gRPC vs REST: vulnerabilities",
                  "desc": "Only 3 tools (grpcurl, Postman, MiTM proxy); does not consider browser threats."
                }
              },
              {
                "name": "Basri, Lim, Silaen (2025) — Contract Testing",
                "type": "doc",
                "desc": "Framework de testes automatizados; reduz tempo em 60–80% (cálculo não claro).",
                "en": {
                  "desc": "Automated testing framework; reduces time by 60–80% (calculation unclear)."
                }
              },
              {
                "name": "Khan & Ahamad (2024) — HTTP/3 + AES-256 + HMAC",
                "type": "doc"
              },
              {
                "name": "Pallas (2024) — Privacy hook-ins para gRPC",
                "type": "doc",
                "desc": "Anonimização via interceptors (generalização, supressão, ruído) para GDPR.",
                "en": {
                  "name": "Pallas (2024) — Privacy hook-ins for gRPC",
                  "desc": "Anonymization via interceptors (generalization, suppression, noise) for GDPR."
                }
              },
              {
                "name": "Mahajan et al. (2023) — Data flow assertions em gRPC/Protobuf",
                "type": "doc",
                "desc": "Information Flow Control.",
                "en": {
                  "name": "Mahajan et al. (2023) — Data flow assertions in gRPC/Protobuf",
                  "desc": "Information Flow Control."
                }
              },
              {
                "name": "Lappalainen (2021) — Coverage-guided fuzzing of gRPC",
                "type": "doc"
              },
              {
                "name": "do Monte (2022) — Extensão de segurança p/ gRPC (LDAP/RADIUS)",
                "type": "doc",
                "links": [
                  {
                    "label": "PDF",
                    "url": "https://www.cin.ufpe.br/~tg/2022-1/tg_EC/TG_cclm.pdf"
                  }
                ],
                "en": {
                  "name": "do Monte (2022) — Security extension for gRPC (LDAP/RADIUS)"
                }
              },
              {
                "name": "Rathnayake et al. (2023) — NBI seguro em SDN com gRPC",
                "type": "doc",
                "desc": "TLS + ABAC.",
                "en": {
                  "name": "Rathnayake et al. (2023) — Secure NBI in SDN with gRPC",
                  "desc": "TLS + ABAC."
                }
              },
              {
                "name": "Haindl et al. (2024) — Ameaças inter-serviço em microsserviços",
                "type": "doc",
                "desc": "Revisão sistemática (IEEE Access).",
                "en": {
                  "name": "Haindl et al. (2024) — Inter-service threats in microservices",
                  "desc": "Systematic review (IEEE Access)."
                }
              },
              {
                "name": "González (2020) — Pentest em Kubernetes · Vrancken et al. (2020) — Pentest em Docker",
                "type": "doc",
                "desc": "Metodologias análogas para outros ecossistemas.",
                "en": {
                  "name": "González (2020) — Pentesting Kubernetes · Vrancken et al. (2020) — Pentesting Docker",
                  "desc": "Analogous methodologies for other ecosystems."
                }
              },
              {
                "name": "Verma (2023) — Insecure Deserialization Detection in Python",
                "type": "doc",
                "links": [
                  {
                    "label": "SJSU",
                    "url": "https://scholarworks.sjsu.edu/etd_projects/1270/"
                  }
                ]
              }
            ]
          },
          {
            "name": "Minha pesquisa",
            "en": {
              "name": "My research"
            },
            "children": [
              {
                "name": "Qualificação PPGCC-CM — Metodologia de pentest para aplicações gRPC",
                "type": "doc",
                "desc": "UTFPR Campo Mourão, orientador Prof. Dr. Rodrigo Campiolo. Aprovação 16/jul/2026. Método: revisão (branca+cinzenta), modelo de ameaças STRIDE, metodologia de pentest, avaliação experimental com 3 aplicações open source (Go, Python, Java) em white-box + CVSS.",
                "en": {
                  "name": "PPGCC-CM qualification — Pentest methodology for gRPC applications",
                  "desc": "UTFPR Campo Mourão, advisor Prof. Dr. Rodrigo Campiolo. Approval 16 Jul 2026. Method: review (white + grey), STRIDE threat model, pentest methodology, experimental evaluation with 3 open-source applications (Go, Python, Java) in white-box + CVSS."
                }
              },
              {
                "name": "Survey — Security Threats and Mitigation Strategies in gRPC-Based Applications: A review",
                "type": "doc",
                "desc": "Miguel & Campiolo (2026). Ameaças, CVEs, ferramentas, modelo STRIDE.",
                "en": {
                  "desc": "Miguel & Campiolo (2026). Threats, CVEs, tools, STRIDE model."
                }
              },
              {
                "name": "String de busca (literatura branca)",
                "type": "concept",
                "desc": "(\"grpc\" OR \"grpc-web\") AND (\"security\" OR \"vulnerability\" OR \"vulnerabilities\" OR \"threat modeling\" OR \"risk assessment\" OR \"privacy\" OR \"exploit\" OR \"attacks\" OR \"risk management\" OR \"CVE\")\n\n(\"microservice\" OR \"micro-service\" OR \"micro service\") AND (…mesmos termos…)",
                "en": {
                  "name": "Search string (white literature)",
                  "desc": "(\"grpc\" OR \"grpc-web\") AND (\"security\" OR \"vulnerability\" OR \"vulnerabilities\" OR \"threat modeling\" OR \"risk assessment\" OR \"privacy\" OR \"exploit\" OR \"attacks\" OR \"risk management\" OR \"CVE\")\n\n(\"microservice\" OR \"micro-service\" OR \"micro service\") AND (…same terms…)"
                }
              }
            ]
          }
        ]
      }
    ]
  }
};
