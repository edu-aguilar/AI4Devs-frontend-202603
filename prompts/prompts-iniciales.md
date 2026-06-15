## Prompt 1 - Context files generation

Actúa como un ingeniero de software para revisar todo el codebase y generar un fichero agents.md para el frontend y otro para el backend. Sigue los estándares definidos en https://agents.md/ Si tienes cualquier duda hazme las preguntas necesarias Además, genera un documento llamados endpoints.md donde describas todos los endpoints disponibles en el backend, sus parámetros de entrada y los modelos de respuesta, a modo de documentación para dejar los contratos por escrito.
redacta los ficheros de agents en inglés, referencia el markdown de los endpoints al agents.md de backend.

## Prompt 2 - SDD step 1: constitution

/speckit.constitution Create principles focused on code quality, testing standards, user experience consistency, and performance requirements. Read both frontend and backend agents.md files to get project context. Let me know if hou have some doubts before you take decissions.

## Prompt 3 - SDD step 2: specify

/speckit.specify We currently list the various positions required by the company. These are available on a ‘positions’ page, which displays a list of cards describing each available position. The page includes filters to search by text, deadline, status and responsible manager.

The aim is to build a new screen on which to view and manage the various candidates for a specific position. The URL for this new screen will be /positions/:id.

It has been decided that the interface will be Kanban-style, displaying candidates as cards in different columns representing the stages of the recruitment process, and allowing the stage a candidate is in to be updated simply by dragging their card between the different columns.

Some of the requirements are:

- The title of the selected position must be displayed at the top of the screen.
- Add an arrow to the left of the title to allow users to return to the list of positions.
- As many columns as there are stages in the process must be displayed.
- Each candidate’s card must be placed in the corresponding stage and must display their full name and average score.
- Mobile-first design techniques must be applied so that this new screen is functional on both mobile and desktop.

Check the ‘agents’ file in the backend project to view the available endpoints for obtaining the data required to implement the described functionality.

## Prompt 4- SDD step 3: clarify

/speckit.clarify

## Prompt 5- SDD step 4: plan

/speckit.plan

## Prompt 6- SDD step 5: tasks

/speckit.tasks

## Prompt 7- SDD step 6: implement

/speckit.implement
