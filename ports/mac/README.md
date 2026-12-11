# mac

Machine port. What this one device does by itself.

- device: `macbook-pro-14-m1-max`
- kind: `macos`
- level: base (passes all seven node requirements with the full game; a player opens the game on it and attaches other devices to it)
- node requirements, as its port declares them: 1 program yes, 2 keys yes, 3 state yes, 4 link yes, 5 parts yes, 6 carrying yes, 7 view yes
- game plug-in: browser, the full game, served by the device's own node and opened in a browser on it; screen any size, inputs keyboard and pointer; built
- links it can carry others over: `usb-serial`, `usb-blaster`, `adb`

## What is in it

- 32 tests in `idm.ports.machines.mac.tests`: `adapter.pulse`, `battery.pulse`, `clock.skew`, `cpu.work`, `disk.read`, `gauge.read`, `gpu.work`, `mac.als`, `mac.ane`, `mac.audio`, `mac.bootrom`, `mac.cache.step`, `mac.camera`, `mac.fans`, `mac.heat.pulse`, `mac.jack`, `mac.keys`, `mac.media`, `mac.nvme`, `mac.os`, `mac.pd`, `mac.qos.split`, `mac.screen`, `mac.sdreader`, `mac.se`, `mac.temps`, `mac.thunderbolt`, `mac.touchid`, `mac.trackpad`, `mem.chase`, `sep.sign`, `wifi.pulse`
- sealing keys: `idm.ports.machines.mac.keys`
- link: `idm.node`
- may carry: `de10lite` (optional). With it: its tests run too. Without it: this machine says it has none, only the tests above run, and its keys are kept in plain storage (`soft`)
- may carry: `galaxya01` (optional). With it: its tests run too. Without it: this machine says it has none, only the tests above run, and its keys are kept in plain storage (`soft`)
- local view: `ms-dashboard`, MS (Machine Shop): the local dashboard, opened in a browser on this machine, served next to its node

## Where its files are

- code: `core/idm/ports/machines/mac/`
- tools: `person_check.py`
- parts list: `inventory/data/macbook-pro-14-m1-max.json`
- layout: `inventory/layout/macbook-pro-14-m1-max.json`
- datasheet: `inventory/pdf/macbook-pro-14-m1-max.pdf`
- drawings: `inventory/drawings/macbook-pro-14-m1-max-bottom.svg`, `inventory/drawings/macbook-pro-14-m1-max-front.svg`, `inventory/drawings/macbook-pro-14-m1-max-inside.svg`, `inventory/drawings/macbook-pro-14-m1-max.svg`
- local view: `ms-dashboard`

## What is missing

- work (the jobs this machine does): not built
