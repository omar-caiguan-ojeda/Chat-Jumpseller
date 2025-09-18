# Configuración del Proyecto Shop-AI

## Variables de Entorno Requeridas

Crea un archivo `.env.local` en la raíz del proyecto con las siguientes variables:

```bash
# OpenAI Configuration
OPENAI_API_KEY=tu_openai_api_key_aqui

# Jumpseller Configuration
JUMPSELLER_API_LOGIN=tu_usuario_jumpseller
JUMPSELLER_AUTH_TOKEN=tu_token_jumpseller
JUMPSELLER_STORE_URL=https://tu-tienda.jumpseller.com
# O solo: JUMPSELLER_STORE_URL=tu-tienda.jumpseller.com
```

## Cómo Obtener las Credenciales

### OpenAI API Key
1. Ve a [OpenAI Platform](https://platform.openai.com/api-keys)
2. Crea una nueva API key
3. Copia la key y pégala en `OPENAI_API_KEY`

### Jumpseller Credentials
1. Inicia sesión en tu panel de Jumpseller
2. Ve a **Configuración** > **API**
3. Copia tu **Usuario API** y **Token de Autenticación**
4. Tu URL de tienda es: `https://tu-tienda.jumpseller.com`

## Solución de Problemas

### Error de Timeout con Jumpseller
- Verifica que tu URL de Jumpseller sea correcta
- Asegúrate de que tu tienda esté activa
- Verifica que las credenciales API sean válidas
- El sistema ahora incluye productos de ejemplo como fallback

### Error de Google Fonts
- Los errores de fuentes no afectan la funcionalidad
- Se usan fuentes del sistema como fallback
- Verifica tu conexión a internet

### Error de OpenAI
- Verifica que tu API key sea válida
- Asegúrate de tener créditos en tu cuenta OpenAI
- Verifica que no hayas excedido los límites de rate

## Comandos de Desarrollo

```bash
# Instalar dependencias
pnpm install

# Ejecutar en modo desarrollo
pnpm dev

# Construir para producción
pnpm build

# Ejecutar en producción
pnpm start
```

## Estructura del Proyecto

```
shop-ai/
├── app/
│   ├── api/chat/route.ts      # API endpoint del chat
│   ├── component/chat.tsx     # Componente de chat
│   ├── lib/jumpseller.ts      # Integración con Jumpseller
│   ├── layout.tsx             # Layout principal
│   └── page.tsx               # Página principal
├── .env.local                 # Variables de entorno (crear)
└── package.json               # Dependencias
```
