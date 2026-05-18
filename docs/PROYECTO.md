# PayLess — Documento del Proyecto

> Servicio de financiamiento curado con cuotas más baratas que las del vendedor original, vía MercadoPago Suscripciones.

Documento de referencia para el equipo. Incluye objetivo, modelo de negocio, análisis financiero, arquitectura actual, diagramas, modelo de datos actual y futuro, y roadmap.

---

## 1. Objetivo del proyecto

### Qué es PayLess

Un servicio que **financia a usuarios la compra de productos a precio de contado** ofreciéndoles cuotas mensuales más baratas que las que cobra el vendedor original (Mercado Libre, retail, etc.).

### Cómo funciona

1. El usuario encuentra un producto en otra plataforma que quiere comprar en cuotas.
2. Sube el link a PayLess.
3. El equipo de PayLess tasa el producto: analiza si conviene comprarlo de contado y financiar al usuario.
4. PayLess le ofrece al usuario varios planes de cuotas (3, 6, 12 meses).
5. Si el usuario acepta, paga la primera cuota y autoriza una suscripción de MercadoPago contra su tarjeta de crédito.
6. PayLess compra el producto al vendedor original con su capital.
7. El producto se envía a la dirección del usuario.
8. Las cuotas restantes se cobran automáticamente mes a mes vía MP Preapproval.

### De dónde sale la ganancia

La diferencia entre:
- **El costo de oportunidad** del capital de PayLess (cuánto ganaría invirtiendo esa plata en otro lado)
- **El precio total que cobra al usuario** en cuotas

Es decir: PayLess presta su capital al usuario y cobra un "interés implícito" en las cuotas.

### Quiénes ganan

| Actor | Qué gana |
|---|---|
| Usuario | Paga menos que las cuotas del vendedor original |
| PayLess | Gana más que invirtiendo el capital en plazo fijo (en teoría) |
| Vendedor original | Cobra de contado en lugar de financiar en cuotas |

---

## 2. Análisis financiero (caso real)

Este análisis se basa en una operación real probada por el equipo en mayo 2026.

### Datos de entrada

| Variable | Valor |
|---|---|
| Precio contado del producto | $804.000 |
| TNA optimista usado | 28% |
| Plazo del financiamiento | 6 meses |
| Precio total en 6 cuotas (página original) | $1.080.000 ($180.000 × 6) |
| Precio total en 6 cuotas (PayLess) | $1.020.000 ($170.000 × 6) |

### Cálculo del costo de oportunidad

$804.000 capitalizado al 28% TNA en 6 meses = **$923.350**

Es decir: si invirtiera los $804.000 al 28% TNA durante 6 meses, terminaría con $923.350.

### Costos operativos no contemplados inicialmente

| Costo | Monto estimado |
|---|---|
| Comisión MercadoPago Suscripciones (~6% + IVA por cobro × 6) | $74.000 |
| Ingresos Brutos provinciales (~3.5%) | $35.700 |
| Impuestos (monotributo cat D, efectivo ~5%) | $30.000 |
| **Total** | **$139.700** |

### Margen real

```
Bruto recibido:    $1.020.000
Costos directos:    -$139.700
Neto:              $880.300

Costo oportunidad: $923.350 (TNA 28% en plazo fijo)
─────────────────────────────────────────────────────
Margen real:       -$43.050 (PIERDE contra invertir)
```

### Pero el cobro es mes a mes (TIR del cashflow)

Considerando que las cuotas vuelven mes a mes y se pueden reinvertir, calculando TIR:

```
Cuota neta por cobro: $170.000 × (1 - 6% MP - 3.5% IIBB) = $153.850

Cashflow:
  Mes 0: -$804.000 + $153.850 = -$650.150
  Mes 1: +$153.850
  Mes 2: +$153.850
  Mes 3: +$153.850
  Mes 4: +$153.850
  Mes 5: +$153.850

TIR mensual ≈ 5.6%
TIR anualizada ≈ 67% TNA
```

### Comparativa contra benchmarks 2026

| Instrumento | TNA | Veredicto |
|---|---|---|
| Plazo fijo tradicional | 22% | PayLess gana cómodo (+45 pp) |
| Su TNA optimista | 28% | PayLess gana (+39 pp) |
| LECAP / Bonos en pesos | 60-80% | Empate o PayLess pierde |
| Acciones / cripto / dólar | variable | No comparable |

