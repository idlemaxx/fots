# strix

Machine port. What this one device does by itself.

- device: `strix-halo-mini-pc`
- kind: `linux`
- level: base (passes all seven node requirements with the full game; a player opens the game on it and attaches other devices to it)
- node requirements, as its port declares them: 1 program yes, 2 keys yes, 3 state yes, 4 link yes, 5 parts yes, 6 carrying yes, 7 view yes
- game plug-in: browser, the full game, served by the device's own node and opened in a browser on it; screen any size, inputs keyboard and pointer; built
- links it can carry others over: `usb-serial`, `usb-blaster`, `adb`

## What is in it

- 22 tests in `idm.ports.machines.strix.tests`: `audio.read`, `bios.read`, `board.read`, `cache.chase`, `clock.skew`, `core.pingpong`, `cpu.work`, `display.read`, `fw.read`, `gpu.chase`, `gpu.kernel`, `lan.pulse`, `mem.chase`, `mem.stream`, `pci.read`, `psp.read`, `soc.pulse`, `ssd.read`, `tpm.quote`, `usb.read`, `vcn.pulse`, `wlan.read`
- sealing keys: `idm.ports.machines.strix.keys`
- link: `idm.node`
- may carry: `de10lite` (optional). With it: its tests run too. Without it: this machine says it has none, only the tests above run, and its keys are kept in plain storage (`soft`)
- may carry: `galaxya01` (optional). With it: its tests run too. Without it: this machine says it has none, only the tests above run, and its keys are kept in plain storage (`soft`)
- local view: `ms-dashboard`, MS (Machine Shop): the local dashboard, opened in a browser on this machine, served next to its node

## Where its files are

- code: `core/idm/ports/machines/strix/`
- parts list: `inventory/data/strix-halo-mini-pc.json`
- layout: `inventory/layout/strix-halo-mini-pc.json`
- datasheet: `inventory/pdf/strix-halo-mini-pc.pdf`
- drawings: `inventory/drawings/strix-halo-mini-pc-bottom.svg`, `inventory/drawings/strix-halo-mini-pc-front.svg`, `inventory/drawings/strix-halo-mini-pc-rear.svg`, `inventory/drawings/strix-halo-mini-pc.svg`
- local view: `ms-dashboard`

## What is missing

- work (the jobs this machine does): not built
