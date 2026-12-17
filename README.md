<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.png">
    <img alt="Tam K. Pham (White Fox): I study why robot policies fail and build tools that make generalist robots reliable" src="assets/banner-light.png" width="100%">
  </picture>
</p>

<p align="center">
  <a href="https://orcid.org/0009-0003-0615-0261"><img alt="ORCID" src="https://img.shields.io/badge/ORCID-0009--0003--0615--0261-a6ce39?logo=orcid&logoColor=white"></a>
  <a href="https://www.linkedin.com/in/ktam-pham"><img alt="LinkedIn" src="https://img.shields.io/badge/LinkedIn-ktam--pham-0a66c2"></a>
  <a href="https://www.hcmus.edu.vn/"><img alt="HCMUS" src="https://img.shields.io/badge/HCMUS-Information%20Technology-5d6670"></a>
</p>

Second-year IT student at **University of Science, VNU-HCM (HCMUS)**, working on **embodied AI**. Robots are starting to run on large learned policies, and the question I care about is the one that decides whether they leave the lab: *when a robot policy fails, where was the failure decided, and what would have prevented it?*

## Now

**Reliability of vision-language-action (VLA) robot policies.** I am building infrastructure to replay robot rollouts exactly and study, at the level of individual decisions, where success or failure is decided. Experiments run on open VLA models in simulated manipulation benchmarks. Work in progress; code and results will be released with the preprint.

## Where I am heading

- **Generalist and humanoid robots**: policies that handle many tasks and bodies, and the tooling needed to trust them outside the lab.
- **World models**: learned simulators as a place to test, stress and improve robot policies before they touch real hardware.
- **Reliability as engineering**: measuring and repairing rare failures instead of reporting average success rates.

## Earlier research

Before moving to embodied AI I worked on several machine-learning projects; the manuscripts are under review, so I describe them by area only.

<table>
<tr>
<td width="50%" valign="top">

**Internet measurement**<br>
Ranking methods for relating network address spaces, with a pre-registered evaluation protocol.

</td>
<td width="50%" valign="top">

**Speech AI for education**<br>
Interpretable models that predict speaking scores from speech recognition output.

</td>
</tr>
<tr>
<td valign="top">

**Machine learning for proteins**<br>
Benchmark design and data leakage in protein fitness prediction.

</td>
<td valign="top">

**Vision–language models**<br>
Evaluation methodology for cost-aware routing between models.

</td>
</tr>
</table>

## Projects

<table>
<tr>
<td width="50%"><a href="https://github.com/AI-WFox/ai-invoice-extractor"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/card-ai-invoice-extractor-dark.png"><img alt="ai-invoice-extractor: invoices to structured data with checks and a review queue" src="assets/card-ai-invoice-extractor-light.png" width="100%"></picture></a></td>
<td width="50%"><a href="https://github.com/AI-WFox/remotectrl-public"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/card-remotectrl-public-dark.png"><img alt="remotectrl: consent-first LAN remote-control platform" src="assets/card-remotectrl-public-light.png" width="100%"></picture></a></td>
</tr>
</table>

<details>
<summary><b>Earlier projects</b></summary>
<br>

| Project | What it is |
| --- | --- |
| [waste-sorter](https://github.com/AI-WFox/waste-sorter) | 7-class waste classifier (VGG16) driving an ESP32 sorting bin; high-school science fair, 2023 |
| [drowsiness-detection](https://github.com/AI-WFox/drowsiness-detection) | Real-time drowsiness alert from facial landmarks and the eye aspect ratio |
| [student-matching](https://github.com/AI-WFox/student-matching) | Study-partner matching with hard filters and sentence-embedding similarity |
| [Mummy_Maze](https://github.com/AI-WFox/Mummy_Maze) | Maze game in C++23 and SDL3 with an FSM + BFS monster AI and undo/redo |

</details>

## Toolbox

| | |
| --- | --- |
| **Robot learning** | LeRobot · MuJoCo · robosuite · robomimic · LIBERO |
| **ML and data** | Python · PyTorch · Hugging Face · scikit-learn · OpenCV · pandas |
| **Building** | FastAPI · React · Streamlit · C++ · SQLite |
| **Shipping** | Git · GitHub Actions · pytest · Docker · LaTeX |
