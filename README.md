# Taskly — Lista de Tareas Móvil

<div align="center">

![React Native](https://img.shields.io/badge/React%20Native-61DAFB?style=for-the-badge&logo=react&logoColor=white) ![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)

**App móvil de gestión de tareas con React Native + Expo: agregar, listar y eliminar con render optimizado**

*Desarrollado por **Daniel Colorado** · [@felipeco18](https://github.com/felipeco18)*

</div>

---

## 📌 Descripción

Aplicación móvil de tareas construida con React Native y Expo en TypeScript: agrega tareas validadas, listado eficiente con FlatList, eliminación por tarea y componentes tipados reutilizables. Compilable para Android, iOS y Web desde una sola base de código.

## ✨ Características

- Agregar tareas con validación de entrada
- Listado optimizado con FlatList
- Eliminación individual de tareas
- Componente `TaskItem` reutilizable y tipado
- Multiplataforma: Android, iOS y Web (Expo)

## 🛠️ Stack Tecnológico

| Capa | Tecnología |
|---|---|
| Framework | React Native + Expo |
| Lenguaje | TypeScript |
| UI | Componentes nativos + StyleSheet |

## 🏗️ Arquitectura

```
├── App.tsx               # estado global de tareas
├── components/TaskItem.tsx
└── assets/
```

## 📸 Capturas de Pantalla

### Pantalla inicial

![Pantalla inicial](docs/screenshots/01-inicio.png)

### Tareas agregadas

![Tareas agregadas](docs/screenshots/02-tareas-agregadas.png)

## 🚀 Ejecución Local

```bash
npm install
npx expo start        # escanea el QR con Expo Go
```

## 🔒 Seguridad

Este repositorio **no incluye credenciales, endpoints privados ni secretos**. Las variables sensibles se configuran mediante `.env` local a partir de `.env.example`.

## 👤 Autor

**Daniel Colorado** — Desarrollador Full Stack

- GitHub: [@felipeco18](https://github.com/felipeco18)

## 📄 Licencia

Todos los derechos reservados. Código publicado únicamente para evaluación de portafolio — ver [LICENSE](LICENSE). Para acceso a la versión completa o una demo, contacta al autor.
