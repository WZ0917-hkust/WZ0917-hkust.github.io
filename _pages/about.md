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

My research interests lie broadly in robotics, particularly in aerial robotics, robotic system design, dynamics and control, and learning-based control. I aim to explore how novel robot designs and control strategies can work together to enable new capabilities in complex and dynamic environments.

I am open to research opportunities and collaborations in robotics. Feel free to reach out via email!

# 📖 Education {#education}

- *Spring 2027*, École Polytechnique Fédérale de Lausanne (EPFL), Incoming Exchange Student.
- *Sep 2024 – Present*, Hong Kong University of Science and Technology (HKUST), BEng in Computer Engineering, Extended Major in Artificial Intelligence, Minor in Robotics. CGA: 3.886/4.3.
- *Sep 2021 – Jun 2024*, The High School Affiliated to Renmin University of China (RDFZ).

# 🛠️ Engineering Projects {#engineering-projects}

<details>
<summary><strong><i class="fas fa-info-circle" aria-hidden="true"></i> About RoboMaster</strong></summary>

<p><a href="https://www.robomaster.com/">RoboMaster</a> is a university robotics competition initiated by DJI, in which student teams independently design, build, and operate multiple types of robots to compete in real-time, team-based matches. Different robots have specialized roles, including infantry, engineering, aerial, autonomous sentry, and dart systems. Teams must coordinate their robots to complete tactical objectives and attack or defend their bases.</p>

<p>The competition combines manual operation with autonomous robotic functions and involves a wide range of engineering disciplines, including mechanical design, electronics, embedded systems, computer vision, automatic control, autonomous navigation, and communication systems. Each season involves a complete engineering development cycle, from initial design and prototyping to system integration, field testing, iterative refinement, and competition operation.</p>

<p>I have been a member of <a href="https://www.hkustenterprize.com/">HKUST ENTERPRIZE</a>, the university's RoboMaster team, since the RoboMaster 2025 season. The following projects represent some of my contributions to the team over the past two years.</p>

<p><small>Both linked websites are in Chinese.</small></p>

</details>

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
        <dt>My Role</dt><dd>Mechanical, Hardware, Embedded Software, and Vision Development</dd>
      </dl>
      <p>I am developing a guided-dart prototype for future RoboMaster seasons, from the airframe and electronics to onboard sensing and vision. The design has evolved through mechanical and PCB revisions, with a dedicated microcontroller handling sensing and actuation alongside a Linux-based vision processor. I am also investigating flight control through aerodynamic modeling and simulation. Controller training and evaluation have been carried out in simulation; onboard deployment and flight validation are still pending.</p>
      <h3>Tech Stack</h3>
      <ul class="experience-entry__tags" aria-label="Tech Stack">
        <li>STM32G4/H7</li>
        <li>RV1106</li>
        <li>Embedded Linux</li>
        <li>Hardware-Accelerated Vision</li>
        <li>State Estimation</li>
        <li>Data Logging</li>
        <li>KiCad</li>
        <li>Soldering</li>
        <li>OpenFOAM</li>
        <li>SolidWorks</li>
      </ul>
    </div>
  </div>
  <details class="experience-entry__details">
    <summary>Technical Details</summary>
<div class="experience-entry__details-content" markdown="1">

### Onboard Vision

I designed custom vision boards for both the STM32H7-based and RV1106-based generations. For the RV1106 version, I developed the SC035HGS Linux camera driver and modified the device tree to enable high-frame-rate capture on a board designed to fit inside the dart. This involved configuring camera registers and adjusting the color response.

To handle detection alongside high-frame-rate recording, I separated capture, detection, and recording into threads with double buffering. The detector uses hardware-accelerated image operators; debugging a threshold-output issue removed spurious connected components. In tests, detection took approximately 10 ms per frame while video recording remained active.

### Mechanical and Hardware Iteration

I designed two versions of the airframe in SolidWorks and built both prototypes. The first version was printed in TPU as a single assembly with print-in-place pivot joints. Cords linked the servos to the control surfaces, but the fins detached easily and the cord linkages complicated disassembly. The second version uses direct servo linkages and combines TPU, carbon-fiber plates, and CNC-machined aluminum parts to improve impact resistance and overall rigidity while making repairs easier.. The prototype and CAD model show this second version.

Across three PCB generations, I explored different vision solutions, from OpenMV to a bare-metal STM32H7 implementation and then to the RV1106. The power-switching design evolved from a simple on/off switch to a power-latching circuit, and finally to power latching with independently switchable power domains. I also tried different power-distribution methods, IMUs, and servos, and tested and debugged each board revision. Battery indication and low-battery shutdown were implemented with visual and audible notifications.

### Sensing and Embedded Control

