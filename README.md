# Hi, I'm Tam Pham (White Fox) ❄️

Second-year IT student at **University of Science, VNU-HCM (HCMUS)**. I take technical problems from the research question to working software, and I care most about one question: *how do we know a model or a dataset is silently wrong before anyone relies on it?*

## Now

**[trajlint](https://github.com/AI-WFox/trajlint)**: an open-source data-quality linter for robot-learning datasets (LeRobot format).

- Audited **6,953 episodes in 65 public Hugging Face datasets**: 3% of episodes are broken (bad merges, dead recordings, frozen sensors), and 11 of 65 datasets contain at least one.
- Controlled experiment on PushT (diffusion policy, 3 seeds × 100 eval episodes): training on filtered data raised success from **28.3% to 35.3%** vs. the corrupted data (p ≈ 0.07, reported as a trend, not a claim).
- Tested, CI, HTML/JSON reports, `filter` command verified frame-for-frame against LeRobot 0.7.0.

## Research

Several manuscripts are currently under review, so I describe them by area only:

- **Internet measurement:** ranking methods for relating network address spaces, with a pre-registered evaluation protocol.
- **Speech AI for education:** interpretable models that predict speaking scores from speech recognition output.
- **Machine learning for protein engineering:** benchmark design and data leakage in protein fitness prediction.
- **Vision–language models:** evaluation methodology for cost-aware routing between models.

## Selected projects

| Project | What it does | Stack |
| --- | --- | --- |
| [trajlint](https://github.com/AI-WFox/trajlint) | Finds and removes broken episodes in robot-learning datasets; PushT training experiment over 3 seeds | Python, LeRobot, PyTorch, Hugging Face Hub |
| [ai-invoice-extractor](https://github.com/AI-WFox/ai-invoice-extractor) | Invoices (PDF and phone scans) to structured data, with rule checks, a review queue and an accuracy/error-rate eval | Python, Claude API, Pydantic, Streamlit |
| [remotectrl-public](https://github.com/AI-WFox/remotectrl-public) | Consent-first LAN remote-control platform: web dashboard, gateway, Windows desktop agent | FastAPI, WebSocket, React, Tauri |
| [KHKT](https://github.com/AI-WFox/KHKT) | 7-class waste classifier for an automatic sorting bin (science fair project) | PyTorch, VGG16, OpenCV |
| [Sleepiness-Detection](https://github.com/AI-WFox/Sleepiness-Detection) | Real-time drowsiness alert from facial landmarks | OpenCV, dlib |
| [AI-Student-Matching](https://github.com/AI-WFox/AI-Student-Matching) | Study-partner matching with sentence embeddings | Sentence-Transformers, scikit-learn, Streamlit |
| [Mummy_Maze](https://github.com/AI-WFox/Mummy_Maze) | Maze game with FSM + BFS monster AI and undo/redo | C++23, SDL3 |

**Tools I use daily:** Python, PyTorch, Hugging Face, scikit-learn, C++, Git/GitHub Actions, LaTeX.

**Fun facts:** Ragdoll cat · Kickboxing
