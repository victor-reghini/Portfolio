import type { Article } from '../types';

export const articles: Article[] = [
  {
    id: 'hexagonal-virtual-threads-java21',
    slug: 'hexagonal-virtual-threads-java-21',
    title: {
      pt: 'Arquitetura Hexagonal e Virtual Threads no Java 21: Lições de uma Plataforma Multi-Tenant',
      en: 'Hexagonal Architecture and Virtual Threads in Java 21: Lessons from a Multi-Tenant Platform',
      es: 'Arquitectura Hexagonal y Virtual Threads en Java 21: Lecciones de una Plataforma Multi-Tenant',
      it: 'Architettura Esagonale e Virtual Threads in Java 21: Lezioni da una Piattaforma Multi-Tenant',
      fr: 'Architecture Hexagonale et Virtual Threads sous Java 21 : Retours d’une Plateforme Multi-Tenant',
    },
    summary: {
      pt: 'Como a união de Ports & Adapters com o Project Loom (Virtual Threads) permitiu construir um backend de alta taxa de transferência, isolamento de dados com PostgreSQL RLS e separação estrita de regras de negócio.',
      en: 'How combining Ports & Adapters with Project Loom (Virtual Threads) enabled high-throughput concurrency, strict database isolation with PostgreSQL RLS, and pristine domain modeling.',
      es: 'Cómo la combinación de Ports & Adapters con Project Loom (Virtual Threads) permitió construir un backend de alto rendimiento con aislamiento PostgreSQL RLS y reglas de negocio desacopladas.',
      it: 'Come l\'unione di Ports & Adapters con Project Loom (Virtual Threads) ha reso possibile un throughput elevato, isolamento dei dati con PostgreSQL RLS e dominio disaccoppiato.',
      fr: 'Comment l’alliance des Ports & Adaptateurs avec Project Loom (Virtual Threads) a permis d’atteindre un débit I/O élevé avec isolation PostgreSQL RLS et domaine pur.',
    },
    publishedAt: '2026-11-14',
    readTimeMinutes: 7,
    tags: ['Java 21', 'Clean Architecture', 'Virtual Threads', 'Spring Boot', 'PostgreSQL RLS'],
    content: {
      pt: {
        introduction: 'No desenvolvimento de sistemas corporativos de e-commerce e gestão financeira, concorrência e manutenibilidade são requisitos não-negociáveis. Ao desenhar uma plataforma moderna com Java 21 LTS e Spring Boot 3.3, combinamos dois pilares fundamentais: a Arquitetura Hexagonal (Ports & Adapters) para blindar o domínio contra acoplamentos de framework, e o Project Loom (Virtual Threads) para maximizar a capacidade de I/O bloqueante sem o custo excessivo de threads do sistema operacional.',
        sections: [
          {
            heading: '1. O Núcleo Puro: Isolando Regras de Negócio de Frameworks',
            body: 'Na arquitetura hexagonal, o pacote de domínio não possui qualquer anotação do Spring ou do Hibernate. Entidades e Value Objects operam puramente com tipos Java fundamentais e Records. Os casos de uso implementam portas de entrada (Input Ports), enquanto integrações de banco de dados, provedores fiscais (SEFAZ) e gateways de pagamento (Pagar.me) são declarados como portas de saída (Output Ports).',
            codeBlock: {
              language: 'java',
              code: `// Porta de Saída (Output Port) pura, desacoplada de persistência
public interface TenantSecurityOutputPort {
    void setTenantSession(UUID tenantId);
    void clearTenantSession();
}

// Caso de Uso operando exclusivamente sobre contratos do domínio
@Service
public class CriarPedidoUseCase implements CriarPedidoInputPort {
    private final PedidoRepositoryPort pedidoPort;
    private final SefazFiscalPort sefazPort;

    public Pedido executar(CriarPedidoCommand cmd) {
        // Validações de domínio puras antes de persistir
        var pedido = Pedido.criar(cmd.tenantId(), cmd.itens(), cmd.cliente());
        pedido.calcularTotais();
        return pedidoPort.salvar(pedido);
    }
}`
            }
          },
          {
            heading: '2. Project Loom em Produção: Virtual Threads Sem Complexidade Reativa',
            body: 'Historicamente, para atingir centenas de milhares de requisições simultâneas em Java, equipes recorriam a frameworks reativos (como WebFlux ou RxJava), que introduzem uma curva de aprendizado íngreme, stack traces ilegíveis e grande complexidade de depuração. No Java 21, as Virtual Threads permitem manter o modelo mental sequencial clássico (thread-per-request) enquanto o runtime do Loom mapeia milhões de threads virtuais sobre poucas carrier threads do sistema operacional.',
            codeBlock: {
              language: 'yaml',
              code: `# application.yml
spring:
  threads:
    virtual:
      enabled: true # Ativa Virtual Threads nativamente no Tomcat embutido`
            }
          },
          {
            heading: '3. Isolamento no Kernel do Banco: PostgreSQL Row-Level Security (RLS)',
            body: 'Muitos sistemas multi-tenant sofrem com queries manuais contendo "WHERE tenant_id = ?". Esse padrão é propenso a falhas humanas catastróficas onde um desenvolvedor pode esquecer o filtro e expor dados confidenciais entre empresas. Ao adotar o PostgreSQL RLS nativo com FORCE ROW LEVEL SECURITY, a própria engine do banco impede qualquer leitura ou escrita fora da sessão do tenant atual, definida dinamicamente a cada transação.',
          }
        ],
        conclusion: 'A combinação de Java 21, Loom e Arquitetura Hexagonal proporciona uma base sólida: código limpo, fácil de testar com JUnit 5 e Mockito, e desempenho com consumo controlado de memória.',
        keyTakeaways: [
          'Virtual Threads no Java 21 eliminam a necessidade de programação reativa para tarefas com gargalo de I/O',
          'Ports & Adapters protegem a regra de negócio contra mudanças de fornecedores fiscais ou gateways de pagamento',
          'PostgreSQL RLS garante conformidade e isolamento multi-tenant a nível de banco de dados',
          'Testabilidade simplificada: 100% das regras de negócio podem ser testadas sem subir containers pesados',
        ]
      },
      en: {
        introduction: 'In high-scale enterprise e-commerce and retail software, concurrency and long-term maintainability are foundational. When designing a modern platform with Java 21 LTS and Spring Boot 3.3, we brought together two critical paradigms: Hexagonal Architecture (Ports & Adapters) to protect core business logic, and Project Loom (Virtual Threads) to unlock high I/O concurrency without OS-level thread overhead.',
        sections: [
          {
            heading: '1. Pure Core: Shielding Domain Rules from Framework Leaks',
            body: 'In hexagonal architecture, the domain package remains devoid of Spring or JPA annotations. Entities and Value Objects operate strictly on standard Java types and Records. Use cases implement Input Ports, while database adapters, payment gateways, and tax engines are exposed as Output Ports.',
            codeBlock: {
              language: 'java',
              code: `// Decoupled Output Port interface
public interface TenantSecurityOutputPort {
    void setTenantSession(UUID tenantId);
    void clearTenantSession();
}

// Pure business use case
@Service
public class CreateOrderUseCase implements CreateOrderInputPort {
    private final OrderRepositoryPort orderPort;
    private final SefazFiscalPort fiscalPort;

    public Order execute(CreateOrderCommand cmd) {
        var order = Order.create(cmd.tenantId(), cmd.items(), cmd.customer());
        order.calculateTotals();
        return orderPort.save(order);
    }
}`
            }
          },
          {
            heading: '2. Project Loom in Production: Virtual Threads Without Reactive Complexity',
            body: 'Historically, achieving high concurrency in Java required reactive programming (WebFlux/RxJava), which carried steep cognitive overhead and difficult debugging traces. With Java 21 Virtual Threads, we preserve the intuitive synchronous thread-per-request paradigm while the Loom runtime transparently unmounts blocking threads on socket and database I/O.',
            codeBlock: {
              language: 'yaml',
              code: `# application.yml
spring:
  threads:
    virtual:
      enabled: true # Enables native virtual threads for embedded Tomcat`
            }
          },
          {
            heading: '3. Kernel-Level Tenant Isolation: PostgreSQL Row-Level Security',
            body: 'Relying on manual "WHERE tenant_id = ?" clauses across thousands of SQL queries creates severe risk of data leakage. By utilizing PostgreSQL RLS with FORCE ROW LEVEL SECURITY, tenant separation is mathematically enforced by the database engine itself, regardless of ORM queries or ad-hoc operations.',
          }
        ],
        conclusion: 'Java 21, Loom, and Hexagonal Architecture yield an exceptional software foundation: testable, maintainable, and highly performant under demanding production loads.',
        keyTakeaways: [
          'Virtual Threads in Java 21 replace reactive spaghetti code for I/O-heavy workloads',
          'Ports & Adapters isolate core rules from vendor changes (gateways, fiscal APIs)',
          'PostgreSQL RLS guarantees data separation at the lowest infrastructural level',
          'Simplified testing: all domain logic can be verified with lightning-fast unit tests',
        ]
      },
      es: {
        introduction: 'En sistemas corporativos de e-commerce y facturación, la concurrencia y la mantenibilidad son requisitos indispensables. Al diseñar una plataforma moderna con Java 21 LTS y Spring Boot 3.3, combinamos la Arquitectura Hexagonal con Virtual Threads (Project Loom) y PostgreSQL RLS.',
        sections: [
          {
            heading: '1. El Núcleo Puro: Aislamiento del Dominio',
            body: 'El paquete de dominio no contiene anotaciones de Spring o JPA. Las entidades y Value Objects se implementan puramente en Java estándar y Records, desacoplándose de la infraestructura.',
            codeBlock: {
              language: 'java',
              code: `public interface TenantSecurityOutputPort {
    void setTenantSession(UUID tenantId);
    void clearTenantSession();
}`
            }
          },
          {
            heading: '2. Concurrencia con Virtual Threads',
            body: 'Java 21 permite mantener el modelo mental síncrono clásico de una thread por petición, mientras que el runtime de Loom gestiona millones de threads virtuales de forma eficiente.',
          },
          {
            heading: '3. Seguridad en Base de Datos con PostgreSQL RLS',
            body: 'En lugar de añadir manualmente cláusulas WHERE tenant_id en cada consulta, PostgreSQL Row-Level Security garantiza a nivel de motor de datos que ningún inquilino acceda a registros ajenos.',
          }
        ],
        conclusion: 'La arquitectura hexagonal combinada con Java 21 y RLS ofrece robustez, mantenibilidad y alto rendimiento.',
        keyTakeaways: [
          'Virtual Threads simplifican la concurrencia masiva en operaciones de I/O',
          'Ports & Adapters protegen el dominio frente a cambios externos',
          'PostgreSQL RLS garantiza aislamiento multi-inquilino en el kernel de la BD',
        ]
      },
      it: {
        introduction: 'Nello sviluppo di piattaforme enterprise, la concorrenza e la manutenibilità sono priorità assolute. Combinando Java 21 LTS, Spring Boot 3.3, l\'architettura esagonale e le Virtual Threads di Project Loom, abbiamo realizzato un sistema scalabile e modulare.',
        sections: [
          {
            heading: '1. Il Cuore del Dominio Disaccoppiato',
            body: 'Il dominio aziendale è completamente privo di annotazioni di framework esterni, garantendo la purezza delle regole di business e la facilità nei test automatici.',
          },
          {
            heading: '2. Virtual Threads e Concorrenza Elevata',
            body: 'Con Java 21, il paradigma thread-per-request conserva la sua semplicità senza il sovraccarico di memoria delle thread tradizionali del sistema operativo.',
          },
          {
            heading: '3. Isolamento Multi-Tenant con PostgreSQL RLS',
            body: 'PostgreSQL Row-Level Security applica politiche di accesso direttamente nel motore del database, impedendo qualsiasi fuga accidentale di dati tra clienti diversi.',
          }
        ],
        conclusion: 'Un\'architettura moderna che coniuga elevate prestazioni a una manutenibilità solida nel lungo termine.',
        keyTakeaways: [
          'Virtual Threads eliminano la complessità del codice reattivo per task di I/O',
          'Architettura esagonale a garanzia della longevità del codice',
          'Isolamento multi-tenant garantito a livello di database tramite RLS',
        ]
      },
      fr: {
        introduction: 'Dans les systèmes de commerce d’entreprise, la concurrence et la maintenabilité sont des impératifs cruciaux. En associant Java 21 LTS, Spring Boot 3.3, l’architecture hexagonale et les Virtual Threads de Project Loom, nous avons conçu un socle résilient et hautement évolutif.',
        sections: [
          {
            heading: '1. Le Cœur Pur du Domaine',
            body: 'Le domaine est strictement isolé de toute dépendance vis-à-vis des frameworks comme Spring ou Hibernate, garantissant une clarté totale de la logique métier.',
          },
          {
            heading: '2. Virtual Threads en Production',
            body: 'Java 21 permet de conserver le modèle synchrone classique tout en traitant d’immenses volumes d’I/O concurrents sans la lourdeur des threads système traditionnelles.',
          },
          {
            heading: '3. Isolation des Données par PostgreSQL RLS',
            body: 'Row-Level Security au sein de PostgreSQL garantit au niveau du moteur que chaque requête est strictement confinée aux données du locataire actuel.',
          }
        ],
        conclusion: 'Cette approche allie performance de pointe, simplicité de test et robustesse opérationnelle.',
        keyTakeaways: [
          'Virtual Threads : performance I/O sans la complexité du réactif',
          'Ports & Adaptateurs : indépendance totale vis-à-vis des tiers',
          'PostgreSQL RLS : cloisonnement multi-locataire infaillible',
        ]
      }
    }
  },
  {
    id: 'decoupling-monoliths-kafka-redis',
    slug: 'decoupling-monoliths-kafka-redis',
    title: {
      pt: 'Desacoplando Monólitos com Microsserviços e Event-Driven Architecture (Kafka & Redis)',
      en: 'Decoupling Legacy Monoliths with Microservices and Event-Driven Architecture (Kafka & Redis)',
      es: 'Desacoplando Monolitos con Microservicios y Arquitectura Basada en Eventos (Kafka y Redis)',
      it: 'Disaccoppiare Monoliti Storici con Microservizi e Architettura a Eventi (Kafka e Redis)',
      fr: 'Découpler les Monolithes Hérités grâce aux Microservices et aux Événements (Kafka & Redis)',
    },
    summary: {
      pt: 'Estratégias práticas aplicadas em ecossistemas corporativos de alto tráfego (UEM e AnyMarket) para quebrar gargalos em bancos relacionais e sincronizar marketplaces com resiliência assíncrona.',
      en: 'Practical strategies applied in high-throughput enterprise ecosystems (UEM & AnyMarket) to eliminate relational database bottlenecks and integrate e-commerce marketplaces asynchronously.',
      es: 'Estrategias prácticas aplicadas en ecosistemas de gran escala (UEM y AnyMarket) para desacoplar cuellos de botella en bases de datos e integrar marketplaces de forma asíncrona.',
      it: 'Strategie concrete applicate in ambienti enterprise ad alto traffico (UEM e AnyMarket) per superare i colli di bottiglia dei database relazionali e sincronizzare marketplace.',
      fr: 'Stratégies pratiques éprouvées en environnement d’entreprise (UEM & AnyMarket) pour éliminer les verrous de bases de données et synchroniser les marketplaces.',
    },
    publishedAt: '2026-10-28',
    readTimeMinutes: 8,
    tags: ['Kafka', 'Microservices', 'Redis', 'PostgreSQL', 'Architecture'],
    content: {
      pt: {
        introduction: 'A transição de uma base monolítica legada para microsserviços distribuídos não é apenas uma questão de dividir o código em múltiplos repositórios: trata-se principalmente de gerenciar consistência eventual, taxas imprevisíveis de tráfego e limites de carga em bancos de dados relacionais. Em ambientes como marketplaces de grande porte e sistemas acadêmicos, a combinação de mensageria assíncrona com Apache Kafka e cache distribuído com Redis é indispensável.',
        sections: [
          {
            heading: '1. O Problema do Acoplamento Síncrono em Cascata',
            body: 'Quando um sistema central depende de chamadas HTTP síncronas encadeadas (Serviço A chama B, que chama C), o tempo de resposta total é a soma de todas as latências e a probabilidade de falha é cumulativa. Ao integrar múltiplos canais de vendas (Mercado Livre, Amazon, Shopee), qualquer instabilidade temporária na API de um terceiro derruba os recursos da aplicação inteira.',
          },
          {
            heading: '2. Event-Driven com Apache Kafka: Inversão de Controle e Amortecimento de Picos',
            body: 'Com eventos de domínio publicados no Kafka (ex: PedidoCriadoEvent, EstoqueAtualizadoEvent), os serviços consumidores processam mensagens no seu próprio ritmo. Se um marketplace parceiro passar por instabilidade ou limitar requisições (rate limiting), os tópicos do Kafka funcionam como amortecedores confiáveis com garantia de entrega (at-least-once ou exactly-once semantics).',
            codeBlock: {
              language: 'java',
              code: `@KafkaListener(topics = "pedidos-integracao-v1", groupId = "marketplace-sync-group")
public void consumirAtualizacaoPedido(ConsumerRecord<String, PedidoEventDTO> record, Acknowledgment ack) {
    try {
        processarSincronizacao(record.value());
        ack.acknowledge(); // Confirmação manual após persistência atômica
    } catch (TransientException ex) {
        // Envio para Dead Letter Queue (DLQ) com backoff exponencial
        dlqProducer.publicarComRetry(record, ex);
    }
}`
            }
          },
          {
            heading: '3. Camadas Estratégicas de Cache com Redis',
            body: 'Consultas analíticas complexas e validações de catálogo frequentes não devem sobrecarregar o PostgreSQL a cada clique. A aplicação de padrões como Cache-Aside com expiração TTL adaptativa e chaves com hashing consistente reduziu drasticamente o tempo de resposta em operações de pico.',
          }
        ],
        conclusion: 'A resiliência de sistemas corporativos decorre do respeito aos limites da infraestrutura: o desacoplamento orientado a eventos transforma picos que causariam quedas em filas controladas e confiáveis.',
        keyTakeaways: [
          'Chamadas síncronas HTTP entre microsserviços geram acoplamento temporal e efeito dominó em falhas',
          'Apache Kafka absorve picos massivos de tráfego e desacopla produtores e consumidores de dados',
          'Padrão Dead Letter Queue (DLQ) com backoff exponencial é obrigatório para resiliência de integrações',
          'Redis como cache distribuído alivia a carga do PostgreSQL em catálogos e consultas frequentes',
        ]
      },
      en: {
        introduction: 'Migrating legacy monoliths to distributed microservices is not merely about splitting code into smaller repositories: it fundamentally demands mastering eventual consistency, unpredictable traffic spikes, and relational database constraints. In demanding environments such as national marketplaces and high-traffic academic portals, pairing Apache Kafka event streams with Redis distributed caching is critical.',
        sections: [
          {
            heading: '1. The Pitfall of Synchronous Cascading Calls',
            body: 'When services depend on chained synchronous HTTP requests (Service A calls B, which calls C), overall latency is additive and failure rates compound. When orchestrating integrations across volatile external marketplace APIs, third-party timeouts will quickly exhaust connection pools and trigger systemic downtime.',
          },
          {
            heading: '2. Event-Driven with Apache Kafka: Inversion of Control and Load Buffering',
            body: 'By publishing immutable domain events onto Kafka topics (e.g., OrderPlacedEvent, InventoryUpdatedEvent), downstream services ingest records at their own sustainable cadence. Kafka acts as an elastic buffer, guaranteeing data durability and replayability under heavy traffic spikes.',
            codeBlock: {
              language: 'java',
              code: `@KafkaListener(topics = "orders-integration-v1", groupId = "marketplace-sync-group")
public void consumeOrderUpdate(ConsumerRecord<String, OrderEventDTO> record, Acknowledgment ack) {
    try {
        processSync(record.value());
        ack.acknowledge(); // Manual commit after atomic write
    } catch (TransientException ex) {
        dlqProducer.publishWithRetry(record, ex); // Dead Letter Queue routing
    }
}`
            }
          },
          {
            heading: '3. Strategic Multi-Tier Caching with Redis',
            body: 'Relational databases should not be repeatedly queried for repetitive catalog metadata. Implementing the Cache-Aside pattern with adaptive TTLs and consistent key namespaces drastically reduces PostgreSQL query strain during major sales events.',
          }
        ],
        conclusion: 'Enterprise resilience stems from embracing asynchronous communication: event-driven decoupling transforms potentially fatal traffic spikes into predictable, manageable ingestion queues.',
        keyTakeaways: [
          'Chained synchronous HTTP calls between microservices lead to cascading systemic failures',
          'Apache Kafka provides elastic buffering and decoupling between producers and consumers',
          'A robust Dead Letter Queue (DLQ) pattern with exponential backoff is non-negotiable',
          'Distributed Redis caching protects relational databases from query exhaustion',
        ]
      },
      es: {
        introduction: 'Desacoplar un monolito requiere gestionar consistencia eventual y proteger la base de datos relacional frente a picos de tráfico mediante Apache Kafka y Redis.',
        sections: [
          {
            heading: '1. El Peligro del Acoplamiento Síncrono',
            body: 'Las llamadas HTTP encadenadas multiplican la latencia y acumulan fallos cuando servicios externos experimentan lentitud.',
          },
          {
            heading: '2. Arquitectura Orientada a Eventos con Kafka',
            body: 'La publicación de eventos desacopla el ciclo de vida de cada servicio y amortigua incrementos masivos de carga.',
          },
          {
            heading: '3. Caché Distribuido con Redis',
            body: 'La implementación del patrón Cache-Aside protege a PostgreSQL de consultas analíticas redundantes.',
          }
        ],
        conclusion: 'El desacoplamiento asíncrono garantiza alta disponibilidad y estabilidad operativa.',
        keyTakeaways: [
          'Kafka absorbe picos de demanda y permite procesamiento asíncrono',
          'El patrón Dead Letter Queue garantiza que ningún evento se pierda',
          'Redis alivia la carga de la base de datos en lecturas frecuentes',
        ]
      },
      it: {
        introduction: 'Passare da un monolite a microservizi distribuiti richiede la gestione della consistenza eventuale e l\'uso strategico di code asincrone con Kafka e Redis.',
        sections: [
          {
            heading: '1. I Limiti delle Chiamate Sincrone a Cascata',
            body: 'Le dipendenze HTTP dirette rischiano di propagare errori a catena all\'intero ecosistema applicativo.',
          },
          {
            heading: '2. Disaccoppiamento a Eventi con Apache Kafka',
            body: 'I topic Kafka fungono da buffer elastico, consentendo ai vari microservizi di elaborare i dati con i propri ritmi.',
          },
          {
            heading: '3. Redis per la Riduzione del Carico Database',
            body: 'La cache distribuita riduce drasticamente i tempi di risposta su dati di catalogo ad alta frequenza di lettura.',
          }
        ],
        conclusion: 'La scalabilità reale si fonda sulla separazione asincrona dei domini.',
        keyTakeaways: [
          'Kafka elimina il blocco sincronico tra servizi distribuiti',
          'Gestione dei retry con Dead Letter Queue per garantire l\'integrità',
          'Caching Redis per preservare le prestazioni del database PostgreSQL',
        ]
      },
      fr: {
        introduction: 'La décomposition d’un monolithe en microservices repose avant tout sur la maîtrise de l’asynchronisme avec Apache Kafka et Redis.',
        sections: [
          {
            heading: '1. Les Risques des Appels HTTP Synchrones en Chaîne',
            body: 'L’enchaînement de requêtes synchrones propage inévitablement les pannes et épuise les pools de connexions.',
          },
          {
            heading: '2. Architecture Événementielle avec Kafka',
            body: 'Les événements de domaine amortissent les hausses brutales de trafic et garantissent la durabilité des flux.',
          },
          {
            heading: '3. Caching Stratégique Redis',
            body: 'Le cache distribué préserve la base PostgreSQL des requêtes de catalogue redondantes.',
          }
        ],
        conclusion: 'Le découplage événementiel transforme les pics de charge en flux stables et maîtrisés.',
        keyTakeaways: [
          'Kafka assure la résilience et l’absorption des variations de débit',
          'Les Dead Letter Queues préviennent toute perte de données métier',
          'Redis décharge efficacement les bases de données relationnelles',
        ]
      }
    }
  },
  {
    id: 'offline-first-pwa-pos',
    slug: 'offline-first-pwa-pos',
    title: {
      pt: 'Engenharia Offline-First em PDV Mobile com PWA, IndexedDB e Idempotência',
      en: 'Offline-First Engineering in Mobile POS with PWA, IndexedDB, and Idempotency',
      es: 'Ingeniería Offline-First en TPV Móvil con PWA, IndexedDB e Idempotencia',
      it: 'Ingegneria Offline-First per POS Mobile con PWA, IndexedDB e Idempotenza',
      fr: 'Ingénierie Offline-First pour PDV Mobile avec PWA, IndexedDB et Idempotence',
    },
    summary: {
      pt: 'Como garantir vendas contínuas e emissão fiscal em feiras e eventos presenciais onde a internet falha, utilizando Service Workers, Dexie.js e sincronização delta idempotente via UUID v4.',
      en: 'How to guarantee uninterrupted retail transactions and tax compliance at off-grid book fairs using Service Workers, Dexie.js, and idempotent UUID v4 delta synchronization.',
      es: 'Cómo garantizar ventas continuas y facturación fiscal en ferias del libro con mala cobertura, usando Service Workers, Dexie.js y sincronización delta idempotente vía UUID v4.',
      it: 'Come assicurare vendite e fatturazione fiscale ininterrotte durante eventi fieristici tramite Service Worker, Dexie.js e sincronizzazione delta idempotente.',
      fr: 'Comment assurer des ventes continues et la facturation fiscale sur des salons littéraires hors-réseau grâce aux Service Workers, Dexie.js et la synchronisation idempotente.',
    },
    publishedAt: '2026-10-15',
    readTimeMinutes: 6,
    tags: ['Offline-First', 'PWA', 'IndexedDB', 'Architecture', 'TypeScript'],
    content: {
      pt: {
        introduction: 'Stands em feiras acadêmicas e bienais de livros sofrem com redes Wi-Fi instáveis e sobrecarga de dados celulares. Se o sistema de ponto de venda (PDV) depender de uma conexão estável para concluir cada transação, a fila de clientes trava e ocorrem perdas financeiras imediatas. A solução adotada no ecossistema da Livraria foi transformar o terminal móvel em uma PWA estritamente Offline-First.',
        sections: [
          {
            heading: '1. O Catálogo Local e a Sincronização Delta',
            body: 'Ao abrir o turno de caixa, o terminal realiza um download delta apenas dos produtos e SKUs alterados desde a última sincronização (updatedSince timestamp), armazenando o catálogo completo no IndexedDB local através do Dexie.js. A busca por título e a leitura de código de barras operam com latência de menos de 10ms, de forma 100% desconectada.',
          },
          {
            heading: '2. Garantia de Idempotência com UUID v4 no Cliente',
            body: 'O maior risco ao sincronizar vendas offline é a duplicação de transações em oscilações de rede (quando a resposta HTTP de sucesso se perde antes de chegar ao cliente). Para solucionar isso, toda venda gera um client_uuid único gerado no navegador. O backend Spring Boot valida a chave de idempotência com trava atômica no banco de dados.',
            codeBlock: {
              language: 'typescript',
              code: `// Registro de venda local com garantia anti-duplicidade
async function registrarVendaOffline(carrinho: ItemCarrinho[], formaPagamento: FormaPagamento) {
  const vendaLocal = {
    client_uuid: crypto.randomUUID(),
    itens: carrinho,
    pagamento: formaPagamento,
    criado_em: new Date().toISOString(),
    status_sincronizacao: 'PENDENTE'
  };

  // Persistência local imediata no IndexedDB
  await db.vendasLocais.add(vendaLocal);
  imprimirCupomTermico(vendaLocal);
  dispararWorkerSincronizacao();
}`
            }
          },
          {
            heading: '3. Contingência Fiscal da NFC-e',
            body: 'A legislação fiscal brasileira prevê emissão em contingência offline: o sistema gera o XML da NFC-e assinado localmente com chave de 44 dígitos e emite o cupom DANFE com indicação legal de contingência. Quando a conexão é reestabelecida, o background worker transmite as notas pendentes perante os servidores da SEFAZ.',
          }
        ],
        conclusion: 'O paradigma offline-first transforma aplicações web em ferramentas de missão crítica prontas para o mundo real, imunes a oscilações de rede.',
        keyTakeaways: [
          'Catálogo local sincronizado via delta elimina dependência de rede na leitura de código de barras',
          'UUID v4 gerado no cliente garante idempotência estrita e evita vendas duplicadas',
          'Contingência fiscal offline permite conformidade contínua mesmo em locais remotos',
        ]
      },
      en: {
        introduction: 'Retail booths at book fairs often suffer from degraded or completely offline cellular coverage. If a checkout terminal requires live internet connectivity to register a sale, queues stall and revenue is lost. Our solution for the bookstore platform was to engineer the mobile POS as a strict Offline-First Progressive Web App.',
        sections: [
          {
            heading: '1. Local Catalog & Delta Synchronization',
            body: 'Upon shift opening, the client terminal pulls only the delta of products modified since the last sync timestamp, storing the entire catalog in local IndexedDB via Dexie.js. Barcode scanning and search operate locally with under 10ms latency.',
          },
          {
            heading: '2. Idempotency Guarantee via Client-Side UUID v4',
            body: 'When syncing delayed sales, network drops might drop HTTP response acknowledgments, risking duplicate orders. To eliminate this, every checkout generates an immutable client_uuid on the device. The Spring Boot backend leverages unique constraints and atomic Redis locks to guarantee idempotency.',
            codeBlock: {
              language: 'typescript',
              code: `async function registerOfflineSale(cart: CartItem[], payment: PaymentMethod) {
  const localSale = {
    client_uuid: crypto.randomUUID(),
    items: cart,
    payment: payment,
    created_at: new Date().toISOString(),
    sync_status: 'PENDING'
  };

  await db.localSales.add(localSale);
  printThermalReceipt(localSale);
  triggerSyncWorker();
}`
            }
          },
          {
            heading: '3. Offline Tax Invoicing Contingency',
            body: 'Under regulatory compliance, the terminal can issue NFC-e receipts in offline contingency mode, signing the receipt payload locally and transmitting authorized XML batches to tax authorities as soon as network connectivity is restored.',
          }
        ],
        conclusion: 'Offline-first principles elevate web apps into resilient, mission-critical retail tools that never fail the customer at the checkout counter.',
        keyTakeaways: [
          'Local IndexedDB storage guarantees zero-latency scanning independent of network state',
          'Client-generated UUID v4 provides foolproof idempotency against duplicate charging',
          'Regulatory offline contingency ensures business continuity in off-grid venues',
        ]
      },
      es: {
        introduction: 'En ferias y stands presenciales, la conexión a internet suele fallar. Convertir el punto de venta móvil en una PWA Offline-First garantiza ventas fluidas sin interrupciones.',
        sections: [
          {
            heading: '1. Catálogo Local en IndexedDB',
            body: 'La aplicación descarga un delta del catálogo y lo almacena localmente con Dexie.js, permitiendo lectura de código de barras a menos de 10ms.',
          },
          {
            heading: '2. Idempotencia con UUID v4',
            body: 'Cada venta genera un identificador UUID único en el dispositivo, evitando cualquier duplicidad al sincronizar con el backend.',
          },
          {
            heading: '3. Contingencia Fiscal',
            body: 'La emisión de comprobantes en modo contingencia permite operar legalmente y enviar las facturas a la administración tributaria al recuperar conexión.',
          }
        ],
        conclusion: 'El enfoque offline-first brinda resiliencia ininterrumpida al comercio físico.',
        keyTakeaways: [
          'Operaciones a menos de 10ms sin depender de servidores remotos',
          'Idempotencia garantizada por UUID v4 en el navegador',
          'Cumplimiento fiscal ininterrumpido en modo contingencia',
        ]
      },
      it: {
        introduction: 'Durante eventi fieristici le reti mobili sono spesso sovraccariche. Il nostro POS mobile è stato sviluppato come PWA Offline-First per garantire vendite senza intoppi.',
        sections: [
          {
            heading: '1. Catalogo Locale e Sincronizzazione Delta',
            body: 'I dati dei prodotti sono salvati in IndexedDB tramite Dexie.js, garantendo scansioni istantanee dei codici a barre anche senza internet.',
          },
          {
            heading: '2. Idempotenza Garantita da UUID v4',
            body: 'L\'assegnazione di un UUID univoco a ciascuna vendita sul client impedisce duplicazioni durante la riconnessione alla rete.',
          },
          {
            heading: '3. Continuità Fiscale in Contingenza',
            body: 'L\'emissione degli scontrini prosegue offline e le ricevute vengono sincronizzate non appena torna disponibile la linea dati.',
          }
        ],
        conclusion: 'L\'architettura offline-first trasforma le applicazioni web in strumenti di lavoro affidabili.',
        keyTakeaways: [
          'Zero latenza su lettura codici a barre e carrello',
          'Prevenzione delle doppie transazioni tramite idempotenza nativa',
          'Sincronizzazione automatica in background al ritorno della connettività',
        ]
      },
      fr: {
        introduction: 'Sur les salons du livre, les réseaux cellulaires saturent rapidement. Notre solution de caisse mobile a été pensée comme une PWA Offline-First pour garantir un encaissement continu.',
        sections: [
          {
            heading: '1. Catalogue Local et Synchronisation Delta',
            body: 'Le catalogue est stocké dans IndexedDB via Dexie.js, autorisant des scans de codes-barres ultra-rapides en mode totalement déconnecté.',
          },
          {
            heading: '2. Idempotence par UUID v4 Côté Client',
            body: 'L’attribution d’un UUID v4 unique à chaque panier protège contre toute double écriture lors de la reprise de connexion.',
          },
          {
            heading: '3. Mode Contingence et Facturation',
            body: 'Les tickets fiscaux sont émis hors-ligne et transmis automatiquement aux autorités financières dès le rétablissement du réseau.',
          }
        ],
        conclusion: 'Le modèle offline-first offre aux applications web la fiabilité des logiciels industriels les plus exigeants.',
        keyTakeaways: [
          'Lecture code-barres en moins de 10ms sans connexion distante',
          'Idempotence stricte évitant toute duplication de commande',
          'Continuité opérationnelle totale pour les événements nomades',
        ]
      }
    }
  },
  {
    id: 'visual-software-engineering-labs',
    slug: 'visual-software-engineering-labs',
    title: {
      pt: 'Engenharia de Software Visual: Ensinando Design Patterns com Simulações Interativas',
      en: 'Visual Software Engineering: Teaching Design Patterns with Interactive Simulations',
      es: 'Ingeniería de Software Visual: Enseñando Patrones con Simulaciones Interactivas',
      it: 'Ingegneria del Software Visiva: Insegnare i Design Pattern con Simulazioni Interattive',
      fr: 'Génie Logiciel Visuel : Enseigner les Patrons de Conception par la Simulation Interactive',
    },
    summary: {
      pt: 'Por que a leitura passiva de documentação falha no aprendizado de arquitetura de software e como simuladores gráficos em SVG transformam conceitos abstratos em modelos mentais sólidos.',
      en: 'Why passive documentation reading fails software architecture learning and how interactive SVG simulators turn abstract patterns into durable mental models.',
      es: 'Por qué la lectura pasiva falla al aprender arquitectura de software y cómo los simuladores gráficos en SVG consolidan modelos mentales duraderos.',
      it: 'Perché la lettura passiva non basta per l\'architettura software e come i simulatori grafici in SVG creano modelli mentali intuitivi e duraturi.',
      fr: 'Pourquoi la lecture passive est insuffisante pour apprendre l’architecture logicielle et comment les simulateurs SVG forgent des modèles mentaux solides.',
    },
    publishedAt: '2026-11-05',
    readTimeMinutes: 5,
    tags: ['Design Patterns', 'Education', 'SVG', 'Clean Code', 'TypeScript'],
    content: {
      pt: {
        introduction: 'Muitos desenvolvedores decoram definições clássicas de padrões de projeto (como Strategy, Factory ou Observer) ou princípios de Clean Architecture, mas têm dificuldade em aplicá-los em código de produção real. Projetos como o DevBooks Classroom e o Learning Design Patterns nasceram para provar que a interatividade visual acelera drasticamente a compreensão de fluxo de software.',
        sections: [
          {
            heading: '1. A Falha dos Diagramas Estáticos UML',
            body: 'Diagramas UML tradicionais mostram caixas estáticas conectadas por setas, mas não comunicam a passagem do tempo, a mutação de estado ou a inversão de controle. Ao substituir caixas mortas por simuladores SVG com animações vetoriais e gatilhos de clique, o desenvolvedor visualiza exatamente como a chamada atravessa as fronteiras das camadas.',
          },
          {
            heading: '2. Laboratórios Práticos com Autoavaliação Imediata',
            body: 'Em vez de propor leituras longas, cada padrão é decomposto em uma situação-problema realista, seguida de um laboratório onde o usuário altera parâmetros de entrada e observa o comportamento do sistema reagir em tempo real.',
          }
        ],
        conclusion: 'O aprendizado prático e visual de software reduz a distância entre a teoria acadêmica e as decisões arquiteturais do dia a dia.',
        keyTakeaways: [
          'Simulações ativas superam leituras teóricas passivas na fixação de padrões de projeto',
          'SVG interativo permite visualizar o fluxo de execução sem overhead de bibliotecas pesadas',
          'Feedback imediato em desafios práticos acelera a maturidade técnica de engenheiros',
        ]
      },
      en: {
        introduction: 'Many engineers can recite classic design pattern definitions (Strategy, Observer, Factory) yet hesitate when choosing between them in production codebases. Projects like DevBooks Classroom and Learning Design Patterns were built to prove that visual interactive simulations dramatically accelerate architectural intuition.',
        sections: [
          {
            heading: '1. The Shortcomings of Static UML Diagrams',
            body: 'Static UML diagrams illustrate class relationships but fail to convey the dynamic passage of execution, state mutations, and dependency inversions. Replacing inert boxes with clickable SVG state simulators allows developers to watch control flows traverse architectural boundaries in real-time.',
          },
          {
            heading: '2. Hands-on Laboratories with Immediate Validation',
            body: 'Instead of long textbook prose, each pattern presents a tangible engineering dilemma, accompanied by an interactive playground where modifying runtime parameters visually illustrates the trade-offs of each architectural decision.',
          }
        ],
        conclusion: 'Visual, experiential learning bridges the gap between theoretical software principles and everyday architectural decisions in production.',
        keyTakeaways: [
          'Active simulation vastly outperforms passive reading for understanding design patterns',
          'Lightweight interactive SVG visualizes control flows without heavy engine overhead',
          'Instant feedback loops solidify architectural mental models',
        ]
      },
      es: {
        introduction: 'Los diagramas estáticos UML no transmiten la dinámica de ejecución. Las simulaciones interactivas en SVG transforman conceptos abstractos en intuición práctica.',
        sections: [
          {
            heading: '1. Más Allá de los Diagramas Pasivos',
            body: 'Ver el flujo de control moverse entre capas aclara la inversión de dependencias de forma inmediata.',
          },
          {
            heading: '2. Laboratorios Interactivos',
            body: 'Modificar parámetros en vivo permite comprender los pros y contras de cada solución arquitectónica.',
          }
        ],
        conclusion: 'La interactividad visual es el camino más rápido para dominar el diseño de software.',
        keyTakeaways: [
          'La simulación interactiva acelera el dominio de patrones de diseño',
          'Gráficos vectoriales ligeros para pedagogía técnica moderna',
        ]
      },
      it: {
        introduction: 'La comprensione profonda dei pattern di progettazione richiede di visualizzare il flusso dei dati in tempo reale, superando i limiti dei diagrammi statici.',
        sections: [
          {
            heading: '1. I Limiti dei Diagrammi Tradizionali',
            body: 'Le animazioni vettoriali mostrano concretamente il comportamento dei pattern architetturali.',
          },
          {
            heading: '2. Laboratori con Riscontro Immediato',
            body: 'Gli esercizi interattivi collegano i principi teorici all\'applicazione pratica nel codice quotidiano.',
          }
        ],
        conclusion: 'L\'approccio visuale rafforza la padronanza architetturale.',
        keyTakeaways: [
          'I simulatori visivi migliorano la memorizzazione dei pattern',
          'Feedback immediato per colmare il divario tra teoria e pratica',
        ]
      },
      fr: {
        introduction: 'Les schémas UML statiques peinent à retranscrire la dynamique du code. Les simulateurs vectoriels interactifs permettent d’appréhender intuitivement les patrons de conception.',
        sections: [
          {
            heading: '1. Dépasser les Diagrammes Inertes',
            body: 'Observer le cheminement des appels entre frontières logiques clarifie instantanément l’inversion de dépendance.',
          },
          {
            heading: '2. Ateliers Pratiques et Feedback Immédiat',
            body: 'L’expérimentation directe permet d’éprouver les compromis de chaque choix d’ingénierie.',
          }
        ],
        conclusion: 'L’ingénierie visuelle facilite l’acquisition d’une intuition architecturale solide.',
        keyTakeaways: [
          'La simulation interactive dépasse la lecture passive pour l’assimilation des patrons',
          'Rendu SVG fluide et léger pour une pédagogie efficace',
        ]
      }
    }
  }
];