### Factor riesgo: default

Asumiendo 5% de default rate (1 de cada 20 operaciones):

- Pérdida por default: $804.000 producto - ~$460.000 cuotas cobradas = $344.000
- Diluido en 19 operaciones exitosas: -$18.100 por operación
- **TIR efectiva después de riesgo: ~45-50% TNA**

### Conclusión

El negocio **es rentable contra plazo fijo tradicional**, pero **no es claramente superior a otros instrumentos accesibles** (LECAPs, FCIs T+0, bonos en pesos).

### Recomendaciones para mejorar margen

1. Cobrar cuotas más cerca del precio de la página ($175k en vez de $170k → +$30.000 margen sin perder atractivo).
2. Seleccionar productos con spread contado/cuotas > 40% (en el caso analizado fue 34%).
3. Cobrar **fee de tasación no reembolsable** ($3-5k) para cubrir costos fijos.
4. Pedir **señal del 25-30%** en lugar de una cuota normal (mejor cashflow, menor capital inmovilizado).
5. Volumen para diluir costos fijos (monotributo, IIBB).
6. Nichos donde el spread implícito es mayor: motos, electrodomésticos premium, gimnasio, herramientas.

---

## 3. Arquitectura del frontend (estado actual)

```mermaid
flowchart TB
    subgraph Browser["Navegador del usuario"]
        UI["Componentes MUI"]
        Router["React Router v6"]
        Store["Zustand store<br/>(auth persistido)"]
        Query["TanStack Query<br/>(cache servidor)"]
        Forms["RHF + Zod resolver"]
    end

    subgraph Frontend["apps/web (Vite + React + TS)"]
        Pages["Páginas / Features"]
        Hooks["Custom hooks"]
        API["Axios client"]
        EnvConfig["env.ts (validación Zod)"]
        Theme["MUI theme custom"]
    end

    subgraph Shared["packages/shared"]
        Schemas["Zod Schemas"]
        Types["Tipos TS derivados"]
    end

    subgraph External["Servicios externos (pendientes)"]
        Backend["Backend Node + TS<br/>(no implementado)"]
        MP["MercadoPago<br/>Preapproval API"]
    end

    UI --> Router
    Router --> Pages
    Pages --> Hooks
    Hooks --> Query
    Query --> API
    Pages --> Forms
    Forms --> Schemas
    API --> Backend
    Backend --> MP
    Backend --> Schemas
    Pages --> Store
    Pages --> Theme
    EnvConfig -.lee.-> Pages
```

### Componentes implementados

| Pieza | Estado | Ubicación |
|---|---|---|
| Routing + guards | ✅ Funcional | `apps/web/src/router/` |
| Auth (Login + Register) | ✅ Funcional (esperando backend) | `apps/web/src/features/auth/` |
| Theme MUI custom | ✅ Funcional | `apps/web/src/theme/theme.ts` |
| HTTP client con interceptors | ✅ Funcional | `apps/web/src/lib/http.ts` |
| TanStack Query setup | ✅ Funcional | `apps/web/src/lib/queryClient.ts` |
| Validación de env vars | ✅ Funcional | `apps/web/src/config/env.ts` |
| Schemas Zod compartidos | ✅ Funcional | `packages/shared/src/schemas/` |
| Pages de productos | ⏳ Placeholder | `apps/web/src/features/products/` |
| Pages de suscripciones | ⏳ Placeholder | `apps/web/src/features/subscriptions/` |
| Pages de admin | ⏳ Placeholder | `apps/web/src/features/admin/` |

---

## 4. Modelo de datos actual (ERD)

Basado en los schemas Zod de `packages/shared/src/schemas/`.

