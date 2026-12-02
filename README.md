[ANGULAR_BADGE]: https://img.shields.io/badge/Angular-22-red?style=for-the-badge&logo=angular&logoColor=white

<h1 align="center" style="font-weight: bold;">My Daily Tasks 💻</h1>

![angular][ANGULAR_BADGE]

<details open="open">
<summary>Sumário</summary>

- [🚀 Getting started](#started)
  - [Prerequisites](#prerequisites)
  - [Cloning](#cloning)
  - [Starting](#starting)
- [📍 Features](#features)
  - [Kanban Board](#kanban-board)
  - [Create Task](#create-task)
  - [Task Details](#task-details)
- [🤝 Collaborators](#colab)
- [📫 Contribute](#contribute)

</details>

<h2 id="started">🚀 Getting started</h2>

How to run the project locally.

<h3 id="prerequisites">Prerequisites</h3>

| Package | Verion | In Project |
|---|---|---|
| Angular | 22.3.0 | Framework Frontend; Components, Signals, DI e `ng serve` |
| Bootstrap | 6.0.0-alpha.2 | Styles and layout interface |

<h3 id="cloning">Cloning</h3>

```bash
git clone https://github.com/eduBortotowski/to_do_list_angular_webApp.git
cd to_do_list_angular_webApp
```

<h3 id="starting">Starting</h3>

```bash
npm install
npm start
```

URL running: `http://127.0.0.1:4200/`.


<h2 id="features">📍 Features</h2>

| Feature | Description |
|---|---|
| <kbd>Kanban Board</kbd> | Columns Pending, Executing e Finished — [details](#kanban-board) |
| <kbd>Create Task</kbd> | Modal for create new task — [details](#create-task) |
| <kbd>Task Details</kbd> | Modal with details and status change — [details](#task-details) |

## <h3 id="kanban-board">Kanban Board</h3>

<img src="./public/print1.png" width="100%">

A board with three status columns. Tasks can be moved via drag-and-drop and are persisted in `localStorage` (`my-daily-tasks.tasks.v1`).

## <h3 id="create-task">Create Task</h3>

<img src="./public/print2.png" width="100%">

Opens the creation modal (button in the header). Fields: `title` (required, up to 120 characters) and `description` (optional, up to 2000 characters). New tasks are set to `pending` with a priority of `medium`.

<h3 id="task-details">Task Details</h3>

<img src="./public/print3.png" width="100%">

When you click on a task, the modal displays the title, description, priority, and time, and allows you to change the status between `pending`, `executing`, and `finished`.

**STATUS CHANGE**

<img src="./public/print4.png" width="100%">
<img src="./public/print5.png" width="100%">
<img src="./public/print6.png" width="100%">

<h2 id="colab">🤝 Collaborators</h2>

<table>
  <tr>
    <td align="center">
      <a href="https://github.com/eduBortotowski" title="Perfil de Eduardo Bortowski de Sousa no GitHub">
        <img src="https://github.com/eduBortotowski.png" width="100" alt="Foto de Eduardo Bortowski de Sousa no GitHub"/><br>
        <sub>
          <b>Eduardo Bortowski de Sousa</b>
        </sub>
      </a>
    </td>
  </tr>
</table>

<h2 id="contribute">📝 License</h2>

This app was created for personal use. No commercial license.
