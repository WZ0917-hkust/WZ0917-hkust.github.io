---
permalink: /
title: ""
excerpt: ""
author_profile: true
image_carousels: true
redirect_from: 
  - /about/
  - /about.html
---

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<span class='anchor' id='about-me'></span>

I am a third-year undergraduate student at the Hong Kong University of Science and Technology (HKUST), pursuing a BEng in Computer Engineering with an Extended Major in Artificial Intelligence and a Minor in Robotics. In Spring 2027, I will be an exchange student at École Polytechnique Fédérale de Lausanne (EPFL).

My background is in robotic system development, embedded systems, and robot control. Through my involvement in the HKUST RoboMaster team, I have gained hands-on experience in designing, developing, and integrating robotic systems. I am currently conducting undergraduate research on robotic manipulation under the supervision of Prof. Yajing Shen.

My research interests lie broadly in robotics, particularly in aerial robotics, robotic system design, dynamics and control, and learning-based control. I am interested in exploring how novel robot designs and control strategies can work together to enable new capabilities in complex and dynamic environments.

I am open to research opportunities and collaborations in robotics. Feel free to reach out via email!

# 📖 Education {#education}

- *Spring 2027*, École Polytechnique Fédérale de Lausanne (EPFL), Incoming Exchange Student.
- *Sep 2024 – Present*, Hong Kong University of Science and Technology (HKUST), BEng in Computer Engineering, Extended Major in Artificial Intelligence, Minor in Robotics. CGA: 3.88/4.3.
- *Sep 2021 – Jun 2024*, The High School Affiliated to Renmin University of China (RDFZ).

# 🛠️ Engineering Projects {#engineering-projects}

<!--
Copy an entire experience-entry article to add a project. Fill only verified content.
Keep the experience-entry__title directly inside the article, above the media/body layout.
Optional media: insert a div.experience-entry__media before the body, containing
an img (static image or GIF), video with controls, or iframe with a title.
Use a real media URL and descriptive alt text; omit the media div when unavailable.
Uncomment the metadata, overview and tags only after filling their content.
Details accept Markdown inside the markdown="1" div (leave blank lines around it),
or HTML headings, paragraphs, lists, images and videos. Do not add open or name
attributes to details: each disclosure should start closed and remain independent.
-->

<article class="experience-entry">
  <h2 class="experience-entry__title">RoboMaster Guided Dart <span class="experience-entry__status">Ongoing</span></h2>
  <div class="experience-entry__layout">
    {% include image-carousel.html images=site.data.project_images.guided_dart label="RoboMaster Guided Dart images" %}
    <div class="experience-entry__body">
      <dl class="experience-entry__meta">
        <dt>Year</dt><dd>2026</dd>
        <dt>My Role</dt><dd>Hardware, Embedded Software, and Vision Development</dd>
      </dl>
      <p>I am developing a guided-dart prototype for future RoboMaster seasons. My work spans mechanical design, custom electronics, onboard vision, attitude estimation, and flight-data logging. I moved vision processing from an STM32H7-based design to an RV1106 while retaining a dedicated STM32G4 controller for real-time sensing and actuation. The project also includes aerodynamic modeling and controller training in simulation. Onboard deployment and flight validation of the guidance controller remain future work.</p>
      <h3>Tech Stack</h3>
      <ul class="experience-entry__tags" aria-label="Tech Stack">
        <li>STM32G4/H7</li>
        <li>RV1106</li>
        <li>State Estimation</li>
        <li>Data Logging</li>
        <li>SEGGER RTT</li>
        <li>Embedded Linux</li>
        <li>Hardware-Accelerated Vision</li>
        <li>KiCad</li>
        <li>Power Management</li>
        <li>PCB Design</li>
        <li>Soldering</li>
        <li>OpenFOAM</li>
        <li>SolidWorks</li>
        <li>Mechanical Design</li>
      </ul>
    </div>
  </div>
  <details class="experience-entry__details">
    <summary>Technical Details</summary>
<div class="experience-entry__details-content" markdown="1">

### Camera Driver and Vision Development