```mermaid
erDiagram
    USER ||--o{ ADDRESS : tiene
    USER ||--o{ PRODUCT : sube
    USER ||--o{ PAYMENT_METHOD : guarda
    USER {
        uuid id PK
        string email UK
        string fullName
        string dni
        string phone
        enum role "customer | admin"
        timestamp createdAt
        timestamp updatedAt
    }

    ADDRESS {
        uuid id PK
        uuid userId FK
        string label
        string street
        string number
        string apartment
        string city
        string province
        string postalCode
        string country
        string notes
        timestamp createdAt
    }

    PRODUCT ||--o| APPRAISAL : tiene
    PRODUCT ||--o| SUBSCRIPTION : genera
    PRODUCT }o--|| ADDRESS : envia_a
    PRODUCT {
        uuid id PK
        uuid userId FK
        uuid shippingAddressId FK
        string sourceUrl
        string title
        string description
        string_array imageUrls
        money estimatedPrice
        enum status "pending_appraisal | appraised | accepted | purchased | in_transit | delivered | completed | rejected | cancelled"
        string rejectionReason
        timestamp createdAt
        timestamp updatedAt
    }

    APPRAISAL {
        uuid id PK
        uuid productId FK
        money basePrice
        json plans "Array de InstallmentPlan"
        string notes
        uuid createdBy FK
        timestamp createdAt
    }

    SUBSCRIPTION ||--o{ PAYMENT : tiene
    SUBSCRIPTION }o--|| PAYMENT_METHOD : usa
    SUBSCRIPTION {
        uuid id PK
        uuid productId FK
        uuid userId FK
        uuid paymentMethodId FK
        string mpPreapprovalId
        int totalInstallments
        money installmentAmount
        money totalAmount
        enum status "pending | active | past_due | suspended | cancelled | completed"
        timestamp startedAt
        timestamp cancelledAt
        timestamp createdAt
        timestamp updatedAt
    }

    PAYMENT {
        uuid id PK
        uuid subscriptionId FK
        int installmentNumber
        money amount
        enum status "pending | success | failed | retrying"
        string mpPaymentId
        int attemptCount
        string failureReason
        timestamp paidAt
        timestamp scheduledFor
        timestamp createdAt
    }

    PAYMENT_METHOD {
        uuid id PK
        uuid userId FK
        string mpCustomerId
        string mpCardTokenId
        string cardBrand
        string cardLast4
        string cardholderName
        int expirationMonth
        int expirationYear
        boolean isDefault
        timestamp createdAt
    }
```

---

## 5. Flujos principales

### 5.1 Flujo end-to-end de una operación

```mermaid
sequenceDiagram
    actor U as Usuario
    participant FE as Frontend
    participant BE as Backend
    participant MP as MercadoPago
    participant A as Admin (vos)
    participant V as Vendedor original

    U->>FE: Sube link + dirección
    FE->>BE: POST /products
    BE-->>FE: Producto creado (pending_appraisal)
    Note over BE,A: Notificación al admin

    A->>FE: Ve tasaciones pendientes
    A->>FE: Carga planes de cuotas
    FE->>BE: POST /appraisals
    BE-->>FE: Producto pasa a "appraised"
    Note over BE,U: Notificación al usuario

    U->>FE: Ve oferta y selecciona plan
    U->>FE: Acepta plan
    FE->>MP: Tokeniza tarjeta
    MP-->>FE: card_token + customer_id
    FE->>BE: POST /subscriptions {planId, cardToken}
    BE->>MP: Crea Preapproval
    MP-->>BE: preapproval_id
    BE->>MP: Cobra primera cuota
    MP-->>BE: payment success
    BE-->>FE: Subscription activa
    Note over BE,A: Notificación al admin para comprar

    A->>V: Compra producto contado
    A->>FE: Marca como "purchased"
    Note over BE,U: Notificación

    V->>U: Envía producto a dirección
    A->>FE: Marca como "in_transit" / "delivered"

    loop Mes 1 a N-1
        MP->>MP: Cobra cuota automática
        MP->>BE: Webhook payment.created
        BE->>BE: Registra Payment
    end

    BE-->>U: Última cuota OK → status "completed"
```

### 5.2 Manejo de cobros fallidos

