# stm32mp1

Machine port. What this one device does by itself.

- device: `stm32mp157f-dk2`
- kind: `stm32mp1`
- level: small (a node: it runs its own program and keeps its own keys; it is not a base, and it may still lack a link, state or tests)
- node requirements, as its port declares them: 1 program yes, 2 keys yes, 3 state yes, 4 link yes, 5 parts yes, 6 carrying no, 7 view yes
- game plug-in: screen, a small game drawn by the device's own program for its own screen and buttons; screen 800x480 touch, inputs touch; built
- bridged over `usb-serial` (a USB serial line; the node runs `idm bridge` on it) by any machine with that link: `strix`, `mac`
- the machine that carries it needs: `pyserial`

## What is in it

- 29 tests in `idm.ports.machines.stm32mp1.checks`: `a7.cache`, `a7.work`, `adc.ref`, `bootfw.read`, `codec.read`, `crc.hw`, `cryp.aes`, `ddr.chase`, `dsi.code`, `dt.read`, `dts.read`, `gpu.read`, `hash.sha`, `key.press`, `led.count`, `link.echo`, `m4.echo`, `osfw.read`, `otg.read`, `pmic.read`, `radio.read`, `rtc.drift`, `sd.read`, `tee.sign`, `touch.spot`, `trng.read`, `usbbus.read`, `user.press`, `vref.read`
- sealing keys: `idm.ports.machines.stm32mp1.keys`
- link: `idm.bridge`
- firmware: `firmware/stm32mp1/`
- local view: `firmware/stm32mp1/agent.py`, the lines it writes on its serial console; the Mac's bridge shows them

## Where its files are

- code: `core/idm/ports/machines/stm32mp1/`
- tools: `checker.py`, `knmatroid.py`, `matroid.py`, `netmatroid.py`, `onboard.py`, `plan.py`
- parts list: `inventory/data/stm32mp157f-dk2.json`
- layout: `inventory/layout/stm32mp157f-dk2.json`
- datasheet: `inventory/pdf/stm32mp157f-dk2.pdf`
- drawings: `inventory/drawings/stm32mp157f-dk2-screen.svg`, `inventory/drawings/stm32mp157f-dk2.svg`
- firmware: `firmware/stm32mp1/`
- local view: `firmware/stm32mp1/agent.py`

## What is missing

- work (the jobs this machine does): not built
- helper: none. It cannot make a ZK proof or reach a network, so nothing it earns can be paid
- node requirement 6 (carrying): its port names no link to carry others over. Fix: add the links and their code to its port