I developed the SC035HGS Linux camera driver and modified the RV1106 device tree to enable high-frame-rate capture on a custom board designed to fit inside the dart. This involved configuring camera registers and adjusting the color response. I separated capture, target detection, and recording into concurrent threads and used double buffers to provide recent frames to the processing threads.

I built the target detector using hardware-accelerated image operators and corrected a threshold-output issue that produced spurious connected components. In tests, the pipeline supported high-frame-rate video recording with target detection taking approximately 15 ms per frame.

### Mechanical and Hardware Development

I designed and built two versions of the airframe. The first was printed entirely in TPU, with cords linking the servos to the control surfaces. Its fins were prone to detaching, and the linkages made disassembly difficult. For the second version, I connected the servos directly to the control surfaces and reinforced the structure using TPU, carbon-fiber plates, and CNC-machined aluminum parts. I designed this version to withstand impacts while remaining easy to disassemble and repair. The prototype and CAD model shown here are the second version.

I iterated on the PCB design across three generations. I revised the power supplies and switching circuitry to control each power domain independently, allowing unused subsystems to be powered off to reduce standby consumption and support safe operation. I also revised the IMU selection, replaced serial-controlled servos with PWM servos, and tested and debugged the new boards.

### Real-Time Sensing and Actuator Control

I implemented interrupt-driven IMU sampling at 7.68 kHz and read the IMU's acquisition timestamps. I used these timestamps when integrating angular rate to keep attitude estimation aligned with sample timing. On the STM32G4, I ran an error-state Kalman filter for attitude estimation at 960 Hz, separating the acquisition and estimation rates to fit the controller's processing budget. I also tested the existing FusionAHRS implementation and found that it performed well.

I implemented acceleration-based launch detection and connected it to a logger that the user could arm before launch. Recording then began automatically at launch, providing a consistent starting point for analyzing flight motion and servo commands.

I implemented button-controlled startup and shutdown through the power-latching circuit, along with battery-level indication and automatic low-battery shutdown. I drove the WS2812 status LEDs using circular DMA to offload waveform generation. I profiled CPU usage with attitude estimation and flash logging active under FreeRTOS to assess their combined processing load.

### Flight Logging and Reconstruction

I developed a binary NOR flash logger for IMU samples, servo commands, and quaternion estimates. I encoded timestamped records into a circular buffer and used a dedicated 10 Hz task to pack them into CRC16-protected frames and write them to flash in page-sized chunks. This separated frequent data collection from batched storage operations. I also designed sector headers to identify recording sessions and track erase counts, allowing individual flights to be located and retrieved.

I wrote tools to retrieve logs via SEGGER RTT over a J-Link debug connection. The firmware enables read-only, memory-mapped access to the QSPI flash while a host heartbeat is present, then returns to normal operation when the host disconnects. On the desktop, I implemented log parsing, integrity checks, and flight reconstruction so I could compare the reconstructed motion with video and examine attitude estimates alongside servo commands.

### Aerodynamic Modeling and Flight Control

I conducted CFD simulations using OpenFOAM and explored data-driven approaches to nonlinear aerodynamic modeling, including polynomial regression and Gaussian process regression (GPR). My work also included six-degree-of-freedom (6-DoF) flight dynamics simulation, differentiable physics, and GPU-accelerated computation.

I used simulation-based experiments to investigate classical control, imitation learning, reinforcement learning, and neural network architectures. I used AI-assisted programming throughout development and experimentation. I completed multiple rounds of controller training and evaluation in simulation. Onboard deployment and flight validation of the guidance controller are still pending.

</div>
  </details>
</article>

