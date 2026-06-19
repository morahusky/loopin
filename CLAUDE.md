# Loopin — Steering file para Claude Code

## Qué es este proyecto

Loopin es un marketplace C2C de moda sostenible para móvil. Concepto similar a Too Good To Go pero para ropa: los vendedores publican prendas y lotes, los compradores los descubren por geolocalización.

**Fase actual:** prototipo frontend sin backend. Todo funciona con mock data local. No hay llamadas reales a APIs externas todavía.

---

## Stack técnico

| Pieza         | Tecnología                                |
| ------------- | ----------------------------------------- |
| Framework     | React Native + Expo SDK                   |
| Navegación    | React Navigation v6 (Stack + Bottom Tabs) |
| Estilos       | StyleSheet nativo de React Native         |
| Iconos        | @expo/vector-icons                        |
| Mapa          | react-native-maps (compatible con Expo Go en dev) |
| Estado global | Zustand                                   |
| Fuentes       | DM Sans (@expo-google-fonts/dm-sans)      |
| Mock data     | JSON local en src/data/                   |

---

## Design system

### Colores

```ts
export const colors = {
  greenDeep: "#1a3d35",
  greenMid: "#2d6a5a",
  greenBrand: "#3d8b72",
  greenLight: "#6ab99e",
  greenPale: "#e8f5f0",
  greenWash: "#f2faf6",
  sand: "#f7f4ef",
  text: "#1a1f1c",
  textMuted: "#6b7a72",
  border: "#d4e6dc",
  white: "#ffffff",
};
```

### Tipografía

- **Display / Logo:** DM Sans italic, weight 300
- **Títulos:** DM Sans, weight 600
- **Cuerpo:** DM Sans, weight 400
- **Precios / datos:** DM Sans, weight 600 (`typography.price`)

> Nota (Fase 8): se decidió **no** usar DM Mono. La identidad de Loopin es suave
> y orgánica; una tipografía monoespaciada para precios chocaría con esa estética
> y añadiría peso de fuente sin beneficio real. Los precios y datos numéricos se
> resaltan con DM Sans SemiBold (`typography.price`), que ya les da jerarquía
> propia. Toda la tipografía vive en `src/theme/typography.ts`.

### Espaciado

Múltiplos de 4: 4, 8, 12, 16, 20, 24, 32, 48

### Bordes

- Border radius estándar: 10px
- Botones primarios: 100px (completamente redondeados)
- Cards: 12px

---

## Referencia visual

Los mockups de diseño están en la carpeta `/mockups/` del proyecto:

- `mockup-overview.jpg` — Vista general de todas las pantallas

Úsalos como referencia fiel para layout, espaciado, componentes y jerarquía visual. El diseño es limpio, minimalista y sostenible — verde como color dominante, fondos arena, tipografía ligera.

---

## Estructura de carpetas

```
loopin/
├── CLAUDE.md
├── mockups/
│   └── mockup-overview.jpg
├── app.json
├── App.tsx
└── src/
    ├── data/
    │   ├── products.ts
    │   ├── users.ts
    │   ├── orders.ts
    │   └── messages.ts
    ├── theme/
    │   ├── colors.ts
    │   ├── typography.ts
    │   └── spacing.ts
    ├── store/                  # Zustand (sesión, app, usuario, mensajes)
    │   ├── useSessionStore.ts
    │   ├── useAppStore.ts
    │   ├── useUserStore.ts
    │   └── useMessagesStore.ts
    ├── components/
    │   ├── ProductCard.tsx
    │   ├── FeedCard.tsx
    │   ├── Avatar.tsx
    │   ├── Badge.tsx
    │   ├── Button.tsx
    │   ├── Input.tsx
    │   ├── BottomTabBar.tsx
    │   ├── ScreenHeader.tsx    # Cabecera única (atrás + título + acción)
    │   ├── StatusBadge.tsx     # Badge de estado de pedido
    │   ├── EmptyState.tsx      # Estado vacío (icono + título + texto)
    │   ├── Toast.tsx           # Aviso flotante reutilizable
    │   ├── NetworkImage.tsx    # Imagen de red con placeholder + fallback
    │   └── MapPin.tsx          # Pin animado del mapa
    ├── navigation/
    │   ├── RootNavigator.tsx
    │   └── BuyerTabs.tsx
    └── screens/
        ├── auth/
        │   ├── LoginScreen.tsx
        │   ├── LoginFormScreen.tsx
        │   └── RegisterScreen.tsx
        ├── buyer/
        │   ├── FeedScreen.tsx
        │   ├── ExploreScreen.tsx
        │   ├── MapScreen.tsx
        │   ├── ProductDetailScreen.tsx
        │   ├── CartScreen.tsx
        │   ├── ProfileScreen.tsx
        │   ├── FavoritesScreen.tsx
        │   ├── OrdersScreen.tsx
        │   ├── WalletScreen.tsx
        │   ├── AlertsScreen.tsx
        │   ├── AddressesScreen.tsx
        │   └── EditProfileScreen.tsx
        ├── messages/
        │   ├── MessagesListScreen.tsx
        │   └── ChatScreen.tsx
        └── seller/
            ├── sellerData.ts
            ├── SellerDashboardScreen.tsx
            ├── SellerProductsScreen.tsx
            ├── SellerOrdersScreen.tsx
            ├── SellerWalletScreen.tsx
            ├── SellerStatsScreen.tsx
            └── SellerSettingsScreen.tsx
```

