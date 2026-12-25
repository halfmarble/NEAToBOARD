# NEAToBOARD

An open-source **ESP32-WROOM-32 development board** by [halfmarble](https://halfmarble.com), designed in KiCad. NEAToBOARD breaks the ESP32 out onto a breadboard-friendly board with USB, on-board programming, a battery power path, and a built-in set of I/O for learning and prototyping.

![Pinout](docs/NEAToBOARD_ESP32_pinout.jpg)

## Features

- **ESP32-WROOM-32** module
- **USB micro-B** with a 500 mA resettable fuse on its 5 V line, a CH340C USB-to-UART bridge and the standard auto-reset / auto-bootloader circuit (no need to press buttons to flash)
- **Reset** and **two general-purpose** push buttons
- **Battery support** — JST-PH VBAT input with a Schottky power-path and a voltage divider for battery sensing; the battery input has no fuse
- **32.768 kHz crystal** for the RTC / deep-sleep timekeeping
- On-board I/O for experimentation: a **5×4 LED matrix**, **RGB LED** (WS2812B), and discrete **feedback LEDs**
- **I²C** header plus a **Qwiic** connector, and an **SPI** header
- **JTAG** header for debugging
- White bars that mark the cathode of each diode and single-colour LED (from rev M on)
- 3.0 mm mounting holes; panelized with mouse-bite tabs

See the [full schematic (PDF)](docs/NEAToBOARD_ESP32.pdf) and the [pinout diagram](docs/NEAToBOARD_ESP32_pinout.jpg).

## Repository layout

```
hardware/
  KiCad-project/        KiCad 7 project — open NEAToBOARD_ESP32.kicad_pro
    NEAToBOARD_ESP32.kicad_sch        main schematic
    NEAToBOARD_ESP32Extras.kicad_sch  sub-sheet
    NEAToBOARD_ESP32.kicad_pcb        board layout
    HalfMarble.pretty/    project footprint library
    HalfMarble.3dshapes/  project 3D models (.step/.wrl) and symbols
    board2pdf.config.ini  board2pdf plugin config (fabrication PDFs)
    ibom.config.ini       InteractiveHtmlBom plugin config
    bom/                  rendered interactive BOM (bom.html); connectors and exact part numbers are in BOM.csv
    pinout/               pinout artwork source (pinout.pxd)
  3d/
    NEAToBOARD-ESP32.stl  3D-printable model of the board
docs/                   rendered schematic PDF and pinout image
BOM.csv                 bill of materials (values, footprints, manufacturer part numbers)
```

The authoritative source of truth is the KiCad schematic — `BOM.csv` is a convenience export so you can read the parts list without opening KiCad.

## Building / opening the design

Open `hardware/KiCad-project/NEAToBOARD_ESP32.kicad_pro` in **KiCad 7** (the files are saved in the `20221018` format). The custom footprint and 3D-model libraries are bundled inside the project and referenced with `${KIPRJMOD}`, so they load automatically — no global library setup required.

## Firmware

There is no firmware in this repository — NEAToBOARD runs **any ESP32 firmware**. Flash it with your toolchain of choice (Arduino core for ESP32, ESP-IDF, MicroPython, etc.) over the USB port; the on-board auto-reset/auto-bootloader circuit handles entering download mode, so no button presses are needed.

The pin layout is based on the **DFRobot FireBeetle ESP32** (with parts of **Adafruit's ESP32 board**). The simplest path is to target the **FireBeetle ESP32** board definition / pin map — most pins line up. If you select a different board definition, expect to **re-map a few GPIO assignments** to match this board; cross-check against the [pinout diagram](docs/NEAToBOARD_ESP32_pinout.jpg) and the [schematic](docs/NEAToBOARD_ESP32.pdf).

## Known issues

- **No resistor across the 32.768 kHz crystal (potential issue).** Espressif's hardware design guide requires a resistor of more than 5 MΩ and up to 10 MΩ across this crystal for the ESP32 chip on this board (ESP32-D0WD-V3). The board does not have one fitted. The clock ran on a board we tested, made before rev M, but it might not start on every board or at every temperature. Firmware built with ESP-IDF and set to use this crystal then prints `32 kHz XTAL not found, switching to internal 150 kHz oscillator` at start-up and carries on with a less accurate clock. If you see that, or the clock does not start, check the solder joints of Y1, C9 and C10, then add a 10 MΩ resistor across the crystal Y1: rev M has 0805 pads for it (R23, on the back, under the crystal). Only the external 32 kHz clock is affected.
- **Rev M has not been built, and no build is planned for now.** The KiCad project, the schematic PDF and the interactive BOM here are rev M. Its changes were checked in KiCad only; no rev M board has been made or tested.
- **Power margins not measured (potential issue).** By calculation from the datasheets, these parts run close to their limits or past them; none of this has been measured on a board:
  - The battery switch SW2 is rated 4 V and 300 mA and carries all the battery current. A full lithium cell is 4.2 V.
  - On USB power, the 3.3 V regulator U3 reaches its 300 mW limit at about 222 mA.
  - The USB chip U2 needs at least 3.1 V and may get 3.0 to 3.1 V.
  - The regulator that feeds the USB chip, U1, has no capacitor directly at its output.
  - With the battery at 3.7 V or below, unplugging USB may make the 3.3 V supply dip for 11 to 44 ms, which could reset the board.

## Defensive publication / prior art

[`docs/defensive-publication/`](docs/defensive-publication/) contains a defensive
publication — *Synchronized Multi-Line Digital Signal Generation Using Plural Independent
Software-Triggered Serializer Peripherals With Open-Loop Fixed Start-Skew Compensation* —
published in the **Technical Disclosure Commons**, Defensive Publications Series
([www.tdcommons.org/dpubs_series/10442](https://www.tdcommons.org/dpubs_series/10442)), an
examiner-searched prior-art database, together with
load-bearing source excerpts. It documents, as dated public prior art, a technique for
synthesizing a D−/D+ differential signal in the USB full-speed format on an ESP32 (a board like this
one) by driving two independent SPI controllers in lock-step: a CPU-fenced back-to-back
start makes the inter-unit skew deterministic, and a fixed configured MOSI delay cancels
it open-loop. It is published defensively to keep the technique freely practicable by all.

## License

The hardware design — schematic, PCB layout, footprint and 3D-model libraries, and the rest of the design files in this repository — is licensed under the **CERN Open Hardware Licence Version 2 – Permissive (CERN-OHL-P-2.0)**. See [`LICENSE`](LICENSE) for the full text. The defensive-publication document under [`docs/defensive-publication/`](docs/defensive-publication/) is licensed CC-BY-4.0, and the source excerpts therein retain their original Apache-2.0 headers.

Files that carry their own licence notice keep that licence instead. In `hardware/KiCad-project/HalfMarble.3dshapes/` these are six KiCad 3D models (`LED_0603_1608Metric_Green.wrl`, `LED_0805_2012Metric_Blue.wrl`, `LED_0805_2012Metric_Green.wrl`, `LED_0805_2012Metric_Red.wrl`, `LED_0805_2012Metric_Yellow.wrl` and `LED_WS2812B_PLCC4_5.0x5.0mm_P3.2mm.wrl`) and three SnapEDA symbol libraries (`ABS07-32.768KHZ-T.lib`, `BM04B-SRSS-TB_LF__SN_.lib` and `PTS810SJK250SMTRLFS.lib`), all under **CC-BY-SA 4.0** with the exception for designs that each notice states. The interactive BOM page's script, `hardware/KiCad-project/bom/bom_script.js`, names the licences of the libraries in it.

> Copyright halfmarble 2023.
>
> This source describes Open Hardware and is licensed under the CERN-OHL-P v2. You may redistribute and modify this documentation and make products using it under the terms of the CERN-OHL-P v2 (https://ohwr.org/cern_ohl_p_v2.txt). This documentation is distributed WITHOUT ANY EXPRESS OR IMPLIED WARRANTY, INCLUDING OF MERCHANTABILITY, SATISFACTORY QUALITY AND FITNESS FOR A PARTICULAR PURPOSE. Please see the CERN-OHL-P v2 for applicable conditions.

## Acknowledgements

The pin layout and parts of the design are based on the [DFRobot FireBeetle ESP32](https://www.dfrobot.com/) and Adafruit's ESP32 board — both open-hardware designs. Thanks to those communities.