```mermaid
flowchart TD
    Start([Cuota programada]) --> Try[MP intenta cobro]
    Try --> Success{¿Success?}
    Success -->|Sí| Mark[Payment.status = success]
    Mark --> Continue([Sigue al próximo mes])

    Success -->|No| Retry{¿Intentos < 3?}
    Retry -->|Sí| Notify1[Notificar al usuario]
    Notify1 --> Wait[Esperar 3 días]
    Wait --> Try
    Retry -->|No| PastDue[Subscription.status = past_due]
    PastDue --> Notify2[Notificar usuario y admin]
    PastDue --> Wait2[Período de gracia 7 días]
    Wait2 --> Updated{¿Usuario actualizó tarjeta?}
    Updated -->|Sí| Try
    Updated -->|No| Suspend[Subscription.status = suspended]
    Suspend --> Legal[Gestión manual del admin]
```

---

## 6. Modelo de datos a futuro (con campos sugeridos)

Estos son los campos que se podrían agregar a medida que el negocio crezca.

```mermaid
erDiagram
    USER ||--o{ KYC_VERIFICATION : tiene
    USER {
        uuid id PK
        string email UK
        string fullName
        string dni
        string phone
        string passwordHash "NUEVO"
        enum role
        decimal creditLimit "NUEVO: límite máximo"
        int trustScore "NUEVO: score interno 0-100"
        boolean isBlocked "NUEVO"
        timestamp lastLoginAt "NUEVO"
        timestamp emailVerifiedAt "NUEVO"
        timestamp createdAt
        timestamp updatedAt
    }

    KYC_VERIFICATION {
        uuid id PK
        uuid userId FK
        string dniFrontUrl "NUEVO: foto DNI frente"
        string dniBackUrl "NUEVO: foto DNI dorso"
        string selfieUrl "NUEVO: selfie con DNI"
        enum status "pending | approved | rejected"
        string rejectionReason
        timestamp verifiedAt
        timestamp createdAt
    }

    PRODUCT {
        uuid id PK
        uuid userId FK
        uuid shippingAddressId FK
        uuid categoryId FK "NUEVO"
        string sourceUrl
        string title
        string description
        string_array imageUrls
        money estimatedPrice
        money originalSellerPrice "NUEVO: precio del vendedor"
        money sellerInstallmentsTotal "NUEVO: total con cuotas vendedor"
        int sellerInstallments "NUEVO: cuotas del vendedor"
        enum status
        string rejectionReason
        money appraisalFee "NUEVO: fee de tasación cobrado"
        timestamp createdAt
        timestamp updatedAt
    }

    CATEGORY {
        uuid id PK
        string name
        string slug
        decimal defaultSpread "NUEVO: spread esperado"
    }

    PRODUCT }o--|| CATEGORY : pertenece

    APPRAISAL {
        uuid id PK
        uuid productId FK
        money basePrice
        money expectedTNA "NUEVO: TNA usado en cálculo"
        money costOfOpportunity "NUEVO: capital + TNA"
        money operationalCosts "NUEVO: estimación costos"
        json plans
        string notes
        uuid createdBy FK
        timestamp createdAt
    }

    SUBSCRIPTION ||--o{ PAYMENT : tiene
    SUBSCRIPTION {
        uuid id PK
        uuid productId FK
        uuid userId FK
        uuid paymentMethodId FK
        string mpPreapprovalId
        int totalInstallments
        money installmentAmount
        money totalAmount
        money downPayment "NUEVO: señal al firmar"
        enum status
        int gracePeriodDays "NUEVO"
        timestamp startedAt
        timestamp cancelledAt
        timestamp createdAt
        timestamp updatedAt
    }

    PAYMENT {
        uuid id PK
        uuid subscriptionId FK
        int installmentNumber
        money amount
        money mpFee "NUEVO: comisión MP por cobro"
        money taxes "NUEVO: impuestos retenidos"
        enum status
        string mpPaymentId
        int attemptCount
        string failureReason
        timestamp paidAt
        timestamp scheduledFor
        timestamp createdAt
    }

    PURCHASE_RECORD {
        uuid id PK
        uuid productId FK
        money amountPaid "NUEVO"
        string invoiceUrl "NUEVO: comprobante de compra"
        string trackingCode "NUEVO: tracking del envío"
        string courier "NUEVO: Andreani | OCA | Correo"
        timestamp purchasedAt
        timestamp shippedAt
        timestamp deliveredAt
    }

    PRODUCT ||--o| PURCHASE_RECORD : tiene

    NOTIFICATION {
        uuid id PK
        uuid userId FK
        enum type "appraisal_ready | payment_failed | shipped | delivered | etc"
        string title
        string body
        json metadata
        boolean read
        timestamp createdAt
    }

    USER ||--o{ NOTIFICATION : recibe

    AUDIT_LOG {
        uuid id PK
        uuid actorId FK
        string entityType
        uuid entityId
        string action
        json changes
        string ipAddress
        timestamp createdAt
    }
```

