# Arquitectura funcional

## Módulo 1: Panel Administrativo
- Login con JWT.
- CRUD de usuarios internos.
- Roles: `admin`, `operator`.

## Módulo 2: Gestión de Eventos y Turnos
- Creación de eventos con capacidad y duración por turno.
- Listado de eventos activos/históricos por estado.
- Métricas básicas en consulta de eventos.

## Módulo 3: Registro de Turnos
- Registro con nombre + teléfono.
- Reglas:
  - 1 turno por teléfono por evento.
  - No sobrepasar cupo máximo.
- Asignación automática de número de turno.
- Cálculo de hora estimada.
- Generación QR único por payload JSON.
- Envío automático por WhatsApp (mock o proveedor real).

## Módulo 4: Lector y Validación
- Interfaz de validación en frontend.
- Validación en tiempo real por payload QR.
- Estados soportados: `active`, `used`, `cancelled`.
- Registro de `validated_at` al consumir el turno.
