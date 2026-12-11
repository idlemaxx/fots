# Machine port template

A machine port is what one device does by itself.

1. Write the parts list: `inventory/data/<device>.json`. Each part names its test. Every file about the device (parts list, layout, drawings, datasheet) is named by the device id.
2. Copy this folder to `machines/<name>/`.
3. In `__init__.py` set the name, the device id from step 1, and a kind word (for example `linux`).
4. Put your tests in `tests/` and list them in `PROBES`. Shared tests (clock, CPU, memory, disk) come from `ports/kit/`.
5. In `keys.py` return where sealing keys live. The template keeps them in files. A tool used only for this device (for example a check a person answers) goes in this folder too, never in a shared folder.
6. Add your port to `PORTS` in `ports/__init__.py`. One line.
7. For a board: put the firmware in `firmware/<name>/`, set `serves=False`, and write `checks.py` in place of `tests/`.
7b. For a device that cannot make a ZK proof or reach a network: keep `helper.py` and fill it in, following `ports/helpers.md`. For any other machine, and for a chip that rides on another machine, delete `helper.py`.
8. For a chip or device that rides on another machine: set `carried_over` to the link it rides on, never to a machine's name (see `se051/`, `de10lite/`), and `carry_needs` to what the carrier must have installed. Every machine that lists that link in `links` can carry it. If the machine can run without it, also set `optional=True`: the machine must then find out by itself whether it is there and list it under `attached` only when it is.
8b. Answer the first six node requirements in `declares`: one row per requirement, `(number, yes or no, why, the step that fixes it)`. The seven are program, keys, state, link, parts, carrying, view (`docs/blueprint.en.md`, "Node requirements"). A device that runs the Python node sets `runs_python=True` and then checks the answers on itself. A board that keeps its own keys and talks through a node's bridge sets `bridged_over`.
8c. Say which game plug-in fits the device: `game=Game(kind, screen, inputs, built)`. `kind` is `browser` (the full game) or `screen` (a small game drawn for its own screen and buttons). Leave `game` out for a device nothing can be shown on. Requirement 7 is yes only when the plug-in is built.
9. Say what a person sees on the device, its local view: `view` is where the view lives and `view_kind` is what it is. A machine that runs the node uses MS (`view="ms-dashboard"`, `view_kind="ms"`). A board with a screen draws its own (`view_kind="screen"`), showing only what fits; it is never a copy of MS. A chip that rides on another machine has none.
10. Add a pair folder for each machine yours checks and each machine that checks yours: `ports/pairs/`.
11. Run `idm ports --write`. It writes this folder's `README.md` and says what is still missing.