<article class="experience-entry">
  <h2 class="experience-entry__title">RoboMaster 2026 Dart System</h2>
  <div class="experience-entry__layout">
    {% include image-carousel.html images=site.data.project_images.rm26_dart label="RoboMaster 2026 Dart System images" %}
    <div class="experience-entry__body">
      <dl class="experience-entry__meta">
        <dt>Year</dt><dd>2026</dd>
        <dt>My Role</dt><dd>Project Lead and Developer (Embedded Software and Vision)</dd>
      </dl>
      <p>I was responsible for embedded software and vision integration on a spring-powered dart launcher developed for the 2026 RoboMaster season. I built the FreeRTOS firmware to coordinate loading, spring tensioning, aiming, and firing, alongside calibration and per-dart parameter storage. On the vision side, I adapted the team's existing detection pipeline and developed interfaces for adjusting parameters and recording system states. Repeated field tests involved close collaboration with the mechanical team to diagnose feeding problems, launch attitude, and spring hysteresis.</p>
      <h3>Tech Stack</h3>
      <ul class="experience-entry__tags" aria-label="Tech Stack">
        <li>STM32G4</li>
        <li>FreeRTOS</li>
        <li>FSM</li>
        <li>PID and Cascaded PID</li>
        <li>OpenCV</li>
        <li>Precision Control</li>
        <li>Spring-Loaded Mechanisms</li>
        <li>Launch Repeatability Optimization</li>
      </ul>
    </div>
  </div>
  <details class="experience-entry__details">
    <summary>Technical Details</summary>
<div class="experience-entry__details-content" markdown="1">

### Firmware and Calibration

I developed the launcher firmware on the team's existing Core codebase under FreeRTOS. I wrote device-control and sensor-acquisition code and implemented state machines for normal operation and calibration. These coordinate automatic dart loading, spring tensioning, and firing.

I implemented a 13-point calibration routine to relate lead-screw displacement to spring force. Building on the previous season's code, I extended the per-dart tuning and parameter storage logic to convert adjustments to the desired impact point into actuator position targets and aiming offsets. I retained the previous season's implementation of duplicate flash copies and an integrity check to reduce the risk of losing settings during interrupted writes.

### Vision and Operator Tools

I adapted the previous season's target detection code and connected its output to yaw control. I developed an interface for monitoring launcher states and adjusting per-dart parameters, and added subsystem logging to support analysis after each test.

### Launch Testing and Debugging

I carried out repeated outdoor launch tests and investigated problems involving both firmware and mechanical behavior. I serialized servo commands through FreeRTOS queues, filtered noisy force readings using lead-screw position, and applied a tracking differentiator to smooth velocity feedback.

During force control, the controller repeatedly stretched and relaxed the springs to reach the target force. Spring hysteresis caused large force fluctuations during these adjustments and sometimes prevented firing. I revised the sequence to use calibration data collected while relaxing the springs and to control lead-screw position.

I also worked with the mechanical team on loading guides and tail support, using field observations to investigate feeding failures, nose-down departures, and roll after launch. These changes improved feeding reliability and launch accuracy.

At the end of the season, I also wrote technical documentation for the dart system.

</div>
  </details>
</article>

<article class="experience-entry">
  <h2 class="experience-entry__title">RoboMaster 2026 Custom Client</h2>
  <div class="experience-entry__layout">
    <!-- Project Image / GIF / Video: add optional experience-entry__media here. -->
    <div class="experience-entry__body">
      <dl class="experience-entry__meta">
        <dt>Year</dt><dd>2026</dd>
        <dt>My Role</dt><dd>Video Pipeline and Communication Software Development</dd>
      </dl>
      <p>I developed a custom video client for the 2026 RoboMaster season, receiving official H.264 video over UDP and a low-bitrate AV1 stream via MQTT from the 120 kbps custom data channel. A teammate developed the AV1 encoder. My work covered MQTT reception, FFmpeg-based decoding, packet fragmentation and reassembly, and embedded forwarding to the video link. Testing exposed keyframe loss and decoding overhead as remaining obstacles to reliable continuous playback.</p>
      <h3>Tech Stack</h3>
      <ul class="experience-entry__tags" aria-label="Tech Stack">
        <li>FFmpeg</li>
        <li>H.264 / AV1</li>
        <li>UDP</li>
        <li>MQTT</li>
        <li>Packet Framing</li>
      </ul>
    </div>
  </div>
  <details class="experience-entry__details">
    <summary>Technical Details</summary>
<div class="experience-entry__details-content" markdown="1">

### Video Reception and Decoding

