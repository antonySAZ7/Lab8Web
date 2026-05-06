#  Calculadora React

Aplicación de calculadora desarrollada con React, usando hooks personalizados, testing con Vitest y buenas prácticas de arquitectura.


## Funcionalidades

- Operaciones básicas:
  - Suma (+)
  - Resta (-)
  - Multiplicación (*)
  - División (/)
- Encadenamiento de operaciones (ej: `2 + 3 + 4`)
- Límite de 9 caracteres en el display
- Manejo de errores:
  - División por 0 → `ERROR`
  - Resultados negativos → `ERROR`
  - Overflow (> 999999999) → `ERROR`
- Estado bloqueado después de `ERROR`
- Soporte para múltiples `=` sin inconsistencias



## Features

- Operaciones básicas: suma, resta, multiplicación, división
- Manejo de errores:
  - División por 0 → `erro`
  - Resultados negativos → `error`
  - Overflow (> 999999999) → `error`
- Límite de 9 caracteres en display
- Encadenamiento de operaciones (ej: `2 + 3 + 4`)
- Estado bloqueado después de `errors`
- Soporte para múltiples `=` sin romper estado



## Arquitectura

El proyecto sigue una separación clara de responsabilidades:

- **hooks/**
  - `useCalculator` → lógica principal de la calculadora
- **utils/**
  - `operaciones` → funciones puras (fáciles de testear)
- **components/**
  - UI desacoplada (Display, Keypad, Button, Calculator)



## Testing

Se implementaron tests con **Vitest**:

- ✔️ Tests de funciones puras (`utils`)
- ✔️ Tests del hook (`useCalculator`)
- ✔️ Edge cases cubiertos:
  - división por 0
  - overflow
  - negativos
  - múltiples `=`
  - operador sin número previo
  - bloqueo en estado `ERROR`

Total: **24/24 tests pasando**



##  Instalación y uso

```bash
npm install
npm run dev