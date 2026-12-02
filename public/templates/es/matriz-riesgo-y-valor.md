# Matriz de Riesgo y Valor para Elegir Proyectos Piloto Seguros

> **Cómo usar esta hoja de trabajo:** Haga este ejercicio de 45 minutos con su equipo para reducir una lista de ideas a **2 o 3 proyectos piloto seguros de Bajo Riesgo y Alto Valor**.
>
> **Regla #1 (El riesgo es una compuerta estricta, no un intercambio):** Nunca deje que un puntaje alto de Valor empuje una idea de Alto Riesgo hacia un piloto manejado por el departamento. Si una idea falla **un solo control** del Paso 1, sale de inmediato del alcance de pilotos locales.
>
> **Aviso importante:** Esta matriz es una herramienta práctica de planificación operativa, no asesoría legal ni regulatoria. Siempre rigen las leyes de registros públicos (FOIA / transparencia), los convenios sindicales, las normas HIPAA, FERPA o CJIS, las políticas de seguridad de TI y las ordenanzas locales sobre IA. Toda propuesta del Cuadrante 3 debe pasar formalmente por TI, Asesoría Legal y Compras.

---

## Datos del Proyecto Candidato

| Campo | Detalles |
| --- | --- |
| **Departamento / Equipo** | `[Nombre del Departamento]` |
| **Facilitador y Fecha** | `[Nombre del Gerente, Fecha: AAAA-MM-DD]` |
| **Contacto de TI Consultado** | `[Contacto de TI: Nombre y Correo]` |
| **Nombre del Caso de Uso y Responsable** | `[Nombre breve de la tarea / Persona responsable]` |
| **Problema o Cuello de Botella Actual** | `[¿Qué resulta lento, tedioso o repetitivo hoy?]` |
| **Frecuencia y Esfuerzo Base** | `[Por ejemplo: Semanal entre 5 personas; hoy toma unas 3 horas por ciclo]` |

---

## Paso 1: Filtro Estricto de 5 Controles de Riesgo (Completar ANTES de Evaluar el Valor)

Responda cada punto con total honestidad. **Los 5 deben ser SÍ** para calificar como **BAJO RIESGO**. Si **aunque sea 1 es NO**, deténgase aquí y marque **ALTO RIESGO**.

- [ ] **1. Control de Sensibilidad de Datos:** ¿Usa únicamente **datos Verdes (públicos, no sensibles o ficticios)**, o datos Amarillos autorizados expresamente por TI? *(Cualquier dato personal identificable / PII, SSN, salud/HIPAA, estudiantes/FERPA, RR. HH./disciplina, finanzas/impuestos, confidencialidad legal o infraestructura OT/SCADA = ALTO RIESGO automático.)*
- [ ] **2. Control de Impacto en Personas:** ¿Se mantiene totalmente alejado de tomar o automatizar decisiones que afecten **contratación, salario, disciplina, elegibilidad, beneficios, facturación, multas, sanciones o seguridad física**? *(Si toca cualquiera de estos temas = ALTO RIESGO automático / Alto Total para piloto local.)*
- [ ] **3. Control de Verificación del Resultado:** ¿Puede una persona con experiencia verificar la exactitud contra una fuente confiable en **5 a 10 minutos o menos**? *(Si los errores son difíciles de detectar = ALTO RIESGO.)*
- [ ] **4. Control de Reversibilidad:** Si un error pasara inadvertido en la revisión, ¿podríamos corregirlo fácilmente con un impacto público, legal o financiero mínimo? *(Si el daño es difícil de deshacer = ALTO RIESGO.)*
- [ ] **5. Control de Herramienta Aprobada:** ¿Puede ejecutarse dentro de nuestra **herramienta empresarial de IA ya aprobada por TI**, sin integraciones a medida, complementos externos ni exportaciones no autorizadas? *(Si requiere software nuevo o conexiones con sistemas en vivo = escalar a TI.)*

**Resultado del Filtro de Riesgo (Paso 1):**
- [ ] **BAJO RIESGO** *(Los 5 puntos marcados SÍ -> continuar al Paso 2)*
- [ ] **ALTO RIESGO** *(1 o más puntos sin marcar -> NUNCA ejecutar como piloto local del equipo; ubicar en C3 Gobernanza Formal de TI o C4 Alto Total)*

---

## Paso 2: Evaluación de Valor y Viabilidad (Escala de 1 a 5 por Criterio)

