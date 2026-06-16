# CRUD Seguro - Práctica SSDLC

Este repositorio contiene la implementación de un CRUD seguro utilizando Node.js, Express y Sequelize. Se han aplicado principios de Desarrollo Seguro de Software (SSDLC) en la fase de implementación.

## Controles de Seguridad Aplicados

| Endpoint | Método | Controles de Seguridad Aplicados |
| :--- | :--- | :--- |
| `/tasks` | **POST** | - **Validación:** Comprobación estricta de tipos, longitud y valores permitidos.<br>- **Saneamiento:** Uso de `.trim()` y `.escape()` (mitigación XSS).<br>- **Anti-Inyección:** Consultas parametrizadas mediante Sequelize.<br>- **Logging:** Registro de éxito/fallo sin exponer datos sensibles. |
| `/tasks` | **GET** | - **Logging:** Registro de acceso a la lectura general.<br>- **Control de Errores:** Manejo de excepciones genéricas sin exponer *stack traces*. |
| `/tasks/{id}` | **GET** | - **Validación de Identificador:** Uso obligatorio y validación estricta de formato **UUID**.<br>- **Logging:** Registro de recursos no encontrados y accesos exitosos. |
| `/tasks/{id}` | **DELETE** | - **Validación de Identificador:** Comprobación estricta de formato UUID antes de ejecutar la acción.<br>- **Logging:** Auditoría de eliminaciones e intentos fallidos. |
| **Globales** | **TODOS** | - **Límites de Payload:** Restricción de tamaño a 10kb (mitigación DoS).<br>- **Cabeceras HTTP Seguras:** Implementadas con `helmet`. |