# galaxya01

Machine port. What this one device does by itself.

- device: `galaxy-a01`
- kind: `galaxya01`
- level: part (it has no program or no keys of its own; a node carries it, runs its tests and signs for it)
- node requirements, as its port declares them: 1 program no, 2 keys no, 3 state no, 4 link no, 5 parts no, 6 carrying no, 7 view no
- game plug-in: browser, the full game, served by the device's own node and opened in a browser on it; screen 720x1520 touch, inputs touch; not built
- carried over `adb` (Android Debug Bridge over USB) by any machine with that link: `strix`, `mac`
- the machine that carries it needs: `adb (Android platform tools)`
- optional: the machine that carries it can run without it. Then nothing in this folder runs, its pair folders do not apply, and that machine still works by itself

## What is in it

- 15 tests in `idm.ports.machines.galaxya01.tests`: `phone.baseband`, `phone.battery`, `phone.camera`, `phone.clock`, `phone.cores`, `phone.display`, `phone.echo`, `phone.gpu`, `phone.id`, `phone.mem`, `phone.os`, `phone.sensors`, `phone.storage`, `phone.wlan`, `phone.work`

## Where its files are

- code: `core/idm/ports/machines/galaxya01/`
- tools: `adb.py`, `plan.py`
- parts list: `inventory/data/galaxy-a01.json`
- layout: `inventory/layout/galaxy-a01.json`
- datasheet: `inventory/pdf/galaxy-a01.pdf`
- drawings: `inventory/drawings/galaxy-a01-inside.svg`, `inventory/drawings/galaxy-a01-rear.svg`, `inventory/drawings/galaxy-a01.svg`

## What is missing

- sealing keys: none of its own, the machine that carries it holds them
- link: not built
- local view: none of its own, it shows on the view of the machine that carries it
- work (the jobs this machine does): not built
- helper: none, and it never gets one. It is part of the machine that carries it; that machine's helper covers it (`ports/helpers.md`)
- it does not run the Python node, its tests run in firmware and this folder only checks the answers
- node requirement 1 (program): nothing of IDM is installed on the phone; a node runs its tests over adb. Fix: install Python on the phone (for example Termux) and copy the node to it
- node requirement 2 (keys): it holds no IDM keys; the node that carries it signs for it. Fix: run the node on the phone
- node requirement 3 (state): it keeps no IDM state. Fix: run the node on the phone
- node requirement 4 (link): the node that carries it speaks for it. Fix: run the node on the phone and use its own Wi-Fi
- node requirement 5 (parts): its 15 tests are run from outside over adb, and none has run on a real phone yet. Fix: plug the phone in and run the tests
- node requirement 6 (carrying): it carries nothing. Fix: run the node on the phone first
- node requirement 7 (view): its game plug-in (browser, 720x1520 touch, touch) is not built; it has a browser but no node on the phone to serve the game. Fix: build the game plug-in for its 720x1520 touch screen and touch
