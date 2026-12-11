# de10lite

Machine port. What this one device does by itself.

- device: `de10-lite`
- kind: `de10lite`
- level: part (it has no program or no keys of its own; a node carries it, runs its tests and signs for it)
- node requirements, as its port declares them: 1 program no, 2 keys no, 3 state no, 4 link no, 5 parts yes, 6 carrying no, 7 view no
- game plug-in: none, nothing on it can show a game
- carried over `usb-blaster` (the DE10-Lite's USB-Blaster JTAG cable, driven through libusb) by any machine with that link: `strix`, `mac`
- the machine that carries it needs: `libusb-1.0 built for the same processor as the node's python3`
- optional: the machine that carries it can run without it. Then nothing in this folder runs, its pair folders do not apply, and that machine still works by itself

## What is in it

- 15 tests in `idm.ports.machines.de10lite.tests`: `fpga.accel`, `fpga.digits`, `fpga.echo`, `fpga.id`, `fpga.keys`, `fpga.leds`, `fpga.mult`, `fpga.osc`, `fpga.pll`, `fpga.ram`, `fpga.sdram`, `fpga.switches`, `fpga.tilt`, `fpga.version`, `fpga.work`
- firmware: `firmware/de10lite/`

## Where its files are

- code: `core/idm/ports/machines/de10lite/`
- tools: `jtag.py`, `judge.py`, `plan.py`
- parts list: `inventory/data/de10-lite.json`
- layout: `inventory/layout/de10-lite.json`
- datasheet: `inventory/pdf/de10-lite.pdf`
- drawings: `inventory/drawings/de10-lite.svg`
- firmware: `firmware/de10lite/`

## What is missing

- sealing keys: none of its own, the machine that carries it holds them
- link: not built
- local view: none of its own, it shows on the view of the machine that carries it
- work (the jobs this machine does): not built
- helper: none, and it never gets one. It is part of the machine that carries it; that machine's helper covers it (`ports/helpers.md`)
- it does not run the Python node, its tests run in firmware and this folder only checks the answers
- node requirement 1 (program): its design is loaded by the node that carries it and is gone at power off. Fix: store the design in the board's own flash; it still has no processor to run a node
- node requirement 2 (keys): it holds no keys; the node that carries it signs for it. Fix: none on this board as built
- node requirement 3 (state): it keeps nothing between power cycles. Fix: none on this board as built
- node requirement 4 (link): the node that carries it speaks for it over the USB-Blaster cable. Fix: none on this board as built
- node requirement 6 (carrying): it carries nothing. Fix: none on this board as built
- node requirement 7 (view): it has no game plug-in: nothing on it can show a game. Fix: none for this device
