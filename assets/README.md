# Assets Directory

Esta carpeta contiene los assets de la aplicación.

## ⚠️ Nota Importante

**Los assets de imágenes NO son necesarios para desarrollo con Expo Go.**
La app funciona perfectamente sin ellos. Solo son requeridos para builds de producción.

## Assets Requeridos (para producción)

- `icon.png` - Ícono de la aplicación (1024x1024 px)
- `splash.png` - Pantalla de inicio (1284x2778 px)
- `adaptive-icon.png` - Ícono adaptativo para Android (1024x1024 px)
- `favicon.png` - Favicon para web (48x48 px)

## Generar Assets Rápidamente

### Opción 1: Usar una imagen existente
```bash
# Coloca una imagen PNG de 1024x1024 como icon.png
# Expo puede generar el resto automáticamente
```

### Opción 2: Usar assets por defecto de Expo
```bash
# Descarga assets por defecto
npx expo install expo-asset
```

### Opción 3: Crear assets simples online
Visita: https://www.figma.com o https://www.canva.com
- Crea un cuadrado de 1024x1024
- Agrega un ícono de cámara o búsqueda
- Exporta como PNG

## Para Desarrollo

Simplemente ejecuta:
```bash
npm start
```

Los warnings de assets faltantes no afectan la funcionalidad en Expo Go.

