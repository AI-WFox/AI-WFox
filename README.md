<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.png">
    <img alt="Tam Pham (White Fox): I build and evaluate ML systems, from research question to working software" src="assets/banner-light.png" width="100%">
  </picture>
</p>

<p align="center">
  <a href="https://github.com/AI-WFox/trajlint"><img alt="trajlint stars" src="https://img.shields.io/github/stars/AI-WFox/trajlint?style=flat&label=trajlint%20stars&color=1f6f8b"></a>
  <a href="https://ai-wfox.github.io/trajlint/board/"><img alt="Robot data health board" src="https://img.shields.io/badge/health%20board-256%20datasets-1f6f8b"></a>
  <img alt="HCMUS" src="https://img.shields.io/badge/HCMUS-IT%2C%20year%202-5d6670">
  <img alt="Ho Chi Minh City" src="https://img.shields.io/badge/based%20in-Ho%20Chi%20Minh%20City-5d6670">
  <a href="https://github.com/AI-WFox?tab=followers"><img alt="followers" src="https://img.shields.io/github/followers/AI-WFox?style=flat&color=2d7a4e"></a>
</p>

<p align="center">
  <a href="#now"><b>Now</b></a> ·
  <a href="#research"><b>Research</b></a> ·
  <a href="#projects"><b>Projects</b></a> ·
  <a href="#toolbox"><b>Toolbox</b></a>
</p>

Second-year IT student at **University of Science, VNU-HCM (HCMUS)**. I take technical problems from the research question to working software, and I keep coming back to one question: *how do we know a model or a dataset is silently wrong before anyone relies on it?*

## Now

**[trajlint](https://github.com/AI-WFox/trajlint)** is an open-source data-quality linter for robot-learning datasets (LeRobot format). It scans a dataset, flags dead recordings, bad merges and frozen sensors, and removes them before training. A public [health board](https://ai-wfox.github.io/trajlint/board/) runs it over the most-used datasets on the Hugging Face Hub.

<p align="center">
  <a href="https://github.com/AI-WFox/trajlint">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/stats-dark.png">
      <img alt="127,678 episodes checked across 256 datasets; 11 datasets with broken episodes; PushT success 28.3% to 35.3% over 3 seeds; 20 checks" src="assets/stats-light.png" width="100%">
    </picture>
  </a>
</p>

The PushT number is a controlled experiment (diffusion policy, 3 seeds × 100 evaluation episodes, filtered vs. corrupted training data). With p ≈ 0.07 it is reported as a trend, not a claim.

## Research

Several manuscripts are currently under review, so I describe them by area only.

<table>
<tr>
<td width="50%" valign="top">

**🌐 Internet measurement**<br>
Ranking methods for relating network address spaces, with a pre-registered evaluation protocol.

</td>
<td width="50%" valign="top">

**🎙️ Speech AI for education**<br>
Interpretable models that predict speaking scores from speech recognition output.

</td>
</tr>
<tr>
<td valign="top">

**🧬 Machine learning for proteins**<br>
Benchmark design and data leakage in protein fitness prediction.

</td>
<td valign="top">

**👁️ Vision–language models**<br>
Evaluation methodology for cost-aware routing between models.

</td>
</tr>
</table>

## Projects

<table>
<tr>
<td width="50%"><a href="https://github.com/AI-WFox/trajlint"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/card-trajlint-dark.png"><img alt="trajlint: finds broken episodes in robot-learning datasets" src="assets/card-trajlint-light.png" width="100%"></picture></a></td>
<td width="50%"><a href="https://github.com/AI-WFox/ai-invoice-extractor"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/card-ai-invoice-extractor-dark.png"><img alt="ai-invoice-extractor: invoices to structured data with checks and a review queue" src="assets/card-ai-invoice-extractor-light.png" width="100%"></picture></a></td>
</tr>
<tr>
<td><a href="https://github.com/AI-WFox/remotectrl-public"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/card-remotectrl-public-dark.png"><img alt="remotectrl: consent-first LAN remote-control platform" src="assets/card-remotectrl-public-light.png" width="100%"></picture></a></td>
<td><a href="https://github.com/AI-WFox/waste-sorter"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/card-waste-sorter-dark.png"><img alt="waste-sorter: camera-based waste sorting bin" src="assets/card-waste-sorter-light.png" width="100%"></picture></a></td>
</tr>
<tr>
<td><a href="https://github.com/AI-WFox/drowsiness-detection"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/card-drowsiness-detection-dark.png"><img alt="Drowsiness detection from facial landmarks" src="assets/card-drowsiness-detection-light.png" width="100%"></picture></a></td>
<td><a href="https://github.com/AI-WFox/student-matching"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/card-student-matching-dark.png"><img alt="Student matching with sentence embeddings" src="assets/card-student-matching-light.png" width="100%"></picture></a></td>
</tr>
</table>

Also: [Mummy_Maze](https://github.com/AI-WFox/Mummy_Maze), a maze game in C++23 and SDL3 with an FSM + BFS monster AI and undo/redo.

## Toolbox

| | |
| --- | --- |
| **ML and data** | Python · PyTorch · Hugging Face · scikit-learn · OpenCV · pandas |
| **Building** | FastAPI · React · Streamlit · C++ · SQLite |
| **Shipping** | Git · GitHub Actions · pytest · Docker · LaTeX |

<sub>Off the keyboard: a Ragdoll cat and kickboxing. Images on this page are generated from [`assets/src`](assets/src).</sub>