The STM32G4 handles sensing and actuation separately from vision processing. I implemented interrupt-driven IMU sampling at 7.68 kHz, using sensor timestamps when integrating angular rate, and ran an error-state Kalman filter at 960 Hz to fit the processing budget. I tested the existing FusionAHRS implementation, which also performed well.

A logger starts automatically when acceleration-based launch detection triggers, giving flight records a consistent starting point. Under FreeRTOS, I profiled the combined load of attitude estimation and flash logging; circular DMA handles the WS2812 status LEDs without generating their waveform in software.

### Flight Data and Reconstruction

To examine what happened during a launch, I built a NOR flash logger for timestamped IMU samples, servo commands, and attitude estimates. A circular buffer separates data collection from a 10 Hz task that writes CRC16-protected frames in page-sized chunks. Sector headers identify flight sessions and track erase counts.

I wrote desktop tools to retrieve logs via SEGGER RTT over a J-Link debug connection, check their integrity, and reconstruct flight motion for comparison with video. During retrieval, a host heartbeat keeps the QSPI flash in read-only, memory-mapped mode; the firmware resumes normal operation after disconnection.

### Aerodynamic Modeling and Flight Control

Alongside the prototype, I conducted OpenFOAM CFD simulations and explored fitting nonlinear aerodynamic models using polynomial and Gaussian process regression. I also worked on six-degree-of-freedom flight simulation and compared classical and learning-based control approaches through repeated training and evaluation runs.

This work has included experiments with differentiable physics and GPU computation, with AI-assisted programming used throughout development. The control work remains at the simulation stage; onboard deployment and flight validation are still pending.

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
      <p>I was involved in the development of a spring-powered dart launcher for the 2026 RoboMaster season, focusing on embedded software and vision integration. My work covered the launch sequence, calibration, per-dart tuning, and operator tools. Outdoor testing was a substantial part of the project: I worked with the mechanical team to trace feeding failures, inconsistent launch behavior, and the effects of spring hysteresis, then revised the control sequence and supported mechanical adjustments.</p>
      <h3>Tech Stack</h3>
      <ul class="experience-entry__tags" aria-label="Tech Stack">
        <li>STM32G4</li>
        <li>FreeRTOS</li>
        <li>FSM</li>
        <li>PID and Cascaded PID</li>
        <li>OpenCV</li>
        <li>Calibration</li>
      </ul>
    </div>
  </div>
  <details class="experience-entry__details">
    <summary>Technical Details</summary>
<div class="experience-entry__details-content" markdown="1">

### Launcher Control and Calibration

Using the team's Core framework under FreeRTOS, I rewrote most of the launcher application, referring to the previous season's code during development. I wrote device-control and sensor-acquisition code and organized loading, spring tensioning, and firing into operating and calibration state machines. A 13-point calibration relates lead-screw displacement to spring force. I reworked per-dart tuning and parameter storage to translate impact-point adjustments into actuator targets and aiming offsets, retaining the previous season's duplicate flash copies and integrity check.

Spring hysteresis became a recurring problem in testing: force control repeatedly stretched and relaxed the springs, causing force fluctuations that sometimes prevented firing. I revised the sequence to use calibration data collected while relaxing the springs and to control lead-screw position. Other debugging work included serializing servo commands through FreeRTOS queues, filtering force readings using lead-screw position, and smoothing velocity feedback with a tracking differentiator.

### Vision and Test Tools

I adapted the previous season's target detector for yaw control and built an interface for monitoring launcher states and adjusting per-dart parameters. Subsystem logs helped trace behavior after each test.

### Field Testing and Documentation

During repeated outdoor launch tests, I worked with the mechanical team to investigate feeding failures, nose-down departures, and roll after launch. We adjusted the loading guides and tail support, improving feeding reliability and launch accuracy. At the end of the season, I wrote technical documentation for the system.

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
      <p>I developed the receiving and communication software for a custom RoboMaster video client. It supported the official H.264 feed and an AV1 stream over the 120 kbps custom data channel, using an encoder developed by a teammate. My focus was getting video through the constrained link and into the decoder. The custom stream was playable, though packet loss and decoding overhead caused intermittent stalls and fluctuating latency.</p>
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

### Video Reception and Transport

For the official feed, I parsed RoboMaster UDP packets and passed the H.264 stream to FFmpeg for hardware decoding. For the custom channel, I connected MQTT reception to AV1 packet reassembly and decoding; a teammate developed the FFmpeg/SVT-AV1 encoder.

With guidance from a teammate, I contributed to the framing format and implemented fragmentation and reassembly so variable-length codec packets could travel in 300-byte messages. Message types, sequence numbers, and fragment-length markers track packet boundaries. I also wrote the embedded forwarding code between the onboard computer and the video link.

