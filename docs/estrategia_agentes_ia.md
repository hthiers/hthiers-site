# Estrategia — Agentes de IA para procesos

**Fecha:** 2026-12-21
**Reemplaza el posicionamiento de:** [landing_page_automatizacion_IA.md](landing_page_automatizacion_IA.md) (que sigue vigente en tono, reglas de comunicación, funnel y métricas).
**Página:** https://thiers.cl/automatizacion-ia/ (misma URL; se reposicionó, no se creó una página nueva).

---

## 1. El cambio

| | Antes | Ahora |
|---|---|---|
| Producto | Automatización inteligente de documentos | **Agentes de IA que se inyectan en procesos** |
| Qué hace | Lee documentos, extrae datos y los lleva a un sistema | Se conecta a sistemas, correos, mensajes y documentos; **analiza, discierne e informa** lo que ocurre y avisa de lo que podría ocurrir |
| Valor | Menos digitación | **Enterarse a tiempo**: en minutos y no al cierre de mes, con el equipo decidiendo en vez de buscar información |
| Lectura de documentos | El producto, con demo | **El primer caso concreto** (la demo se retiró el 2026-12-21) |

La lectura de documentos no se abandona. Sigue siendo el ejemplo más fácil de entender. El cambio es que pasa a ser **una de las cosas que hace un agente**, no el servicio completo.

## 2. Propuesta de valor

> **Agentes de IA que entienden lo que ocurre en tus procesos.**
> Se conectan a tus sistemas, correos, mensajes y documentos. Analizan lo que está pasando, detectan a tiempo lo que podría salir mal y te informan en minutos, no al cierre de mes.

Idea que debe quedar en la cabeza del visitante:

> "La información para decidir ya existe en mi empresa, pero me entero tarde. Un agente puede leerla por mí y avisarme lo que importa."

## 3. Qué hace un agente (los cuatro verbos)

Es la columna vertebral del mensaje y aparece como sección propia en la landing:

1. **Lee** — correos, mensajes, documentos y registros de sistemas, a medida que llegan.
2. **Discierne** — separa lo rutinario de lo que requiere atención; clasifica, prioriza y aplica las reglas del negocio.
3. **Anticipa** — detecta señales tempranas (atrasos que se acumulan, montos fuera de rango, reclamos que se repiten) y avisa antes de que escalen.
4. **Informa** — envía alertas en el momento y resúmenes diarios, prepara respuestas y deja registro en el sistema.

## 4. Cómo se dice "lo que podría llegar a ocurrir" sin prometer de más

La regla del §22 del documento base sigue vigente: nada de "100 % automático", "cero errores" ni porcentajes inventados. Aplicado a los agentes:

| Sí | No |
|---|---|
| "Detecta señales tempranas y avisa antes de que escalen" | "Predice el futuro" / "Sabe lo que va a pasar" |
| "Te informa en minutos, no al cierre de mes" | "En tiempo real" (salvo que el proceso lo sea de verdad) |
| "Decide qué corresponde: registrar, alertar o derivar a una persona" | "Toma todas las decisiones por ti" |
| "Solo hace por su cuenta lo que tú definas" | "Reemplaza a tu equipo" |
| "No es un chatbot" | Explicaciones sobre modelos, LLMs o tecnología |

La FAQ "¿Puede anticipar lo que va a pasar?" responde esto de frente: no adivina, detecta señales en los datos, y mejora con más historia.

## 5. Control humano: el principal miedo con los agentes

Un agente que "actúa" genera desconfianza. La respuesta debe estar siempre a mano:

- Antes de implementar se acuerda **qué hace solo** (registrar, clasificar, alertar) y **qué pasa por una persona** (aprobar pagos, responder a clientes).
- **Todo queda registrado.**
- El plan de soporte mensual incluye **supervisión del agente** y ajuste de reglas y alertas.

## 6. Ejemplos por área (sección "¿Dónde puede trabajar un agente?")

- **Administración y finanzas:** facturas contra órdenes de compra, pagos y cobranzas atrasadas, gastos fuera de lo habitual, conciliación.
- **Ventas y atención:** correos y mensajes clasificados, solicitudes extraídas y derivadas, respuestas preparadas, clientes con señales de riesgo.
- **Operaciones y logística:** seguimiento de pedidos y despachos, guías cruzadas con pedidos, avisos de atraso o quiebre.
- **Gerencia:** resumen diario de lo que ocurrió, qué requiere una decisión hoy, indicadores que se desvían.

## 7. Oferta

Mismos montos, planes renombrados. Los precios siguen escritos a mano en **tres lugares** de la landing (tarjetas, FAQ "¿Cuánto cuesta?" y `offers` del JSON-LD).

| Plan | Precio (neto) | Antes se llamaba |
|---|---|---|
| Diagnóstico | Gratis | Diagnóstico |
| Agente para un proceso | Desde $590.000 | Automatización Básica |
| Agente integrado | Desde $990.000 | Automatización Integrada |
| Monitoreo y Soporte | Desde $180.000/mes | Monitoreo y Soporte |

El diagnóstico gratuito se amplía: "Cuéntanos un proceso **o** mándanos 20 de tus documentos reales". La oferta de los 20 documentos (plan de septiembre §2.2) se mantiene como la puerta de entrada más verificable.

## 8. Atribución

Los textos pre-cargados de WhatsApp cambiaron, pero **los valores `(ref: ...)` y `data-ev-loc` se mantuvieron** (`topbar`, `hero`, `precio-diagnostico`, `precio-basica`, `precio-integrada`, `precio-mantencion`, `cierre`), para que las conversaciones de antes y después del cambio sean comparables.

## 9. Riesgo y cómo se mitiga

El plan de septiembre (§2.1) advierte que un mensaje amplio hace que nadie se sienta aludido. "Agentes para procesos" es más amplio que "lectura de facturas". Mitigaciones:

- El hero y el problema hablan de un dolor concreto y reconocible: **enterarse tarde**.
- El ejemplo de facturas sigue en la página como caso tangible. La demo de documentos se retiró (reforzaba el mensaje anterior); en su lugar la página usa ilustraciones animadas de agentes y una línea de tiempo "sin agente / con agente".
- Cuando exista un primer caso real de agente fuera de documentos (correos, cobranza, despachos), debe reemplazar o acompañar al ejemplo de facturas.
- La página vertical (§5.4 del plan) sigue siendo válida: un vertical con un agente concreto ("un agente que vigila tu cobranza") convierte mejor que la página general.

## 10. Pendientes

- [ ] **Imagen para redes** (`public/automatizacion-ia/og-automatizacion.png`): todavía dice "Automatización inteligente de documentos" y usa el estilo oscuro anterior. Rehacerla con el mensaje de agentes y el design system actual.
- [ ] Prueba del nuevo mensaje: sin demo, la página no tiene evidencia de funcionamiento. Opciones: un caso real, o una demo de agente sobre una bandeja de correos o mensajes que clasifica, resume y alerta.
- [ ] Revisar keywords SEO: sumar "agentes de IA para empresas", "agentes de IA Chile", "monitoreo de procesos con IA" sin perder "automatización con IA".
