# 🚀 Hackathon BISA - Registro de Postulantes

Esta es una aplicación web desarrollada con **Angular 17** para la gestión de postulaciones. Permite a los usuarios registrar sus datos personales, validar requisitos de edad y seleccionar proyectos destacados directamente desde la API de GitHub mediante una interfaz responsiva.

## 📋 Características y Reglas de Negocio
- **Validación de Edad:** Control personalizado que restringe el registro a personas menores de 30 años (Custom Validator).
- **Integración con GitHub API:** Búsqueda dinámica de repositorios públicos por nombre de usuario utilizando `HttpClient`.
- **Selección Limitada:** Lógica que permite seleccionar un máximo de 2 repositorios.
- **Diseño Responsivo:** Interfaz adaptativa construida con SCSS para celulares, tablets y escritorio.
- **Envío de Postulación:** Proceso interno que genera un resumen de datos y lo transfiere automáticamente a una nueva pestaña de Gmail para el envío final a `senauluquipas@gmail.com`.
- **Localización:** Selector de departamentos de Bolivia para el campo de expedición de documento de identidad.

## 🛠️ Stack Tecnológico
- **Framework:** Angular 17.3.0
- **Formularios:** Reactive Forms (Validaciones síncronas y personalizadas).
- **Estilos:** SCSS (Flexbox y CSS Grid).
- **Comunicación:** API REST de GitHub.

## ⚙️ Instrucciones para Ejecución Local

Siga estos pasos para levantar el proyecto en su entorno de desarrollo:

1. **Clonar el repositorio:**
   ```bash
   git clone [https://github.com/DevExploreDot/prueba-tecnica_bisa.git](https://github.com/DevExploreDot/prueba-tecnica_bisa.git)
   ```

2. **Entrar a la carpeta del proyecto:**
   ```bash
   cd prueba-tecnica_bisa
   ```


3. **Instalar dependencias:**
   Este comando descargará todas las librerías necesarias definidas en el package.json:
   ```bash
   npm install
   ```


4. **Iniciar la aplicación:**
   Ejecute el servidor de desarrollo de Angular:
   ```bash
   ng serve --o
   ```


5. **Acceder a la App:**
   Abra su navegador en la dirección http://localhost:4200/.
