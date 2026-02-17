# Scavenger Hunt App 🔍

Una aplicación móvil de Búsqueda del Tesoro construida con React Native y Expo. Los usuarios deben encontrar objetos específicos en el mundo real y capturar fotos o videos como evidencia.

## 🎯 Características

- ✅ Lista de tareas con progreso visual
- 📸 Captura de fotos con la cámara
- 🎥 Grabación de videos cortos (máximo 10 segundos)
- 👁️ Vista previa de evidencia antes de confirmar
- ✨ Interfaz profesional con iconos Ionicons
- 📱 Diseño responsive con tarjetas
- 🔐 Manejo completo de permisos de cámara

## 🛠️ Stack Tecnológico

- **React Native** con **Expo**
- **TypeScript** para type safety
- **React Navigation** para navegación entre pantallas
- **expo-camera** para captura de fotos/videos
- **expo-av** para reproducción de videos
- **@expo/vector-icons** (Ionicons) para iconografía

## 📋 Prerequisitos

- Node.js (v18 o superior)
- npm o yarn
- Expo CLI
- Expo Go app en tu dispositivo móvil (iOS/Android)

## 🚀 Instalación

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Iniciar el proyecto:**
   ```bash
   npm start
   ```

3. **Ejecutar en dispositivo:**
   - Escanea el código QR con la app **Expo Go** (Android)
   - En iOS, usa la app de Cámara para escanear el QR

   También puedes ejecutar en emuladores:
   ```bash
   npm run android  # Para Android
   npm run ios      # Para iOS
   ```

## 📱 Uso de la Aplicación

### Flujo Principal

1. **Lista de Tareas**
   - Visualiza todas las tareas pendientes y completadas
   - Barra de progreso muestra tu avance
   - Toca una tarjeta para iniciar la búsqueda

2. **Captura de Evidencia**
   - La cámara se abre automáticamente
   - Toma una foto tocando el botón azul 📸
   - O mantén presionado el botón rojo para grabar video 🎥
   - Cambia entre cámara frontal/trasera con el botón superior

3. **Vista Previa**
   - Revisa la foto o video capturado
   - Confirma si la evidencia es correcta
   - O retoma si necesitas intentar de nuevo

4. **Completar Tarea**
   - Al confirmar, la tarea se marca como completada ✅
   - Regresa automáticamente a la lista
   - La evidencia se muestra como miniatura

### Reglas de Oro

- ❌ **No hay input de texto** - Solo capturas visuales
- ✅ **Solo fotos y videos** son válidos como evidencia
- ⏱️ **Videos limitados a 10 segundos** para facilidad de uso

## 📁 Estructura del Proyecto

```
camara/
├── src/
│   ├── components/
│   │   └── TaskCard.tsx         # Componente de tarjeta de tarea
│   ├── screens/
│   │   ├── TaskListScreen.tsx   # Pantalla principal con lista
│   │   ├── CameraScreen.tsx     # Pantalla de captura
│   │   └── PreviewScreen.tsx    # Pantalla de vista previa
│   ├── types/
│   │   └── index.ts             # Definiciones TypeScript
│   └── data/
│       └── tasks.ts             # Tareas iniciales
├── App.tsx                       # Componente raíz con navegación
├── package.json
├── tsconfig.json
├── app.json                      # Configuración de Expo
└── babel.config.js
```

## 🎨 Personalización

### Agregar Nuevas Tareas

Edita el archivo `src/data/tasks.ts`:

```typescript
export const INITIAL_TASKS: Task[] = [
  {
    id: '9',
    title: 'Tu Nueva Tarea',
    description: 'Descripción de lo que buscar',
    completed: false,
  },
  // ... más tareas
];
```

### Cambiar Duración de Videos

En `src/screens/CameraScreen.tsx`, modifica:

```typescript
const video = await cameraRef.current.recordAsync({
  maxDuration: 15, // Cambia a los segundos deseados
});
```

### Personalizar Colores

Los colores principales se definen en los archivos de estilo:
- Azul primario: `#2196F3`
- Verde éxito: `#4CAF50`
- Rojo para video: `#F44336`

## 📱 Permisos Requeridos

La aplicación solicita automáticamente:

- **Cámara**: Para tomar fotos de los objetos
- **Micrófono**: Para grabar videos con audio (opcional según plataforma)

Los permisos se manejan de forma nativa en cada plataforma.

## 🐛 Solución de Problemas

### La cámara no funciona
- Verifica que hayas concedido permisos de cámara
- Reinicia la aplicación
- En iOS, revisa Configuración > Expo Go > Cámara

### Videos no se reproducen
- Asegúrate de que `expo-av` esté instalado correctamente
- Verifica que la grabación se completó sin errores

### Errores de TypeScript
```bash
npm install --save-dev @types/react @types/react-native
```

## 🔄 Próximas Mejoras

- [ ] Almacenamiento persistente (AsyncStorage)
- [ ] Compartir evidencia
- [ ] Filtros de cámara
- [ ] Categorías de tareas
- [ ] Modo multijugador
- [ ] Exportar resultados

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 👨‍💻 Desarrollo

Desarrollado como aplicación demo de React Native con Expo.

---

**¡Disfruta buscando tesoros! 🎉**