I wrote code to receive the official UDP video feed, parse its RoboMaster packet format, and pass the extracted H.264 stream to FFmpeg for hardware decoding. A teammate developed the FFmpeg/SVT-AV1 encoder for the 120 kbps custom data channel. I implemented decoding on the receiving side and connected it to the packet reassembly logic.

### MQTT Transport and Embedded Integration

I integrated MQTT reception for the 120 kbps custom data channel and routed incoming message payloads into the video reassembly pipeline. With guidance from a teammate, I contributed to the framing format and implemented fragmentation and reassembly for variable-length codec packets carried in 300-byte messages. The format uses message types, sequence numbers, and fragment-length markers to track packet boundaries with limited overhead. I also wrote the embedded forwarding code connecting the onboard computer to the video link.

I implemented and tested a buffered retransmission mechanism with fragment tracking for the MQTT video path. It provided little improvement in testing, so I left it out of the competition version.

### Testing and Debugging

I tested the full video path, from encoding and transport to reassembly and decoding, and investigated playback stalls caused by lost AV1 keyframe fragments. I also examined the latency added by CPU-only AV1 decoding on the available computer. Latency varied between tests, and the lowest observed delay could not be reproduced consistently.

I compared official-feed playback against the official client and observed approximately 150–200 ms of additional delay. These tests helped identify the remaining transport and decoding bottlenecks. Reliable playback of the custom video stream was not fully resolved.

</div>
  </details>
</article>

<article class="experience-entry">
  <h2 class="experience-entry__title">RoboMaster 2025 Infantry Robot</h2>
  <div class="experience-entry__layout">
    {% include image-carousel.html images=site.data.project_images.rm25_infantry label="RoboMaster 2025 Infantry Robot images" %}
    <div class="experience-entry__body">
      <dl class="experience-entry__meta">
        <dt>Year</dt><dd>2025</dd>
        <dt>My Role</dt><dd>Gimbal Firmware Development and Robot Tuning</dd>
      </dl>
      <p>During the 2025 RoboMaster season, I worked on embedded control and tuning for two HKUST ENTERPRIZE infantry robots: one competed in the University League (RM25UL), and the other in the University Championship (RM25UC). My main development responsibility was the gimbal firmware, covering aiming control, firing coordination, and integration with the onboard vision computer. Alongside robot tuning and troubleshooting, I maintained and extended the team's existing chassis power-control system (see <a href="#power-control-system">below</a>). This work involved translating operator and vision commands into coordinated robot behavior, testing the system on hardware, and resolving faults during preparation for competition.</p>
      <h3>Tech Stack</h3>
      <ul class="experience-entry__tags" aria-label="Tech Stack">
        <li>STM32G4</li>
        <li>FreeRTOS</li>
        <li>PID and Cascaded PID</li>
        <li>Gravity and Friction Compensation</li>
        <li>CAN / FDCAN</li>
        <li>UART</li>
        <li>IMU Sensor Fusion</li>
        <li>FSM</li>
      </ul>
    </div>
  </div>
  <details class="experience-entry__details">
    <summary>Technical Details</summary>
<div class="experience-entry__details-content" markdown="1">

### Platform and Embedded Architecture

The swerve-drive infantry robot used independent suspension, central ammunition feeding, and a two-axis gimbal. Two STM32G473 controllers running FreeRTOS handled gimbal and chassis tasks separately. They exchanged identical messages over Modbus on RS-485 and FDCAN at 1 kHz for redundancy. The chassis firmware handled steering and wheel commands, power limits, feeding, and operator status displays. Feed-motor control used cascaded PID, jam detection, and a brief reverse motion for recovery.

Drawing on TCP's handshake and acknowledgment mechanisms, I designed a flag-based protocol for one-shot commands. The receiver held its acknowledgment until the sender confirmed it, allowing the exchange to tolerate packet loss while preventing missed or duplicate command execution.

### Gimbal and Firing Control

I was primarily responsible for the gimbal firmware. It combined commands from the remote controller and referee video link, then selected manual or vision-generated aiming commands. PID control, friction compensation, and pitch-axis gravity compensation produced the motor commands. If a stall persisted, the controller briefly reversed the affected motor to help it recover.

