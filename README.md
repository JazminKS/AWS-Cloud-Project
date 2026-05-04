# Static Web Application

## 📌 Descripción

Este proyecto consiste en el desarrollo y despliegue de una aplicación web estática utilizando servicios de Amazon Web Services (AWS), específicamente Amazon S3 como plataforma de hosting.

La aplicación permite a los usuarios ingresar su nombre y recibir un mensaje motivacional, simulando una interacción simple con lógica frontend.

## 🎯 Objetivo

Desarrollar una solución cloud básica para:

- Implementar una página web estática en AWS
- Comprender el funcionamiento de servicios cloud (S3)
- Integrar frontend con despliegue en la nube
- Simular una experiencia interactiva de usuario

## 🧠 Funcionalidad de la aplicación

La aplicación permite:

- Ingresar un nombre mediante un formulario
- Generar un mensaje motivacional personalizado
- Mostrar el mensaje en pantalla dinámicamente
- Visualizar un historial (muro de mensajes)

## 🛠️ Tecnologías utilizadas

- **AWS S3** → hosting de la web estática
- **HTML** → estructura de la página
- **CSS** → diseño e interfaz de usuario
- **JavaScript** → lógica de interacción
- **GitHub** → documentación del proyecto

## ☁️ Arquitectura del proyecto

El sistema sigue una arquitectura simple:

Usuario → Navegador → AWS S3 → Web estática

Se construyó una vista consolidada **(easy_loans_view)** para facilitar el análisis en Tableau.

## ⚙️ Desarrollo

1. Diseño frontend
   - Creación de interfaz con HTML y CSS
   - Diseño de formulario de entrada de datos
   - Implementación de botones de interacción
2. Lógica de la aplicación
   - Uso de JavaScript para capturar el nombre del usuario
   - Generación dinámica de mensajes
   - Manipulación del DOM para mostrar resultados
3. Despliegue en AWS
   - Creación de bucket en S3
   - Configuración de hosting estático
   - Subida de archivos (index.html, styles.css, script.js)
   - Configuración de permisos públicos

## 📈 Resultados

- Aplicación web funcional desplegada en la nube
- Interacción dinámica sin backend
- Comprensión de servicios cloud básicos

## 💡 Conclusiones

Este proyecto permitió comprender el proceso de despliegue de aplicaciones en la nube utilizando AWS.

Se validó que es posible construir soluciones simples y funcionales utilizando arquitectura serverless básica.

## 🚀 Posibles mejoras

- Integración con AWS Lambda para lógica backend
- Uso de API Gateway para comunicación frontend-backend
- Almacenamiento de mensajes en base de datos (DynamoDB)
- Implementación de autenticación de usuarios

## Visualizacion

A continuación, se muestra una aplicación web estática desplegada:

![🌐 Web desplegada](IMAGENES/Web_Despedida.png)