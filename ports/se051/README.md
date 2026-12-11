# se051

Machine port. What this one device does by itself.

- device: `se051`
- kind: `se051`
- level: part (it has no program or no keys of its own; a node carries it, runs its tests and signs for it)
- node requirements, as its port declares them: 1 program no, 2 keys yes, 3 state yes, 4 link no, 5 parts yes, 6 carrying no, 7 view no
- game plug-in: none, nothing on it can show a game
- carried over `se051.i2c` (the I2C wires between the ESP32 and its SE051 chip) by any machine with that link: `esp32`
- the machine that carries it needs: `the ESP32 firmware's SE051 driver`
- optional: the machine that carries it can run without it. Then nothing in this folder runs, its pair folders do not apply, and that machine still works by itself

## What is in it

- 12 tests in `idm.ports.machines.se051.checks`: `se.aes`, `se.apps`, `se.des`, `se.digest`, `se.hkdf`, `se.hmac`, `se.info`, `se.ram`, `se.random`, `se.rsa`, `se.sign`, `se.store`
- link: `idm.bridge`
- firmware: `firmware/esp32/`

## Where its files are

- code: `core/idm/ports/machines/se051/`
- parts list: `inventory/data/se051.json`
- layout: `inventory/layout/se051.json`
- datasheet: `inventory/pdf/se051.pdf`
- drawings: `inventory/drawings/se051.svg`
- firmware: `firmware/esp32/`

## What is missing

- sealing keys: none of its own, the machine that carries it holds them
- local view: none of its own, it shows on the view of the machine that carries it
- work (the jobs this machine does): not built
- helper: none, and it never gets one. It is part of the machine that carries it; that machine's helper covers it (`ports/helpers.md`)
- it does not run the Python node, its tests run in firmware and this folder only checks the answers
- node requirement 1 (program): it runs only its fixed chip program and does what the ESP32 asks. Fix: none: it is a secure chip, not a computer
- node requirement 4 (link): it talks only to the ESP32 over two wires; the ESP32 speaks for it. Fix: none: it is a secure chip
- node requirement 6 (carrying): it carries nothing. Fix: none: it is a secure chip
- node requirement 7 (view): it has no game plug-in: nothing on it can show a game. Fix: none for this device
