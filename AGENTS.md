# Software Engineer - Professional Portfolio
This is my professional portfolio, built with Next.js and Tailwind CSS. It showcases my projects, skills, and experience as a software engineer.

## General view of my experience and knowledge

### Exploration & Discovery Technologies - FrontEnd development
**First part** - Grupo Femsa-Coca Cola
Desarrollo de aplicación web enfocado a dashboards para métricas de pedidos y entrega de productos de consumo (coca-cola), métricas de entrega, incidentes, tracking en tiempo semi real, y utilizado en varios países en Latinoamérica.

Tecnologías:
Framework Phoenix con Elixir con modelo MVC, y react como frontend utilizando webpack y código legacy, utilizando class components y function components.

Mis funciones
Corregir e identificar bugs en el código legacy en React, analizando parte del código de backend en elixir y consultas en base de datos, así como modificar credenciales para simular y corregir bugs.

Migración del proyecto de frontend de Webpack a Vite, actualizando librerías y separando el código en repositorios distintos, actualizando las formas de autenticación y comunicación con el banckend.

Creación de propuestas de nuevas features en la página web solicitadas por el cliente y mejora continua.

Rebranding de aplicación web estandarizando el código y mejorándolo en las nuevas versiones.

Comunicación contante con los distintos equipos de desarrollo, como lo son backends, data engenieer, data analyst y arquitectos (AWS)

Creación de MVPs utilizando tecnologias en AWS como cognito, IoT Core, S3, EC2, lambdas, etc…

Tomé el curso de AWS Cloud Practitioner.

**Second part** - Vemio

NextJS - Typescript - Supabase - Python - React Native

Entendimiento más profundo para creación de plataformas para empresas CPGs, Retail, Supply Chain, etc…

Creación de proyectos desde 0 trabajando junto con product owners, obteniendo entendimiento profundo de negocio, y con potenciales clientes entendiendo sus puntos de dolor y necesidades, y con eso crear interfaces intuitivas y enfocadas al caso de uso de cada cliente.

Investigación de software similares y documentación de este tipo de plataformas para crear un producto innovador que nos e encuentra en el mercado

Integration de la plataforma y dashboards con agentes de IA con langchain y generative UI, con funcionalidad tipo copilot para que el agente pueda guiar al usuario a través de las distintas páginas que se muestra.

Creación de módulos de Pronostico sobre la demanda, RGM para arquitectura de precios, Manejo de Promociones guiadas por gentes de IA, detección de oportunidades, KPIs, gráficas importantes y comparativas de las distintas métricas.

Integración de herramientas de IA en el flujo de trabajo, utilizando skills, contexto y convenciones de código para mejorar la calidad entregada junto con el agente, así como analizar el código generado asegurando la correcta implementación y buenas practicas en el software.

### Clupp - Front end development

Start Up de seguros a la medida para autos, motos, bicis, celulares, etc.

React - Material UI - Firebase - Google Cloud - ExpressJS

Creación de nuevos módulos para proyectos internos y externos.

Creation de módulo interno con API de Google para mostrar lugares con presencia publicitaría de Clupp.
Optimización de código, reduciendo el estado de carga de datos desde la base de datos hasta en un 80% al obtener información de firebase
Creation de una aplicación web para cotización de seguros, con tracking de usuarios y conocer como llegó a la página web e integración con sistemas de pago Stripe
Creation de un sistema de analisis de pólizas de seguro en PDF para extraer información y autollenar formularios internos utilizando APIs de terceros para extraer la información del PDF y obtener los datos con expresiones REGEX

### Rumbo - Herramienta interna de gestión de proyectos (full stack)

Aplicación de tableros y tareas creada desde 0 para reemplazar Monday.com en un equipo de 5-15 personas. En producción en rumbo.edgaropech.dev.

NextJS 16 (App Router) - Typescript - Tailwind 4 - shadcn/ui sobre Radix - Drizzle ORM sobre Postgres - Supabase (Auth + Storage) - dnd-kit - TanStack Table - Recharts - Resend - SDK de Claude - Sentry - Vercel.

Tableros kanban con arrastrar y soltar, asignación de personas y comentarios, con orden por rank fraccionario para no reescribir listas completas en cada movimiento.

Arquitectura multitenant con aislamiento estricto por organización: cada consulta se filtra por la membresía del usuario, con roles y jerarquía de empresas y subempresas.

Migración del histórico de Monday vía su API, con `source` + `external_id` en todo lo migrable para poder reimportar sin duplicar. Quince meses de histórico real: más de novecientas tareas y tres mil eventos.

Bitácora de eventos de solo escritura como fuente única de los reportes de tiempo: carga por persona, estado por tablero, tiempo de ciclo, permanencia por etapa y cumplimiento de fechas.

Resumen ejecutivo semanal automatizado: un cron de los lunes calcula las métricas exactas, el SDK de Claude redacta la narrativa a partir de esos números y el correo sale con Resend, con histórico consultable dentro de la aplicación.

Autenticación con Google y enlace de acceso por correo, acceso por invitación y dominios de correo admitidos.
