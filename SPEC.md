# ESPECIFICACIÓN TÉCNICA: DOCTOR PLAN - COTIZADOR DE SALUD

## 1. IDENTIFICACIÓN Y OBJETIVO

| Campo | Especificación |
| :--- | :--- |
| **Nombre del Sistema** | Doctor Plan |
| **Dominio** | Lead Generation y Asesoría de Planes de Salud (Chile) |
| **Tecnologías Frontend** | React, TypeScript, Tailwind CSS, Validaciones Regex |
| **Objetivo Principal** | Generar **Leads Validados** de alta calidad y canalizarlos a un asesor humano vía **WhatsApp** para optimizar la conversión. |
| **Métrica Crítica (KPI)** | Tasa de finalización del formulario y clic en CTA de WhatsApp. |

---

## 2. ARQUITECTURA DE COMPONENTES

El sistema se basa en una arquitectura modular orientada a la conversión:

| Módulo | Ruta de Archivo | Función Principal | Comportamiento Clave |
| :--- | :--- | :--- | :--- |
| **Core (Home)** | `src/pages/Home.tsx` | Contiene el formulario multi-paso, lógica de estado (`formData`, `currentStep`) y CTAs de conversión. | Lanza la función de validación antes de avanzar del Paso 1 al Paso 2. |
| **Validación** | `src/utils/validation.ts` | Implementa reglas de negocio geolocalizadas (Chile). | **`formatRut`**: Formatea el RUT en tiempo real. **`isValidRut`**: Valida el formato final (Ej: `12.345.678-9`). |
| **Asistente IA** | `src/components/AIChat.tsx` | Chatbot flotante (Z-index alto) de *engagement*. | Responde con una lógica de desvío de flujo (siempre redirige al formulario). Se inyecta en `App.tsx` para persistencia. |
| **Aplicación** | `src/App.tsx` | Enrutamiento principal (`wouter`). Monta el `Home`, el `AIChat` y el `Toaster` (para notificaciones de error). | Asegura que el `AIChat` esté siempre presente en la interfaz principal. |

---

## 3. LÓGICA DE NEGOCIO CRÍTICA (VALIDACIÓN CHILENA)

La validación es el motor de la calidad del Lead:

1.  **Formato de RUT (`formatRut`):**
    * **Acción:** Se aplica al evento `onChange` del campo RUT.
    * **Regla:** Limpia todos los caracteres excepto dígitos y 'K'/'k'. Inserta puntos y guion en el patrón `XX.XXX.XXX-X`.
2.  **Validación de RUT (`isValidRut`):**
    * **Acción:** Se ejecuta al hacer clic en "Siguiente Paso" (Paso 1).
    * **Regex Simple:** `/^[0-9]{1,2}\.[0-9]{3}\.[0-9]{3}-[0-9kK]$/` (Mínimo 8 caracteres, formato exacto).
3.  **Validación de Teléfono (`isValidPhone`):**
    * **Regla:** El número debe contener al menos 8 dígitos una vez eliminados los caracteres no numéricos.

---

## 4. FLUJO DE CONVERSIÓN (LEAD PIPELINE)

El sistema está diseñado para culminar en una única acción de conversión externa:

| Paso | Acción del Usuario | Requisito de Avance | Output de Conversión |
| :--- | :--- | :--- | :--- |
| **Fase 1: Datos** | Completa Nombre, RUT, Edad, Email, Teléfono, Isapre Actual. | Todos los campos válidos (RUT, Teléfono y Email aprobados por `validation.ts`). | N/A |
| **Fase 2: Preferencias** | Completa Región, Ingresos y Cargas. | Avance desde la Fase 1 completado. | N/A |
| **Fase Final** | Clic en **"Contactar Asesor por WhatsApp"**. | Datos válidos de Fase 1. | Abre `https://wa.me/` con un `?text=` que contiene el **payload completo** de la cotización (`formData` serializado en un mensaje legible). |

---

## 5. PROPUESTA DE VALOR TECNOLÓGICO

El valor del sistema para el negocio reside en la **Eficiencia del Lead**.

* **Diferenciador:** Minimiza el tiempo entre la intención del usuario y la recepción del Lead validado por parte del asesor.
* **Ahorro de Recurso Humano:** Al enviar el Lead por WhatsApp con todos los campos pre-llenados, se elimina la necesidad de que el asesor solicite información adicional o corrija errores de formato de RUT/Teléfono.
* **Estrategia de IA:** Uso del chatbot como un elemento de *fronting* para generar confianza y captar la atención, delegando el proceso de *matchmaking* complejo (la cotización) al expertise humano asistido por un Lead de calidad.
