/*
 * ALL CONTENT THAT CHANGES LIVES HERE.
 * Add a project by copying an entry in `projects`, giving it a new unique `id`,
 * and dropping its photos into media/<folder>/. See README.md.
 *
 * This is a .js file (not .json) so the site also works when you double-click index.html.
 */
window.SITE = {
  updated: "Dec 2026",

  // Hero carousel: one highlight photo per project (same order as `projects`). Add `src` when photos land in media/.
  hero: [
    { src: "media/karen-smart-lock/knock-sensor/cover.jpg",                            caption: "Knok Knok knock-pattern sensor",   part: "ESP32-S2 + IMU" },
    { src: "media/karen-smart-lock/smartdoor/pcb-v0.3-overview.jpg",                  caption: "SmartDoor main board V0.3",        part: "ESP32-S3 + LTE", pos: "40% 50%" },
    { src: "media/karen-smart-lock/hotel-digital-lock/assembled-overview.jpg",       caption: "Hotel digital lock board",         part: "RFID · 4× AA" },
    { src: "media/karen-smart-lock/encoder/cover.jpg",                                caption: "Hotel encoder v2.6 / v2.0",        part: "RFID + USB hub" },
    { src: "media/karen-smart-lock/access-control-board/assembled-product.jpg",      caption: "Access Control board",             part: "RFID · touch panel" },
    { src: "media/karen-smart-lock/secure-remote-receiver/remote-and-receiver.jpg",  caption: "Secure digital remote and receiver", part: "ESP32-S2 / ESP32-C2" },
    { src: "media/hotel-mesh/cover.jpg",                                              caption: "Hotel floor mesh node",            part: "ESP32-S2" },
    { src: "media/digital-water-meter/main-board.jpg",                              caption: "Digital ultrasonic water meter",   part: "STM32U083 + AS6031" },
    // bldc-drive — add hero entry when board photos are in media/
    { src: "media/shadow-tracker/pcb-top.jpg",                                      caption: "ShadowG GPS and cellular tracker", part: "ESP32-C2 + EC200" },
    { src: "media/azsense-pneumatic/cover.jpg",                                     caption: "Pneumatic controller for microfluidics", part: "AVR · PID control" }
    // skin-gard — add hero entry when board photos are in media/
  ],

  categories: [
    { id: "locks",   label: "Smart locks & access" },
    { id: "devices", label: "Connected devices" },
    { id: "power",   label: "Power & control" }
  ],

  /*
   * state: "production" | "active" | "done"   (colours the status dot)
   * status: text shown next to the dot
   * org: shown on the card; leave out for client work that must stay unnamed
   * art: label printed on the generated board drawing, used when a project has no photos
   */
  projects: [
    {
      id: "knock-sensor",
      title: "Knok Knok knock-pattern sensor",
      category: "locks",
      org: "Karen Digital Lock",
      badge: "Original idea",
      state: "active", status: "Active",
      scope: ["Hardware", "Firmware"],
      summary: "A knock-pattern sensor I conceived and built. An IMU feels the knocks, firmware matches the pattern, and four output channels act on it.",
      description: "Knok Knok recognises knock patterns with an ICM-42670 accelerometer and gyro. A variant adds an ICS-43434 I2S MEMS microphone, and an on-device speech path runs on ESP-SR. Patterns are stored in non-volatile memory and managed by a host over a binary UART protocol. It is my own idea, taken from concept through PCB and firmware.",
      highlights: [
        "Original idea, designed and implemented end to end",
        "ESP32-S2-SOLO board (Staff / V2.5) with USB-C and four output-channel headers",
        "ESP-IDF firmware: knock-pattern detection from IMU data, patterns saved in NVS",
        "Binary UART host protocol for pattern management",
        "On-device voice and speech path using ESP-SR (Skainet)"
      ],
      specs: [
        ["MCU", "ESP32-S2-SOLO(-2)"],
        ["Sensing", "ICM-42670 IMU, ICS-43434 I2S MEMS mic (optional)"],
        ["Interfaces", "USB-C, UART, four output channels"],
        ["Firmware", "ESP-IDF, NVS, ESP-SR"]
      ],
      tags: ["ESP32-S2", "ESP-IDF", "IMU", "I2S mic", "ESP-SR"],
      images: [
        { src: "media/karen-smart-lock/knock-sensor/cover.jpg", caption: "Assembled knock sensor, V2.5: ESP32-S2-SOLO-2, USB-C and four channel headers" }
      ]
    },
    {
      id: "smartdoor",
      title: "SmartDoor main board V0.3",
      category: "locks",
      org: "Karen Digital Lock",
      state: "active", status: "Active",
      scope: ["Hardware", "Firmware"],
      summary: "Main controller for a smart door lock: ESP32-S3, LTE, and modular headers for RFID, fingerprint, radar, face recognition and more.",
      description: "The SmartDoor board ties a whole lock together. An ESP32-S3 handles Wi-Fi and Bluetooth, a SIMCom LTE Cat 1 modem gives it a cellular link, and JST headers let each sensor and actuator module plug in. The face-recognition module shipped with incomplete and outdated documentation, so I reverse-engineered its host protocol with a logic analyzer and integrated it into the product software.",
      highlights: [
        "ESP32-S3-WROOM-1 with SIMCom A7682E LTE Cat 1 (SIM1 populated, SIM2 footprint)",
        "Modular headers for knock, radar, face, fingerprint, proximity, siren, button, ring and card reader",
        "Five motor outputs (M1 to M5), 7 to 12 V input, USB-C, MIC29302 regulator",
        "Firmware drivers: RFID over SPI, fingerprint over UART, RD-03D mmWave radar, I2C motor expanders",
        "Face module protocol extracted with a logic analyzer and used in product software"
      ],
      specs: [
        ["MCU", "ESP32-S3-WROOM-1"],
        ["Cellular", "SIMCom A7682E (LTE Cat 1)"],
        ["Power", "7 to 12 V input, USB-C"],
        ["Peripherals", "RFID, fingerprint, RD-03D radar, face, knock, proximity"]
      ],
      tags: ["ESP32-S3", "ESP-IDF", "LTE Cat 1", "RD-03D radar", "Logic analyzer"],
      images: [
        { src: "media/karen-smart-lock/smartdoor/pcb-v0.3-overview.jpg", caption: "SmartDoor PCB V0.3, top view with ESP32-S3-WROOM-1, A7682E LTE and peripheral headers" }
      ]
    },
    {
      id: "hotel-lock",
      title: "Hotel digital lock board",
      category: "locks",
      org: "Karen Digital Lock",
      state: "production", status: "Designed for mass production",
      scope: ["Hardware", "Firmware"],
      summary: "Battery-powered hotel lock electronics with RFID and network connectivity, fitted to the lock body and a 4×AA power budget.",
      description: "A separate product from SmartDoor. The lock body limits board size, and four AA cells have to last. I worked the power budget and battery-lifetime targets, designed and simulated the schematic, laid out the PCB with its own RFID antenna and matching network, then wrote the firmware and ran field tests before handing it over for mass production.",
      highlights: [
        "Power budget and battery lifetime planning for 4× AA cells",
        "Network and RFID interfaces; schematic with simulation",
        "PCB with custom RFID antenna and matching network",
        "Firmware and field testing",
        "Designed for mass production"
      ],
      specs: [
        ["Power", "4× AA"],
        ["Radio", "RFID with custom antenna and matching network"],
        ["Scope", "Schematic, simulation, PCB, firmware, field test"]
      ],
      tags: ["RFID", "Antenna matching", "Low power", "Altium Designer"],
      cover: "media/karen-smart-lock/hotel-digital-lock/assembled-overview.jpg",
      images: [
        { src: "media/karen-smart-lock/hotel-digital-lock/assembled-overview.jpg", caption: "Assembled hotel digital lock board, overview" },
        { src: "media/karen-smart-lock/hotel-digital-lock/assembled-closeup.jpg",  caption: "Assembled hotel digital lock board, close-up" },
        { src: "media/karen-smart-lock/hotel-digital-lock/rfid-antenna-back.jpg",  caption: "Board back side with the RFID antenna" },
        { src: "media/karen-smart-lock/hotel-digital-lock/matching-network.jpg",   caption: "RFID matching network" },
        { src: "media/karen-smart-lock/hotel-digital-lock/schematic-excerpt.jpg",  caption: "Schematic excerpt" }
      ]
    },
    {
      id: "hotel-encoder",
      title: "Hotel encoder and modem",
      category: "locks",
      org: "Karen Digital Lock",
      state: "active", status: "Active",
      scope: ["Hardware"],
      summary: "The front-desk RFID card encoder and network modem for hotel lock systems, brought down to a single USB-C connection.",
      description: "The encoder reads and writes RFID cards and links the hotel network to the front desk. Early boards needed separate power, USB and Ethernet connectors, and one version ran from an 18650 cell. Version 2.6 carries network and encoding over one USB-C port. I carried the Altium schematic and PCB through several revisions.",
      highlights: [
        "ESP32-S2-SOLO with MFRC522 and a custom RFID antenna for read and write",
        "Two fingerprint sensor headers, buzzer and dual WS2812 RGB LEDs",
        "FE1.1S four-port USB hub with integrated USB-to-serial",
        "v2.6 consolidates network and encoding onto a single USB-C (v2.0.0 used a battery and a DC jack)",
        "Altium schematic and PCB through multiple revisions"
      ],
      specs: [
        ["MCU", "ESP32-S2-SOLO"],
        ["RFID", "MFRC522 with custom antenna PCB"],
        ["USB", "FE1.1S 4-port hub, 2 ports used"],
        ["Tools", "Altium Designer"]
      ],
      tags: ["ESP32-S2", "RFID", "USB hub", "Fingerprint", "WS2812"],
      images: [
        { src: "media/karen-smart-lock/encoder/cover.jpg", caption: "Encoder v2.6 (integrated RFID antenna, USB-C) above v2.0.0 (18650 cell and barrel jack)" },
        { src: "media/karen-smart-lock/encoder/rfid-antenna-boards.jpg", caption: "Custom RFID antenna PCB variants in red and black solder mask" }
      ]
    },
    {
      id: "access-control",
      title: "Access Control board",
      category: "locks",
      org: "Karen Digital Lock",
      state: "production", status: "Designed for mass production",
      scope: ["Hardware", "Firmware"],
      summary: "Network, card and fingerprint access control for a compact enclosure, with a colour touch panel and a custom RFID antenna.",
      description: "An access control unit built to fit a tight enclosure. It supports network, card and fingerprint input, a touch panel with per-channel colour, and lock and shutter control. I designed the schematic, the two-layer PCB and the RFID antenna with its matching network, wrote the firmware, ran field tests and prepared the design for mass production.",
      highlights: [
        "Designed to fit a constrained enclosure",
        "Network, card and fingerprint interfaces",
        "Touch panel with per-channel colour; lock and shutter control",
        "Two-layer PCB with custom RFID antenna and matching network",
        "Firmware, field testing and mass-production design"
      ],
      specs: [
        ["Inputs", "Network, RFID card, fingerprint, touch panel"],
        ["Outputs", "Lock and shutter control"],
        ["PCB", "Two layers, custom RFID antenna"]
      ],
      tags: ["RFID", "Antenna matching", "Touch panel", "Fingerprint", "Two-layer PCB"],
      cover: "media/karen-smart-lock/access-control-board/assembled-product.jpg",
      images: [
        { src: "media/karen-smart-lock/access-control-board/assembled-product.jpg",   caption: "Assembled access control product" },
        { src: "media/karen-smart-lock/access-control-board/cover.png",               caption: "Access control electronic board inside its enclosure" },
        { src: "media/karen-smart-lock/access-control-board/pcb-top-layer.jpg",       caption: "Top-layer PCB view" },
        { src: "media/karen-smart-lock/access-control-board/two-layer-board-design.jpg", caption: "Two-layer electronic board design" },
        { src: "media/karen-smart-lock/access-control-board/rfid-antenna-matching.png", caption: "RFID antenna and matching network design" }
      ]
    },
    {
      id: "secure-remote",
      title: "Secure digital remote and receiver",
      category: "locks",
      org: "Karen Digital Lock",
      state: "production", status: "Mass-production lead",
      scope: ["Hardware", "Firmware"],
      summary: "One compact remote and receiver family that replaced many lock-specific variants, with secure digital transmit and receive.",
      description: "Door locks from different makers each needed their own remote and receiver. I consolidated those variants into a single design: an ESP32-S2 sender, an ESP32-C2 receiver and a two-channel extender, plus UART and GPIO adapters that match each lock model. I led the design and the move to mass production.",
      highlights: [
        "Sender: ESP32-S2-SOLO-2 with boost regulator and multi-button input",
        "Receiver: ESP8684 (ESP32-C2) mini board, TPS7A26 LDO, PicoBlade lock headers",
        "Two-channel extender: optocoupler-isolated 12 V channel drive, pairing and mode long-press",
        "Adapters for many lock families, including UART at 9600 8N1 and GPIO variants",
        "ESP-NOW pairing and deep sleep on the ESP32-C2 kit and extender remotes",
        "Design and mass-production lead"
      ],
      specs: [
        ["Sender", "ESP32-S2-SOLO-2"],
        ["Receiver", "ESP8684 / ESP32-C2"],
        ["Link", "Secure digital TX/RX, ESP-NOW pairing"],
        ["Tools", "Altium Designer"]
      ],
      tags: ["ESP32-S2", "ESP32-C2", "ESP-NOW", "Deep sleep", "Altium Designer"],
      images: [
        { src: "media/karen-smart-lock/secure-remote-receiver/cover.png",               caption: "Digital remote and receiver design" },
        { src: "media/karen-smart-lock/secure-remote-receiver/remote-and-receiver.jpg", caption: "Assembled remote (sender) and receiver hardware" },
        { src: "media/karen-smart-lock/secure-remote-receiver/board-v1.jpg",            caption: "Remote and receiver PCB, v1" },
        { src: "media/karen-smart-lock/secure-remote-receiver/receivers-v2.jpg",        caption: "Receiver boards, v2" }
      ]
    },
    {
      id: "hotel-mesh",
      title: "Hotel floor mesh node",
      category: "locks",
      org: "Karen Digital Lock",
      state: "active", status: "Active",
      scope: ["Hardware", "Enclosure"],
      summary: "A per-floor hub that joins room locks into a floor mesh and links the floors into a private hotel network reaching the front-desk encoder.",
      description: "Each floor gets one mesh node. Room locks join it automatically, and the floors link together into a private network that ends at the front-desk encoder. It complements the hotel digital lock and the encoder. I designed the Mesh V1 schematic and PCB in Altium, along with an enclosure.",
      highlights: [
        "Doors auto-join per floor; floors link to the encoder",
        "ESP32-S2-SOLO-2 with dual WS2812 RGB LEDs, two buttons and a piezo buzzer",
        "LF33CV 3.3 V regulator; PicoBlade and DC jack power inputs",
        "Altium Mesh_v1 schematic and PCB, plus an OpenBoard enclosure"
      ],
      specs: [
        ["MCU", "ESP32-S2-SOLO-2"],
        ["Power", "LF33CV 3.3 V regulator, PicoBlade or DC jack"],
        ["Tools", "Altium Designer"]
      ],
      tags: ["ESP32-S2", "Wi-Fi mesh", "WS2812", "Altium Designer"],
      images: [
        { src: "media/hotel-mesh/cover.jpg", caption: "Assembled Mesh V1: ESP32-S2-SOLO-2, WS2812 LEDs, buttons and buzzer" }
      ]
    },
    {
      id: "water-meter",
      title: "Digital ultrasonic water meter",
      category: "devices",
      state: "production", status: "In production",
      scope: ["Hardware"],
      summary: "Battery-oriented meter electronics: an STM32U083 main board with NFC, LoRa and LTE, plus an AS6031 ultrasonic flow-metering board.",
      description: "A two-board design for a battery-powered water meter. The circular main board carries the microcontroller, radios, tamper sensing and display connection. A small metrology board measures flow with an ultrasonic front end and talks to the main board over SPI. Hardware only, and now in production.",
      highlights: [
        "Main board v1.4: STM32U083, ST25DV04KC NFC, Ra-01SH LoRa, Quectel EG800 LTE modem",
        "DRV5032 Hall-sensor tamper detection, IR communication, FPC display, TPS63000 buck-boost",
        "Metrology board v1.2: AS6031F1 ultrasonic flow IC with crystals and analog front end",
        "SPI link between the boards through a back header",
        "Fabrication outputs prepared for JLCPCB"
      ],
      specs: [
        ["MCU", "STM32U083"],
        ["Radios", "LoRa (Ra-01SH), LTE (Quectel EG800), NFC (ST25DV04KC)"],
        ["Flow IC", "AS6031F1 ultrasonic"],
        ["Scope", "Hardware only"]
      ],
      tags: ["STM32U083", "AS6031", "LoRa", "LTE", "NFC"],
      images: [
        { src: "media/digital-water-meter/main-board.jpg",       caption: "Main board V1.4: STM32U083, LTE modem, Ra-01SH LoRa and display FPC" },
        { src: "media/digital-water-meter/metrology-board.jpg",  caption: "Metrology board V1.2: AS6031F1 flow IC site and FPC interconnect, in panel" },
        { src: "media/digital-water-meter/main-board-back.jpg",  caption: "Main board bottom: SPI header (PWR, SCK, MOSI, MISO, CD, IRQ, GND) to the metrology board" }
      ]
    },
    {
      id: "bldc-drive",
      title: "600 W BLDC water-cooler drive",
      category: "power",
      org: "Tosee Sanat",
      state: "production", status: "In production",
      scope: ["Hardware"],
      summary: "Motor drive and power electronics for an industrial water cooler: a three-phase IGBT inverter with integrated mains supply.",
      description: "A full drive for a roughly 600 W brushless motor: the IGBT power stage, its gate driver, a mains-fed power supply and the hardware around the MCU. It is a hardware-only scope and the board is in production.",
      highlights: [
        "Three-phase IGBT inverter with IR2136S gate driver",
        "PWM U/V/W high and low sides, with enable and fault lines",
        "Integrated power: mains input, transformer, bridge and PFC-related front end, DK112 flyback, LD1117 and auxiliary rails",
        "MCU schematic sheet and harness to the gate driver; no firmware in scope",
        "Altium Designer project, in production"
      ],
      specs: [
        ["Power", "About 600 W"],
        ["Gate driver", "IR2136S"],
        ["Supply", "Mains input, DK112 flyback"],
        ["Scope", "Hardware only"]
      ],
      tags: ["BLDC", "IGBT", "IR2136S", "Flyback", "Altium Designer"],
      art: "IR2136S",
      images: []
    },
    {
      id: "shadow-tracker",
      title: "ShadowG GPS and cellular tracker",
      category: "devices",
      org: "Shadow Tracker",
      state: "active", status: "Active",
      scope: ["Hardware", "Backend"],
      summary: "A GPS and cellular tracker with its own telemetry backend: ESP32-C2 and Quectel EC200 hardware, MQTT into PostgreSQL, and a Flask dashboard.",
      description: "I worked on both ends of this tracker. On the device side, an Altium design built around an ESP8684 (ESP32-C2) and a Quectel EC200 GSM and GPS modem, with a battery subsystem. On the server side, a Python service that ingests MQTT telemetry into PostgreSQL, with a Flask dashboard and a Wi-Fi location binder.",
      highlights: [
        "Altium schematics: ESP8684 MCU, Quectel EC200 GSM/GPS, battery subsystem",
        "Layered ESP-IDF firmware plan covering GPS, cellular, MQTT, SMS, HTTP, IMU, OLED and UART/SPI/I2C/SD",
        "Python MQTT-to-PostgreSQL ingest with Pydantic validation and JSONB storage (Device Telemetry Protocol v1)",
        "Flask dashboard: device list, stats, tracker views and Wi-Fi location UI",
        "Wi-Fi location binder seeded from GPS, co-sight and cell fallback"
      ],
      specs: [
        ["Device", "ESP8684 (ESP32-C2), Quectel EC200"],
        ["Telemetry", "GPS, Wi-Fi, cell, battery, network over MQTT"],
        ["Backend", "Python, Pydantic, PostgreSQL, Flask"]
      ],
      tags: ["ESP32-C2", "Quectel EC200", "MQTT", "PostgreSQL", "Flask"],
      art: "EC200",
      images: [
        { src: "media/shadow-tracker/pcb-top.jpg", caption: "Shadow v0.0.2 assembled PCB — Quectel EC200U-EU LTE/GNSS, SIM, GNSS and GSM antenna ports" },
        { src: "media/shadow-tracker/pcb-back.jpg", caption: "Bottom side — power key, reset, and module interconnect" }
      ]
    },
    {
      id: "pneumatic-controller",
      title: "Pneumatic controller for microfluidics",
      category: "power",
      org: "AZSense",
      state: "done", status: "Completed",
      scope: ["Hardware", "Firmware", "Software"],
      summary: "A controller board for precise fluid handling in medical microfluidic cartridges: two pumps, twelve valves and four pressure sensors.",
      description: "This board drives a microfluidic cartridge. Two DC air pumps are held at target pressure with closed-loop PWM and PID control, twelve solenoid valves switch on and off, and four pressure sensors close the loop. I designed the board in Altium, simulated it in Proteus, wrote the AVR firmware and built a Python dashboard to control it from a PC.",
      highlights: [
        "Altium schematic and layout; Proteus simulation",
        "AVR firmware in embedded C (CodeVision): analog pressure readback, valve GPIO, pump PWM",
        "Closed-loop pump control with PWM and PID",
        "Custom Python dashboard over USB, UART and I2C"
      ],
      specs: [
        ["Actuators", "2 DC air pumps, 12 solenoid valves"],
        ["Sensing", "4 pressure sensors"],
        ["MCU", "AVR"],
        ["Host", "Python dashboard (USB / UART / I2C)"]
      ],
      tags: ["AVR", "PID control", "Proteus", "Python", "Altium Designer"],
      images: [
        { src: "media/azsense-pneumatic/cover.jpg", caption: "Pneumatic driver PCB with pumps, valves and pressure sensors on a microfluidic test fixture" }
      ]
    },
    {
      id: "skin-gard",
      title: "Skin Gard UV exposure monitor",
      category: "devices",
      state: "done", status: "Completed",
      scope: ["Hardware", "Firmware"],
      summary: "A portable UV monitor that shows sun-exposure risk on an OLED and with green, yellow and red light cues.",
      description: "A pocket device that measures ambient UV and signals the risk level. The Altium PCB handles USB-C charging and the sensor, and the ESP8266 firmware drives the display and lights, serves a Wi-Fi web page and accepts over-the-air updates.",
      highlights: [
        "Altium PCB: USB-C, TP4056 Li-ion charging, VEML6070 UV sensor on I2C, ESP8266",
        "SSD1306 OLED and NeoPixel risk levels (green, yellow, red)",
        "Arduino firmware with a Wi-Fi web UI (ESPAsyncWebServer) and OTA updates"
      ],
      specs: [
        ["MCU", "ESP8266"],
        ["Sensor", "VEML6070 UV (I2C)"],
        ["Power", "USB-C, TP4056 Li-ion charger"]
      ],
      tags: ["ESP8266", "VEML6070", "OLED", "OTA", "Altium Designer"],
      art: "VEML6070",
      images: []
    }
  ],

  capabilities: [
    {
      title: "Schematic and PCB design",
      text: "From requirements to a board that fits its enclosure and power budget. Altium Designer, simulation in Proteus, RFID antennas with matching networks, flyback supplies and IGBT motor drives."
    },
    {
      title: "Embedded firmware",
      text: "C and C++ on ESP32 (ESP-IDF, FreeRTOS), STM32 and AVR. Deep sleep and NVS, ESP-NOW and Wi-Fi mesh, MQTT, LTE modems, on-device speech with ESP-SR, PID control."
    },
    {
      title: "Reverse engineering and integration",
      text: "When a module's documentation is incomplete or outdated, I read its host protocol off the wire with a logic analyzer and build it into the product software."
    },
    {
      title: "From concept to production",
      text: "Field testing, design for mass production and handover to the factory. Several of these designs are in production inside commercial smart lock systems, and I lead and mentor the teams around them."
    }
  ],

  skills: [
    { group: "Hardware design", items: ["Altium Designer", "Schematic design", "PCB layout", "RFID antenna matching", "Flyback power supplies", "Three-phase BLDC / IGBT drives", "Analog sensing and ADC", "Proteus", "SolidWorks"] },
    { group: "Firmware", items: ["C", "Embedded C", "C++", "ESP-IDF", "FreeRTOS", "Deep sleep and NVS", "Arduino and OTA", "ESP-SR speech recognition", "PID control", "PWM actuation", "Python"] },
    { group: "Chips and modules", items: ["ESP32 / C2 / S2 / S3", "ESP8266", "STM32U083", "AVR", "ARM", "AS6031F1 ultrasonic flow", "Quectel EC200 / EG800", "SIMCom A7682E", "ST25DV NFC", "LoRa Ra-01SH"] },
    { group: "Connectivity", items: ["Wi-Fi and Wi-Fi mesh", "ESP-NOW", "Bluetooth", "LTE and cellular", "GPS", "LoRa", "NFC and RFID", "Ethernet", "MQTT", "HTTP", "SMS", "SPI", "I2C", "UART", "I2S", "USB"] },
    { group: "Sensors and peripherals", items: ["IMU", "I2S MEMS microphones", "mmWave radar (RD-03D)", "Fingerprint modules", "Face recognition modules", "Proximity sensors", "VEML6070 UV", "Pressure sensors", "SSD1306 OLED", "WS2812 RGB LEDs", "Solenoid valves and pumps"] },
    { group: "Backend and tools", items: ["Flask", "Pydantic", "PostgreSQL", "MQTT telemetry backends", "Logic analyzer", "Protocol reverse engineering", "Image processing and computer vision"] }
  ],

  experience: [
    {
      company: "Karen Digital Lock", title: "Senior Hardware Engineer / Product Designer", location: "Tehran, Iran",
      start: "2024-04", end: "present", primary: true,
      highlights: [
        "Design smart locks for hotels and homes with Wi-Fi, Ethernet and RFID.",
        "Take products from business requirements through schematic, PCB and final design.",
        "Integrate network technologies into commercial lock systems securely and reliably.",
        "Created the knock-pattern sensor, the hotel floor mesh node and the hotel encoder.",
        "Reverse-engineered a face-recognition module's host protocol with a logic analyzer and integrated it into product software.",
        "Several designs are in production in commercial smart lock systems."
      ]
    },
    {
      company: "Salam High School", title: "Programming and Robotics Teacher", location: "Tehran, Iran",
      start: "2022-06", end: "2024-09", primary: true,
      highlights: [
        "Taught programming and robotics, connecting concepts to working devices.",
        "Mentored students in teamwork and problem-solving."
      ]
    },
    {
      company: "AZSense", title: "Hardware Engineer", location: "Tehran, Iran",
      start: "2022-02", end: "2022-10", primary: true,
      highlights: [
        "Hardware engineering for electronic products, including the microfluidic pneumatic controller."
      ]
    },
    {
      company: "IRAN TVTO (Fanni va Herfay)", title: "Head of Robotic Department", location: "Iran",
      start: "2013-01", end: "2021-10", primary: true,
      highlights: [
        "Set department goals and led multiple teams.",
        "Built pathways for job seekers to learn robotics, and licensed robotics instructors through exams.",
        "Head of the national and world skills robotic section for Khuzestan."
      ]
    },
    {
      company: "Oulum Robotic", title: "Founder, Educational Consultant and Team Leader", location: "Iran",
      start: "2011", end: "2021-02", primary: true,
      highlights: [
        "Founded and managed the Oulum Robotic institute.",
        "Co-wrote robotics teaching standards, the first in Iran.",
        "Tutored and supervised the institute's robotics teams and led a higher-level competition team."
      ]
    },
    {
      company: "MRL, Qazvin Mechatronic Research Laboratory", title: "Researcher, Humanoid Laboratory", location: "Iran",
      start: "2012-02", end: "2015-03",
      highlights: [
        "Proposed and published a fast threshold-based colour segmentation method at the 13th Iran Fuzzy Conference.",
        "Path-planning algorithms for humanoid robots; Darwin-OP software and hardware."
      ]
    },
    {
      company: "International electric motorcycle contest", title: "Design and Prototyping Collaborator", location: "Iran",
      start: "2012", end: "2015",
      highlights: ["About two years of design and prototyping for an international electric-motorcycle contest."]
    },
    {
      company: "Payam-e-Noor University of Ahvaz", title: "Robotics Teacher", location: "Ahvaz, Iran",
      start: "2012-02", end: "2013-07",
      highlights: [
        "Taught image processing and computer vision (MATLAB).",
        "Built a robot that navigates with local vision."
      ]
    },
    {
      company: "Royan Robotic Team", title: "Robot Construction Leader", location: "Iran",
      start: "2011-09", end: "2012-05",
      highlights: ["Designed a humanoid robot mechanically and electronically; competed at RoboCup German Open 2012."]
    },
    {
      company: "Shahid Chamran University of Ahvaz", title: "Robotics Teacher", location: "Ahvaz, Iran",
      start: "2010-10", end: "2011-07",
      highlights: ["Taught electronic design and embedded programming; took part in a national robotics competition."]
    },
    {
      company: "IHB Robotic Team", title: "Electronics Designer and Electronic Engineer, Team Leader", location: "Iran",
      start: "2005-10", end: "2011-05",
      highlights: ["Team leader and teacher; electronics design for robotic systems."]
    }
  ],

  honors: [
    { rank: "1st",   title: "RoboCup Asia-Pacific, Rescue Co-space", year: "2018" },
    { rank: "2nd",   title: "RoboCup Asia-Pacific, Moscow", year: "2019" },
    { rank: "2nd",   title: "RoboCup Asia-Pacific, Singapore", year: "2022" },
    { rank: "Gold + silver", title: "International Invention and Innovation Show, Dubai", year: "2023" },
    { rank: "1st",   title: "RoboCup Iran Open, Humanoid league", year: "2013" },
    { rank: "2nd",   title: "Amirkabir University Robotic Competition (AUT Cup), @WORK league", year: "2013" },
    { rank: "Team",  title: "RoboCup German Open", year: "2012" }
  ],

  education: [
    { school: "Azad University, Abadan Branch", degree: "Bachelor's, Computer Software Engineering", years: "2016 to 2019" },
    { school: "Qazvin Islamic Azad University", degree: "Bachelor's, Electrical and Electronics Engineering", years: "2012 to 2015" }
  ],

  publication: {
    title: "Fast Threshold-Based Colour Segmentation for Reducing the Illumination Effects",
    venue: "13th Iran Fuzzy Conference"
  },

  quotes: [
    {
      name: "Danyal Rezvan",
      context: "Worked together on an international electric-motorcycle contest, 2012 to 2015",
      url: "https://www.linkedin.com/in/danyal-rezvan",
      text: "I had the pleasure of working with Naeem for around 2 years on an international contest for the design and prototyping of electric motorcycles. I can describe him as a science-driven and hard worker, also a self-motivated and confident team player who can be an anchor in your team and your project."
    },
    {
      name: "Amir (Ari) Asadi",
      context: "Friend and colleague since university",
      url: "https://www.linkedin.com/in/amirreza1asadi",
      text: "He possesses a remarkable ability to tackle complex problems with innovative solutions. His skills in algorithms and programming, particularly in Python and embedded C, are impressive, and he often helps others enhance their understanding of these topics. Naeem's collaborative spirit and dedication to excellence make him a fantastic teammate."
    }
  ]
};