### Campos clave agregados

| Tabla | Campo | Para qué |
|---|---|---|
| user | passwordHash | Auth (no estaba en MVP) |
| user | creditLimit | Límite máximo por cliente, sube con historial |
| user | trustScore | Score interno para decidir si tasar o no |
| user | isBlocked | Bloqueo manual por chargeback o fraude |
| kyc_verification | * | Validación de identidad para escalar legalmente |
| product | originalSellerPrice, sellerInstallments, sellerInstallmentsTotal | Trackear el spread del vendedor para análisis |
| product | appraisalFee | Fee de tasación no reembolsable |
| category | * | Categorización para reportes y stats por nicho |
| appraisal | costOfOpportunity, operationalCosts | Trackear margen real de cada operación |
| subscription | downPayment | Señal al firmar (25-30%) |
| payment | mpFee, taxes | Trackear costos reales para reportes |
| purchase_record | * | Trackear compra al vendedor original (comprobante, envío) |
| notification | * | Sistema de notificaciones in-app |
| audit_log | * | Trazabilidad de cambios de estado para soporte y legal |

---

## 7. Lo que falta agregar (roadmap)

### Backend (Fase 2)

Stack sugerido:
- **Framework**: Fastify (más rápido que Express, mejor TypeScript support)
- **ORM**: Drizzle (type-safe, sin codegen, schema-first compatible con Zod)
- **DB**: PostgreSQL 16 (jsonb para campos flexibles)
- **Auth**: JWT access token corto + refresh token httpOnly cookie
- **Validation**: Zod (mismos schemas de `packages/shared`)
- **Tests**: Vitest + Supertest
- **Migrations**: Drizzle-kit
- **Deploy**: Railway / Fly.io / VPS propio según volumen

Endpoints mínimos para MVP:
- `POST /auth/register`, `/auth/login`, `/auth/logout`, `/auth/refresh`, `/auth/me`
- `GET/POST /products`, `GET /products/:id`, `PATCH /products/:id/status`
- `POST /products/:id/appraisals`
- `POST /subscriptions`, `GET /subscriptions/:id`
- `GET/POST/DELETE /payment-methods`
- `POST /webhooks/mercadopago` (eventos de pagos)
- `GET/POST /addresses`

### Frontend (completar features placeholder)

- ProductsListPage: conectar con `GET /products` + filtros por estado
- NewProductPage: form de carga con upload de imágenes (S3 o similar)
- ProductDetailPage: ver estado + planes ofertados + botón aceptar
- AcceptPlanPage: integración MP Brick para tokenizar tarjeta + crear suscripción
- SubscriptionsPage: listado con próximas cuotas y estado de cobro
- PaymentMethodsPage: listado de tarjetas + agregar/eliminar
- AdminPendingPage: tabla de productos pending_appraisal
- AdminAppraisePage: form de tasación con calculadora integrada
- AdminSubscriptionsPage: dashboard de cobros con alertas

### Integraciones externas

- **MercadoPago SDK**: tokenización en frontend + Preapproval API en backend
- **MP Webhooks**: recibir eventos de pago (success, failed, refund)
- **Storage de imágenes**: S3 / R2 / B2 para fotos de productos
- **Email**: notificaciones (Resend, SendGrid)
- **Tracking de envíos**: API de Andreani / Correo si se hace logística propia

### Calidad

- Tests unitarios (Vitest)
- Tests E2E críticos (Playwright)
- Storybook para componentes
- Sentry para error tracking
- Logging estructurado (pino)
- Monitoring (Grafana / Datadog)

---

## 8. Sugerencias estratégicas

### Para el modelo de negocio