### Testing and Limitations

The official H.264 feed played reliably, with approximately 150–200 ms of additional delay relative to the official client.

The custom AV1 stream was playable, but latency fluctuated and playback stalled intermittently. End-to-end testing identified lost keyframe fragments and CPU-only AV1 decoding on the available computer as sources of these problems. I implemented and tested buffered retransmission with fragment tracking for this stream, but the improvement was small, so it was omitted from the competition version.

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
      <p>I developed gimbal firmware and helped test and tune two infantry robots for the 2025 RoboMaster season: one competed in the University League (RMUL2025), the other in the University Championship (RMUC2025). My work covered operator-command handling, aiming and firing control, and integration with the onboard vision computer, alongside joint testing with the vision, hardware, and mechanical teams. I also maintained and extended the chassis power-control system (see <a href="#power-control-system">below</a>).</p>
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

### Embedded Architecture and Communication

On the swerve-drive robot, two STM32G473 controllers running FreeRTOS handled gimbal and chassis tasks separately, exchanging identical messages over RS-485/Modbus and FDCAN at 1 kHz for redundancy.

For commands that must execute once, I designed a flag-based protocol drawing on TCP's handshake and acknowledgment mechanisms. The receiver held its acknowledgment until the sender confirmed it, allowing retries after packet loss without repeating the command.

### Operator Input and Robot Control

I implemented state-machine transitions for operator keyboard commands, translating inputs into motor targets and other subsystem commands. The control logic also rejected unsafe operations to reduce risks such as tipping over.

For automatic aiming, the onboard vision computer supplied aiming targets and fire requests; my firmware handled their integration and execution. Gimbal control used PID with friction and gravity compensation. I also implemented chassis gravity compensation on the RMUL2025 robot and, after validating it, passed the approach to the teammate responsible for the RMUC2025 chassis firmware for integration.

Firing logic coordinated the friction wheels, ammunition-feed commands, vision fire requests, and the permitted heat budget. The feed-motor controller used cascaded PID and a brief reverse motion to clear jams.

Heat is a virtual barrel-heat value tracked by the referee system and limited by competition rules. Testing exposed estimation errors, so I revised the calculation to use referee shot feedback and handle missing feedback packets.

### Integration and Competition Tuning

Preparing the two robots for RMUL2025 and RMUC2025 involved repeated hardware tests of aiming, firing, and chassis behavior. I worked with the vision, hardware, and mechanical teams to diagnose integration faults and tune the robots, and independently repaired minor hardware problems during competition preparation.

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

### Extending the Existing Module

The RM2024 module already provided motor power estimation, recursive least squares (RLS), power allocation, and energy feedback. I used an object-oriented programming design to reorganize the chassis-specific implementations around a shared manager and motor groups, with each group encapsulating its own power model and allocation logic.

I revised the power model and adapted RLS for multiple motor groups, then added a supercapacitor-only mode for the season's wireless charging setup. Using a mathematical model, I analyzed regenerative braking to identify the speed threshold above which rapid deceleration would yield the greatest energy return. I added an API for this work, though the feature was not enabled in competition.

### Maintenance

I also kept the module updated and handled fault diagnosis so the current team could resolve problems without calling back the original developers.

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
      <h4>Tech Stack</h4>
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
      <h4>Tech Stack</h4>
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
    {% include image-carousel.html images=site.data.project_images.urop_screw label="Robotic screw assembly research images" blur=true %}
    <div class="experience-entry__body">
      <dl class="experience-entry__meta">
        <dt>Duration</dt><dd>Sep 2026 – Present</dd>
        <dt>Institution</dt><dd>HKUST</dd>
        <dt>Program</dt><dd>Undergraduate Research Opportunities Program (UROP)</dd>
        <dt>Supervisor</dt><dd>Prof. Yajing Shen</dd>
      </dl>
      <!-- <p>This project investigates multimodal perception, closed-loop control, and LLM-based fault recovery for autonomous screw assembly using a six-axis robotic arm.</p> -->
      <p style="color: gray; font-style: italic;">
        Research is ongoing. Further details will be shared when available.
      </p>
      <h3>Research Topics</h3>
      <ul class="experience-entry__tags" aria-label="Research Topics">
        <li>Robotic Manipulation</li>
        <li>Visual Servoing</li>
        <li>Vision-Force Fusion</li>
        <li>Stereo Vision</li>
        <li>LLM-Based Optimization</li>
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

### [Stay tuned...]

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
## Sports

I enjoy badminton, football, swimming, skiing, and hiking. I also play a little frisbee and tennis—I'm still learning, but always happy to join a game.

## Photography

{% include photo-albums.html %}