Firing control coordinated the friction wheels, ammunition-feed position commands, vision-based fire requests, and the available heat budget. Heat is a virtual barrel-heat value tracked by the referee system and limited by competition rules. After testing revealed heat-estimation errors, I revised the heat calculation to use shot feedback from the referee system and added handling for missing feedback packets.

### Integration and Competition Tuning

I tested, tuned, and debugged two infantry robots for RM25UL and RM25UC. I checked aiming, firing, and chassis behavior on hardware, diagnosed integration faults, and conducted joint tests with the vision, hardware, and mechanical teams. I also independently diagnosed and repaired minor hardware faults during competition preparation.

</div>
  </details>
</article>

<article class="experience-entry">
  <h2 class="experience-entry__title" id="power-control-system">RoboMaster Power Control System</h2>
  <div class="experience-entry__layout">
    <!-- Project images can be added here when available. -->
    <div class="experience-entry__body">
      <dl class="experience-entry__meta">
        <dt>Year</dt><dd>2025</dd>
        <dt>My Role</dt><dd>Power Control Development and Maintenance</dd>
      </dl>
      <p>Building on the team's RM2024 power-control module, I adapted and extended the system for the 2025 season. I unified support for different chassis and motor types, revised model fitting, and added a supercapacitor-only mode. I also maintained and troubleshot the module so the current team could diagnose and repair faults without relying on the original developers.</p>
      <h3>Tech Stack</h3>
      <ul class="experience-entry__tags" aria-label="Tech Stack">
        <li>OOP</li>
        <li>Modeling</li>
        <li>RLS</li>
        <li>Power Allocation</li>
        <li>Energy Management</li>
      </ul>
    </div>
  </div>
  <details class="experience-entry__details">
    <summary>Technical Details</summary>
<div class="experience-entry__details-content" markdown="1">

### Development on the RM2024 Foundation

The inherited implementation used motor power estimation, recursive least squares (RLS), power allocation, and an energy feedback loop. I unified the separate chassis-specific implementations around a shared manager and motor groups using an object-oriented design. Each group encapsulated its motor-specific power model and allocation logic, allowing different motor types to be handled separately.

I revised the power model and adapted RLS to estimate model parameters for multiple motor groups. I also added a supercapacitor-only mode for the season's wireless charging setup. I analyzed regenerative braking and added an API, but this feature was not enabled in competition.

### Maintenance and Team Support

Alongside feature development, I maintained and updated the module and handled fault diagnosis so problems could be resolved within the current team without relying on the original developers for troubleshooting.