| Criterio | 1 (Bajo) | 3 (Moderado) | 5 (Alto) | Puntaje (1 a 5) |
| --- | --- | --- | --- | --- |
| **Horas Recurrentes Recuperadas** | Tarea ocasional única | Alivio mensual para 1 o 2 personas | Alivio semanal para varias personas | `[ ]` |
| **Calidad del Servicio o Alivio de Pendientes** | Mejora estética menor | Borradores notablemente más claros | Mejora real del servicio o reducción clara de rezago | `[ ]` |
| **Disposición y Entusiasmo del Equipo** | Nadie lo pidió | Curiosidad moderada | El personal pide apoyo para quitar esta carga repetitiva | `[ ]` |
| **PUNTAJE TOTAL DE VALOR (Máximo 15)** | | | | **`[ / 15 ]`** |

**Clasificación de Valor (Paso 2):**
- [ ] **ALTO VALOR** *(10 a 15 puntos)*
- [ ] **BAJO VALOR** *(3 a 9 puntos)*

---

## Paso 3: Matriz 2x2 y Regla de Acción

| Cuadrante | Coordenadas | Regla de acción | Ejemplos típicos |
| --- | --- | --- | --- |
| **C1: Zona Ideal** | **Bajo Riesgo / Alto Valor** | **EMPEZAR AQUÍ** (Aprobar piloto departamental de 30 días usando datos públicos o ficticios en herramienta aprobada + revisión humana) | Reescribir avisos públicos en lenguaje claro; resumir paquetes de juntas públicas verificando citas; primeros borradores de procedimientos internos con manuales no sensibles; preguntas frecuentes internas sobre reglamentos publicados. |
| **C2: Práctica de Laboratorio** | **Bajo Riesgo / Bajo Valor** | **SOLO PRÁCTICA RÁPIDA** (Útil para talleres de 15 minutos; no invertir como proyecto formal) | Lluvia de ideas para títulos de boletines; esquema puntual de una presentación; practicar fórmulas en hojas de cálculo con datos ficticios. |
| **C3: Gobernanza Formal** | **Alto Riesgo / Alto Valor** | **SOLO LIDERADO POR TI** (Enviar solicitud formal a TI, Asesoría Legal, Seguridad y Compras) | Preselección de permisos o subvenciones con expedientes de solicitantes; chats públicos de orientación; búsqueda en expedientes restringidos; analítica predictiva de servicios públicos (siempre aislada de OT/SCADA). |
| **C4: Alto Total** | **Alto Riesgo / Bajo Valor** *(o Impacto Inaceptable)* | **NO HACER** (Documentar y descartar de inmediato) | Calificación automatizada de contratación o disciplina; cortes automáticos de beneficios o multas; pegar datos personales (PII) en cuentas gratuitas; conectar IA no evaluada a pagos o infraestructura OT/SCADA. |

**Decisión para este caso de uso:** `[ ] C1 Piloto de 30 días` | `[ ] C2 Solo Práctica` | `[ ] C3 Escalar a TI` | `[ ] C4 Alto Total`

---

## Paso 4: Tarjeta de Control para Piloto de 30 Días (Llenar SOLO para Ganadores de C1)

| Elemento de control | Compromiso del equipo |
| --- | --- |
| **Herramienta Aprobada y Nivel de Datos** | `[Nombre de la Herramienta]` / `[Solo Verde (público o ficticio) o Amarillo autorizado por TI]` |
| **Revisor Humano Asignado (Responsable de Calidad)** | `[Nombre de una sola persona responsable de revisar los resultados]` |
| **Lista de Verificación Obligatoria** | 1. `[Verificar todas las fechas, cifras y citas normativas contra el documento oficial]`<br>2. `[Confirmar tono claro, accesible y cero datos inventados]`<br>3. `[Incluir aviso de transparencia institucional si sale al público]` |
| **Línea Base (Antes de la IA)** | `[Por ejemplo: Redactar y dar formato al aviso tomaba 4 días hábiles / 3 horas de trabajo]` |
| **Meta Saludable a 30 Días (Sin cuotas de consultas)** | `[Por ejemplo: Reducir la entrega a 1 día con 5% o menos de retrabajo y cero incidentes de datos]` |
| **Separación entre Capacidad y Ahorro Real** | **Tiempo recuperado:** `[En qué se reinvierte: revisión cuidadosa, alivio de pendientes, atención directa]`<br>**Ahorro directo en presupuesto (solo si baja una factura o tiempo extra real):** `[No se espera ahorro directo / o partida específica]` |
| **Fecha de Revisión a 30 Días y Decisión** | `[Fecha: AAAA-MM-DD]` -> `[ ] Mantener y Estandarizar` / `[ ] Ajustar Lista` / `[ ] Detener` |
