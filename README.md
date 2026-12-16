# Phantom English

App web para preparar un examen de nivel de inglés (A1 a B2), pensada para hispanohablantes del Perú. HTML, CSS y JavaScript sin dependencias.

- 10 bloques con 53 lecciones, vocabulario, diálogos, lecturas y 215 preguntas de examen escritas, además de listening
- Diagnóstico, simulacro cronometrado y repaso de errores
- Pronunciación con reconocimiento de voz y voces del navegador (mejor en Microsoft Edge)
- Tutor conversacional opcional con la API de Claude, usando tu propia clave

## Uso

```
python -m http.server 8095 --bind 127.0.0.1
```

Abre http://localhost:8095

## Aviso

Es material de práctica propio. No es un material oficial de ninguna universidad y el formato del simulacro no reproduce un examen real.

La clave de API se guarda solo en el `localStorage` de tu navegador. No la incluyas en el código.