---

## Mock data

Toda la data vive en `src/data/`. No hay fetch real a ningún servidor.

### Productos (`products.ts`)

Mínimo 10 productos con: id, nombre, precio, precioOriginal, descuento, talla, categoria, tags, descripcion, stock, imagenes[], vendedorId, ciudad.

### Usuarios (`users.ts`)

Mínimo 5 usuarios con: id, nombre, handle, avatar, ciudad, rol (buyer/seller), impacto (nº productos salvados), valoracion.

### Pedidos (`orders.ts`)

Mínimo 5 pedidos con: id, productoId, compradorId, vendedorId, estado, fecha, total.

### Mensajes (`messages.ts`)

Mínimo 3 conversaciones con arrays de mensajes, timestamps y participantes.

---

## Navegación

### Comprador y vendedor son cuentas distintas

Comprador (particular) y vendedor (tienda) son **cuentas separadas**, no roles de un mismo usuario. El comprador **no** vende; hacerse vendedor es un alta de negocio explícita. La sesión (`src/store/useSessionStore.ts`) guarda el rol con el que se entra y **el navegador `App` aterriza directamente** en las pestañas del comprador o en el panel de vendedor según ese rol:

- En **Login** (`LoginFormScreen`) hay un selector Comprador / Tienda.
- En **Registro** (`RegisterScreen`) el rol elegido en las tarjetas fija la sesión.
- El vendedor **no** pasa por las pestañas del comprador; cierra sesión con el helper `logout()` (vuelve a Login reseteando el stack raíz).

> Visión de producto: a largo plazo la gestión seria de la tienda vivirá en una **web** aparte (modelo Too Good To Go: app de consumidor + panel de comercio). El panel móvil de vendedor es un companion.

### Flujo comprador (Bottom Tabs)

```
Inicio (Feed) → Para ti / Cerca de ti / Oportunidades
Explora → Categorías + Búsqueda
Mapa (Botón central) → acceso directo al mapa de tiendas cercanas
Mensajes → Lista conversaciones → Chat individual
Perfil → Datos, Favoritos, Pedidos, Cartera, Alertas, Direcciones, Editar perfil
```

(El comprador no tiene acceso a "Mi tienda": vender es una cuenta de vendedor distinta.)

### Flujo vendedor

Es una **cuenta propia**: al iniciar sesión como Tienda, la app aterriza directamente en **SellerDashboard** (no se llega desde el perfil del comprador). Diseñado para móvil (no drawer lateral, que era el patrón del mockup web pendiente): un panel vertical con tarjeta de identidad, stats reales, acción "Subir producto", una lista navegable de secciones y cierre de sesión en la cabecera. Cada sección es su propia pantalla:

- **Mis productos** (SellerProducts) — tabs Activos/Vendidos sobre los productos del vendedor.
- **Pedidos** (SellerOrders) — ventas del vendedor con comprador, estado y total.
- **Cartera** (SellerWallet) — saldo y movimientos derivados de las ventas.
- **Estadísticas** (SellerStats) — gráfica de ventas por mes + métricas e impacto.
- **Configuración** (SellerSettings) — preferencias de notificaciones y modo vacaciones.

El vendedor activo del prototipo se define en `src/screens/seller/sellerData.ts` (`SELLER_ID = 'u2'`).

---

## Reglas de desarrollo

1. **Sin backend.** No uses fetch, axios ni llamadas a APIs externas. Todo viene de `src/data/`.
2. **Navegación real.** Todas las pantallas deben ser navegables, sin placeholders muertos.
3. **TypeScript estricto.** Define interfaces para todos los modelos de data.
4. **Un componente, una responsabilidad.** Si un componente supera 150 líneas, divídelo.
5. **Colores solo desde theme.** Nunca hardcodees un color hex fuera de `src/theme/colors.ts`.
6. **Safe areas.** Usa `SafeAreaView` o `useSafeAreaInsets` en todas las pantallas.
7. **Sin librerías innecesarias.** Antes de instalar algo, pregunta si se puede hacer con lo que ya hay.
8. **Commits por fase.** Al terminar cada fase, haz commit con mensaje descriptivo en español.

---

## Fases de desarrollo

- [x] **Fase 0** — Scaffold, navegación y design system ✓
- [x] **Fase 1** — Autenticación (Login + Registro) ✓
- [x] **Fase 2** — Feed y Explorar ✓
- [x] **Fase 3** — Detalle de producto y Carrito ✓
- [x] **Fase 4** — Mapa de vendedores ✓
- [x] **Fase 5** — Mensajería C2C ✓
- [x] **Fase 6** — Perfil de usuario ✓
- [x] **Fase 7** — Panel de vendedor ✓
- [x] **Fase 8** — Pulido visual ✓

Actualiza este checklist al completar cada fase.

---

## Contexto de negocio

- **Modelo:** comisión por transacción (Stripe Connect en fase backend)
- **Usuario comprador:** busca moda sostenible a buen precio, cerca de su ubicación
- **Usuario vendedor:** tiendas pequeñas, diseñadores independientes, particulares con stock
- **Diferencial:** IA para clasificar prendas automáticamente (Claude API, en fase backend)
- **Mercado inicial:** España (Madrid, Barcelona)

## IMPORTANTE: No usar expo-router. Usar únicamente React Navigation v6.