1. **No tasar productos < $300.000**. Los costos fijos (MP, IIBB, tu tiempo) son los mismos para una operación chica que grande. Definí un piso.
2. **Mantener un fondo de reserva del 10%** de cada operación para chargebacks y defaults.
3. **Tope de exposición por cliente nuevo**: máximo $500.000 hasta que pague 3 cuotas. Después subir el límite.
4. **No financiar más de 12 meses**. A mayor plazo, más riesgo de default y más inmovilización de capital.
5. **Filtros automáticos en tasación**: rechazo automático si DNI tiene historial de chargeback o si el producto es de categorías de alto riesgo (cripto, oro, productos sin garantía).

### Para el producto

1. **Calculadora pública en la landing**: el usuario pega un link, ve un estimado automático sin loguearse. Aumenta conversión.
2. **Programa de referidos**: $5.000 de crédito al que invita + $5.000 al invitado en su primera operación.
3. **Dashboard de admin con KPIs**: tasaciones/día, conversión, ticket promedio, default rate, TIR promedio.
4. **Notificaciones por WhatsApp** además de email (en Argentina mueve más).

### Para mitigar riesgos

1. **Consulta legal**: confirmar si la operación cae bajo PNFC (BCRA). Costo ~$50.000 una vez, te ahorra problemas.
2. **Contratos digitales firmados**: el usuario firma digitalmente las condiciones al aceptar. Útil para chargeback.
3. **Términos y condiciones bien claros**: políticas de devolución, garantía, qué pasa si el producto sale fallado.
4. **Seguro de garantía extendida**: opcional, le sumás un pequeño cargo al usuario y cubre roturas.

### Para escalar

1. **Empezar con un nicho específico** (electrónica gaming, herramientas, electrodomésticos premium).
2. **Acuerdos con vendedores específicos** para descuentos por volumen → más margen.
3. **Multi-admin con roles** (tasador, operaciones, soporte) cuando crezca el volumen.
4. **Automatización progresiva**: empezar manual, automatizar lo que más cueste (notificaciones, follow-ups, reportes).

---

## 9. Stack técnico actual

| Capa | Tecnología | Versión |
|---|---|---|
| Monorepo | pnpm workspaces | 10.10 |
| Build | Vite | 6.x |
| Frontend | React + TypeScript | 18.3 + 5.6 |
| UI Library | Material UI | 6.x |
| Estado servidor | TanStack Query | 5.x |
| Estado cliente | Zustand | 5.x |
| Forms | React Hook Form + Zod | 7.x + 3.x |
| HTTP | Axios | 1.x |
| Validación | Zod (compartido front/back) | 3.x |
| Linter/Formatter | Biome | 1.9 |
| Backend (pendiente) | Node + TS + Fastify | — |
| DB (pendiente) | PostgreSQL | — |
| ORM (pendiente) | Drizzle | — |
| Pasarela | MercadoPago Preapproval | — |

---

## 10. Cómo correr el proyecto

```bash
# Instalar deps
pnpm install

# Crear apps/web/.env con:
#   VITE_API_URL=http://localhost:3000
#   VITE_MP_PUBLIC_KEY=APP_USR-test-test-test-test
#   VITE_APP_ENV=development

# Levantar el frontend
pnpm dev

# Type-check
pnpm typecheck

# Linter
pnpm lint
```

---

## 11. Estructura del repositorio

```
payless/
├── apps/
│   └── web/                        # Frontend
│       ├── src/
│       │   ├── config/             # env validation
│       │   ├── theme/              # MUI theme
│       │   ├── lib/                # http, queryClient
│       │   ├── router/             # rutas + guards + layouts
│       │   ├── features/
│       │   │   ├── auth/           # FUNCIONAL
│       │   │   ├── products/       # placeholders
│       │   │   ├── subscriptions/  # placeholders
│       │   │   └── admin/          # placeholders
│       │   └── main.tsx
│       ├── index.html
│       ├── vite.config.ts
│       └── package.json
├── packages/
│   └── shared/                     # Tipos + schemas Zod compartidos
│       └── src/
│           ├── schemas/            # User, Product, Appraisal, Subscription, etc.
│           └── types/              # Tipos derivados con z.infer
├── docs/
│   └── PROYECTO.md                 # Este documento
├── package.json
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── biome.json
└── README.md
```

---

> **Última actualización**: 2026-05-16
> **Mantenedor**: equipo PayLess
