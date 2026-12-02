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
      <!--
      <dl class="experience-entry__meta">
        <dt>Duration</dt><dd>TODO</dd>
        <dt>Organization / Team</dt><dd>TODO</dd>
        <dt>My Role</dt><dd>TODO</dd>
      </dl>
      <p>TODO: Project Overview.</p>
      <h3>Tech Stack</h3>
      <ul class="experience-entry__tags" aria-label="Tech Stack">
        <li>TODO</li>
      </ul>
      -->
    </div>
  </div>
  <details class="experience-entry__details">
    <summary>Technical Details</summary>
<div class="experience-entry__details-content" markdown="1">

<!-- Optional sections: System Architecture, Hardware, Software, Algorithms,
Control, Mechanical Design, System Integration, Testing and Results,
Additional Images / Videos. Add verified content with ### headings here. -->

</div>
  </details>
</article>

<article class="experience-entry">
  <h2 class="experience-entry__title">RoboMaster 2026 Dart System</h2>
  <div class="experience-entry__layout">
    {% include image-carousel.html images=site.data.project_images.rm26_dart label="RoboMaster 2026 Dart System images" %}
    <div class="experience-entry__body">
      <!--
      <dl class="experience-entry__meta">
        <dt>Duration</dt><dd>TODO</dd>
        <dt>Organization / Team</dt><dd>TODO</dd>
        <dt>My Role</dt><dd>TODO</dd>
      </dl>
      <p>TODO: Project Overview.</p>
      <h3>Tech Stack</h3>
      <ul class="experience-entry__tags" aria-label="Tech Stack">
        <li>TODO</li>
      </ul>
      -->
    </div>
  </div>
  <details class="experience-entry__details">
    <summary>Technical Details</summary>
<div class="experience-entry__details-content" markdown="1">

<!-- Optional sections: System Architecture, Hardware, Software, Algorithms,
Control, Mechanical Design, System Integration, Testing and Results,
Additional Images / Videos. Add verified content with ### headings here. -->

</div>
  </details>
</article>

<article class="experience-entry">
  <h2 class="experience-entry__title">RoboMaster 2026 Custom Client</h2>
  <div class="experience-entry__layout">
    <!-- Project Image / GIF / Video: add optional experience-entry__media here. -->
    <div class="experience-entry__body">
      <!--
      <dl class="experience-entry__meta">
        <dt>Duration</dt><dd>TODO</dd>
        <dt>Organization / Team</dt><dd>TODO</dd>
        <dt>My Role</dt><dd>TODO</dd>
      </dl>
      <p>TODO: Project Overview.</p>
      <h3>Tech Stack</h3>
      <ul class="experience-entry__tags" aria-label="Tech Stack">
        <li>TODO</li>
      </ul>
      -->
    </div>
  </div>
  <details class="experience-entry__details">
    <summary>Technical Details</summary>
<div class="experience-entry__details-content" markdown="1">

<!-- Optional sections: System Architecture, Hardware, Software, Algorithms,
Control, Mechanical Design, System Integration, Testing and Results,
Additional Images / Videos. Add verified content with ### headings here. -->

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
        <dt>Team</dt><dd>HKUST RoboMaster Team ENTERPRIZE</dd>
        <dt>My Role</dt><dd>Gimbal Embedded Development and Robot Tuning</dd>
      </dl>
      <p>During the 2025 RoboMaster season, I worked on embedded control and tuning for two HKUST ENTERPRIZE infantry robots: one competed in the University League (RM25UL), and the other in the University Championship (RM25UC). My main development responsibility was the gimbal firmware, covering aiming control, firing coordination, and integration with the onboard vision computer. I also worked on robot tuning and troubleshooting, and maintained and extended the team's existing chassis power-control system (see <a href="#power-control-system">below</a>). This work involved translating operator and vision commands into coordinated robot behavior, testing the system on hardware, and resolving faults during preparation for competition.</p>
      <h3>Tech Stack</h3>
      <ul class="experience-entry__tags" aria-label="Tech Stack">
        <li>STM32G4</li>
        <li>FreeRTOS</li>
        <li>PID</li>
        <li>Cascaded PID</li>
        <li>CAN/FDCAN</li>
        <li>UART</li>
        <li>IMU Fusion</li>
        <li>FSM</li>
      </ul>
    </div>
  </div>
  <details class="experience-entry__details">
    <summary>Technical Details</summary>
<div class="experience-entry__details-content" markdown="1">

### Platform and Embedded Architecture

The swerve-drive infantry robot used independent suspension, central ammunition feeding, and a two-axis gimbal. Two STM32G473 controllers ran FreeRTOS, separating gimbal and chassis tasks. They exchanged the same messages over RS-485/Modbus and FDCAN at 1 kHz, providing redundant communication paths. Drawing on TCP's handshake and acknowledgment mechanisms, I designed a flag-based protocol for one-shot commands. The receiver held its acknowledgment until the sender confirmed it, allowing the exchange to tolerate packet loss while preventing missed or duplicate command execution.

### Gimbal and Firing Control

My main responsibility was gimbal embedded development. The firmware combined remote-control and referee video-link inputs, then selected manual or vision-generated aiming commands. PID control, friction compensation, and pitch-axis gravity compensation produced the motor commands. Persistent stalls triggered a brief reverse movement to help recover.

Firing control coordinated the friction wheels, ammunition-feed position commands, vision fire requests, and the available heat budget. Here, heat is a virtual barrel-heat value tracked by the referee system and constrained by competition rules. After testing revealed occasional heat-estimation errors, I revised the logic to use referee-system shot feedback and added handling for missing packets to improve reliability and keep firing within the heat limit.

### Integration and Competition Tuning

I conducted on-robot testing, tuning, and debugging for two infantry robots used in RM25UL and RM25UC. This included testing aiming, firing, and chassis behavior, locating faults, and fixing issues found during integration. I worked with the vision, hardware, and mechanical teams on joint testing and independently diagnosed and repaired minor hardware faults during competition preparation.

At the system level, the chassis firmware handled steering and wheel commands, power limits, feeding, and operator status displays. Feed-motor control used cascaded PID with jam detection and a small reverse action for recovery. 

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
        <dt>Team</dt><dd>HKUST RoboMaster Team ENTERPRIZE</dd>
        <dt>My Role</dt><dd>Power Control Development and Maintenance</dd>
      </dl>
      <p>Building on the team's RM2024 power-control module, I adapted and extended the system for the 2025 season while taking responsibility for its ongoing maintenance. The work covered shared support for different chassis and motor types, updated model fitting, and a supercapacitor-only operating mode. I also maintained the working knowledge needed to diagnose and repair faults within the current team, reducing reliance on the original developers for competition support.</p>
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

The inherited implementation used motor power estimation, recursive least squares (RLS), power allocation, and an energy feedback loop. My 2025 work unified the separate chassis-specific implementations around a shared manager and motor groups using an object-oriented design. Each group stored its own motor model and allocation logic, allowing different motor types to be handled separately.

I revised the power model and adapted RLS to fit multiple groups. I also added a supercapacitor-only mode for the season's wireless charging setup. Regenerative braking was investigated and an API was prepared, but it was not enabled in competition.

### Maintenance and Team Support

Alongside development, I maintained and updated the module so faults could be diagnosed and repaired by the current team without depending on the original developers returning to troubleshoot.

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
