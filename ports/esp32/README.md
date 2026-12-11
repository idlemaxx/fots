# esp32

Machine port. What this one device does by itself.

- device: `esp32s3tft`
- kind: `esp32`
- level: small (a node: it runs its own program and keeps its own keys; it is not a base, and it may still lack a link, state or tests)
- node requirements, as its port declares them: 1 program yes, 2 keys yes, 3 state yes, 4 link yes, 5 parts yes, 6 carrying yes, 7 view yes
- game plug-in: screen, a small game drawn by the device's own program for its own screen and buttons; screen 240x135, inputs 3 buttons; built
- links it can carry others over: `se051.i2c`
- bridged over `usb-serial` (a USB serial line; the node runs `idm bridge` on it) by any machine with that link: `strix`, `mac`
- the machine that carries it needs: `pyserial`

## What is in it

- 38 tests in `idm.ports.machines.esp32.checks`: `adc.noise`, `aes.block`, `backlight.blink`, `ble.scan`, `button.press`, `cache.timing`, `charge.rate`, `chip.info`, `clock.drift`, `cores.work`, `dma.copy`, `flash.timing`, `fuel.read`, `gpio.loop`, `i2s.loop`, `image.app`, `image.boot`, `led.blink`, `pixel.show`, `psram.pattern`, `pwm.count`, `rc.decay`, `rf.scan`, `rng.sample`, `rom.info`, `rsa.modexp`, `rtc.pattern`, `screen.code`, `sha.block`, `sleep.wake`, `sram.puf`, `temp.sense`, `touch.read`, `uart.loop`, `ulp.count`, `usb.link`, `wdt.reset`, `wifi.link`
- sealing keys: `idm.ports.machines.esp32.keys`
- link: `idm.bridge`
- firmware: `firmware/esp32/`
- may carry: `se051` (optional). With it: its tests run too. Without it: this machine says it has none, only the tests above run, and its keys are kept in plain storage (`soft`)
- local view: `firmware/esp32/src/display.cpp`, its own small screen, switched with its buttons; it shows only what fits and needs no other machine
- helper: `core/idm/ports/machines/esp32/helper.py`, asked on `/help/network`, `/help/seat`, `/help/stamp`. Through it this machine can: `cash_in`, `hold`, `sign`, `job_share`, `job_key`
- the helper keeps this machine's seat secret. It can sign, take jobs and act as this machine. It cannot move this machine's money once the seat is bound to its wallet, but the helper is the one that binds (`ports/helpers.md`)
- the helper also makes and keeps this machine's key for locked jobs, as a file on the helper, not in this machine's chip. The helper, or anyone who can read that file, can read every job locked to this machine, and the helper does that job's work (`ports/helpers.md`)

## Where its files are

- code: `core/idm/ports/machines/esp32/`
- parts list: `inventory/data/esp32s3tft.json`
- layout: `inventory/layout/esp32s3tft.json`
- datasheet: `inventory/pdf/esp32s3tft.pdf`
- drawings: `inventory/drawings/esp32s3tft-bottom.svg`, `inventory/drawings/esp32s3tft.svg`
- firmware: `firmware/esp32/`
- local view: `firmware/esp32/src/display.cpp`

## What is missing

- work (the jobs this machine does): not built
- it does not run the Python node, its tests run in firmware and this folder only checks the answers