[Original RM2024 implementation by HKUST ENTERPRIZE](https://github.com/hkustenterprize/RM2024-PowerModule)

</div>
  </details>
</article>

## Early Engineering Explorations {#early-engineering-explorations}

<!-- Early projects: focus future descriptions on exploration and learning.
Reuse experience-entry with experience-entry--compact; use h3 for project titles
and h4 for content subheadings. Technical Details is optional: keep, remove or
copy the existing details block as needed. Dates below are confirmed years.
-->

<article class="experience-entry experience-entry--compact">
  <h3 class="experience-entry__title">Drone Visual Tracking and Automated Battery Replacement</h3>
  <div class="experience-entry__layout">
    {% include image-carousel.html images=site.data.project_images.drone label="Drone Visual Tracking and Automated Battery Replacement images" %}
    <div class="experience-entry__body">
      <dl class="experience-entry__meta">
        <dt>Year</dt><dd>2023</dd>
      </dl>
      <p>In this high-school team project, we explored a drone system intended to film an entire football match. YOLOv8 visual tracking and PID control directed the camera toward the ball. To extend operation beyond a single battery's flight time, we designed an automated station where the drone could land, exchange batteries, and resume filming. We bench-tested the ESP32-controlled replacement mechanism, but video latency and unstable landing remained obstacles to reliable operation.</p>
      <ul class="experience-entry__tags" aria-label="Tech Stack">
        <li>YOLOv8</li>
        <li>Python</li>
        <li>ESP32</li>
        <li>PID Control</li>
        <li>3D Printing</li>
      </ul>
    </div>
  </div>
  <details class="experience-entry__details">
    <summary>Technical Details</summary>
<div class="experience-entry__details-content" markdown="1">

#### Vision and Control

Two YOLOv8 models supported different stages of the filming cycle: tracking the football in flight and detecting the battery replacement station during landing. A computer processed the video feed from a DJI Spark, while an ESP32 relayed serial commands as Bluetooth keyboard inputs to an Android emulator. PID control adjusted the camera direction and landing alignment.

#### Docking and Battery Replacement

To support repeated flights throughout a match, the custom station used 3D-printed parts, a linear rail, and a stepper motor to remove and insert batteries. Bench tests covered battery handling and restarting the drone. Video latency and ground turbulence made precise landing unreliable. A mechanical alignment anchor and an additional camera were added and tested, but the revised landing approach was not yet stable.

</div>
  </details>
</article>

<article class="experience-entry experience-entry--compact">
  <h3 class="experience-entry__title">Autonomous Jumping Robot</h3>
  <div class="experience-entry__layout">
    {% include image-carousel.html images=site.data.project_images.jumping_robot label="Autonomous Jumping Robot images" %}
    <div class="experience-entry__body">
      <dl class="experience-entry__meta">
        <dt>Year</dt><dd>2022</dd>
      </dl>
      <p>Working with a team, I explored autonomous obstacle jumping using a spring-powered robot platform. An ESP32-C3 used ToF distance sensing to trigger jumps and gyroscope feedback with PID control to correct the driving direction. The project gave me early experience in embedded programming, sensor integration, and assembling custom 3D-printed parts.</p>
      <ul class="experience-entry__tags" aria-label="Tech Stack">
        <li>ESP32</li>
        <li>C/C++</li>
        <li>I2C</li>
        <li>IMU</li>
        <li>ToF Sensing</li>
        <li>PID Control</li>
        <li>PWM</li>
      </ul>
    </div>
  </div>
  <details class="experience-entry__details">
    <summary>Technical Details</summary>
<div class="experience-entry__details-content" markdown="1">

#### Hardware and Mechanical Design

The robot combined a spring-powered jumping platform with a XIAO ESP32-C3, VL53L0X ToF sensors, and an MPU9250 IMU. Custom connectors were modeled in SolidWorks and 3D-printed, with carbon-fiber plates used in the assembly.

#### Embedded Control

Software developed in Arduino IDE monitored obstacle distance and triggered the jumping sequence. Gyroscope measurements provided heading feedback for PID correction, while PWM signals controlled the motor drivers. Testing also exposed unstable gyroscope readings during sustained acceleration, leading to a drive-and-brake sequence. The work focused on integrating sensing, embedded control, and the jumping mechanism into an autonomous prototype.

</div>
  </details>
</article>

<article class="experience-entry experience-entry--compact">
  <h3 class="experience-entry__title">Drone-Based PM2.5 Monitoring System</h3>
  <div class="experience-entry__layout">
    {% include image-carousel.html images=site.data.project_images.pm25_2017 label="Drone-Based PM2.5 Monitoring System images" %}
    <div class="experience-entry__body">
      <dl class="experience-entry__meta">
        <dt>Year</dt><dd>2017</dd>
      </dl>
      <p>This was one of my earliest explorations of embedded systems during primary school. Motivated by Beijing's severe smog at the time, I built an Arduino UNO-based drone payload to measure PM2.5 concentrations at different heights, alongside temperature and GPS data. Measurements were logged to an SD card and transmitted wirelessly to a computer. Using existing libraries, I learned to connect and debug multiple sensors and encountered microcontroller memory limits when combining their programs.</p>
      <h4>Tech Stack</h4>
      <ul class="experience-entry__tags" aria-label="Tech Stack">
        <li>Arduino UNO</li>
        <li>C/C++</li>
        <li>GPS</li>
        <li>SD Card</li>
        <li>ZigBee</li>
      </ul>
    </div>
  </div>
  <details class="experience-entry__details">
    <summary>Technical Details</summary>
<div class="experience-entry__details-content" markdown="1">

#### Hardware and Data Collection

The payload combined an SDS011 particulate sensor, a u-blox NEO-6M GPS module, and an MS5611 pressure and temperature sensor on a DJI Matrice 100. UART and I2C handled sensor communication; SPI connected the SD card. ZigBee provided a wireless serial link to a LabVIEW interface for viewing measurements and selecting sampling modes.

#### Integration and Testing

Each sensor worked individually, but integrating the programs exposed the Arduino UNO's memory constraints. With guidance, I optimized the program so the modules could work together. Flight tests collected measurements at different heights, with SD logging retaining data beyond the wireless link's range.

#### Field Measurements

Flight measurements in October–December 2016 covered heights of 0–30 m. Several sessions showed an overall decrease in PM2.5 readings with height, while others had flatter profiles or local peaks. These exploratory profiles captured conditions during the test sessions and provided a practical demonstration of collecting measurements across different heights and times.

</div>
  </details>
</article>

# 🔬 Research Experience {#research-experience}

<article class="experience-entry">
  <h2 class="experience-entry__title">LLM-Driven Multimodal Closed-Loop Screw Assembly and Fault Recovery with a Six-Axis Robot Arm <span class="experience-entry__status">Ongoing</span></h2>
  <div class="experience-entry__layout">
    <!-- Research Image / GIF / Video: add optional experience-entry__media here. -->
    <div class="experience-entry__body">
      <dl class="experience-entry__meta">
        <dt>Duration</dt><dd>Sep 2026 – Present</dd>
        <dt>Institution</dt><dd>HKUST</dd>
        <dt>Program</dt><dd>Undergraduate Research Opportunities Program (UROP)</dd>
        <dt>Supervisor</dt><dd>Prof. Yajing Shen</dd>
      </dl>
      <p>This project investigates multimodal perception, closed-loop control, and LLM-based fault recovery for autonomous screw assembly using a six-axis robotic arm.</p>
      <h3>Research Topics</h3>
      <ul class="experience-entry__tags" aria-label="Research Topics">
        <li>Robotic Manipulation</li>
        <li>Multimodal Perception</li>
        <li>Vision-Force Fusion</li>
        <li>Closed-Loop Control</li>
        <li>Large Language Models</li>
      </ul>
    </div>
  </div>
  <details class="experience-entry__details">
    <summary>Research Details</summary>
<div class="experience-entry__details-content" markdown="1">

<!-- Optional sections: Research Objective, Methodology, My Contributions,
Experimental Setup, Results, Current Progress, Additional Figures / Videos.
Add verified content with ### headings here. This research is ongoing;
distinguish objectives and planned experiments from achieved results. -->

</div>
  </details>
</article>

# 🎖 Honors and Awards {#honors-and-awards}

## Scholarships

- *2025/26*, HKUST Scholarship Scheme for Continuing Undergraduate Students — **HKD 40,000**.
- *2025/26*, HKSAR Government Scholarship Fund – Talent Development Scholarship — **HKD 10,000**.

## Academic Honors

- *Fall 2025*, HKUST School of Engineering Dean's List.
- *Spring 2025*, HKUST School of Engineering Dean's List.
- *Fall 2024*, HKUST School of Engineering Dean's List.

## Competition Awards

- *2026*, RoboMaster University Championship – Northern Division, **First Prize**.
- *2026*, RoboMaster University League – Anhui Site, **Second Prize**.
- *2025*, RoboMaster University Championship – National Competition, **Second Prize**.
- *2025*, RoboMaster University League – Zhejiang Site, **First Prize**.
- *2023*, RDFZ Project-Based Learning, **First Prize**.
- *2022*, 40th Beijing Student Science Festival – High School Robotics Competition, **First Prize**.

# 🌱 Beyond Engineering {#beyond-engineering}

<!--
Add personal reflections and interests here as ordinary Markdown paragraphs.
For photos, add a Markdown image with a real URL and descriptive alt text,
followed by a separate italicized caption paragraph. HTML figure and figcaption
are also supported. Leave blank lines between paragraphs, images and captions.
Add, remove or reorder content freely; no project component is needed.
-->
