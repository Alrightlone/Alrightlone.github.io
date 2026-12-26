/* Site content for the shell view. Everything here is public information from
   index.html — edit both when something changes. */
window.shellData = (function () {
  "use strict";

  var links = {
    email: "mailto:zhujunhan@westlake.edu.cn",
    personal: "mailto:aikunkun34@gmail.com",
    scholar: "https://scholar.google.com/citations?hl=en&user=kWEQRU0AAAAJ",
    github: "https://github.com/Alrightlone",
    linkedin: "https://www.linkedin.com/in/junhan-zhu-005313361/",
    x: "https://x.com/Alright_lone",
    blog: "index.html#writing",
    cv: "work/CV_JunhanZhu_8_25.pdf",
    slides: "work/Research.pdf"
  };

  return {
    name: "Junhan Zhu",
    nameZh: "诸俊涵",
    email: "zhujunhan@westlake.edu.cn",
    updated: "2026-12-23",
    links: links,

    intro:
      "Undergraduate at Westlake University (Electronic and Information Engineering) " +
      "and incoming Ph.D. student at CUHK (2027).",

    bio: [
      "Hi! I'm Junhan Zhu, an undergraduate at [Westlake University](https://www.westlake.edu.cn/) " +
        "majoring in Electronic and Information Engineering.",
      "My research focuses on **Efficient AI**. I work closely with " +
        "[Prof. Huan Wang](https://huanwang.tech/) at Westlake University. In 2027, I will begin my " +
        "Ph.D. at [The Chinese University of Hong Kong (CUHK)](https://www.cuhk.edu.hk/english/), " +
        "advised by [Prof. Weiyang Liu](https://wyliu.com/).",
      "I'm always open to collaborations and discussions. Feel free to reach out at " +
        "[zhujunhan@westlake.edu.cn](mailto:zhujunhan@westlake.edu.cn).",
      "There is also this shell view — try `help`, `tree` or `papers` at the prompt."
    ],

    writing: [
      { date: "Dec 2026", title: "OBS-Diff-Video: One-Shot Structured Pruning of Video Diffusion Models",
        en: "blog/obs-diff-video/index.html", zh: "blog/obs-diff-video/zh/index.html" },
      { date: "Dec 2026", title: "I Finally Finished the Game I Started in Fifth Grade",
        en: "blog/one-afternoon/index.html", zh: "blog/one-afternoon/zh/index.html" }
    ],

    research:
      "Efficient AI: making large models cheaper to run without making them worse. " +
      "My work runs from training-free pruning of diffusion models, to pruning as a way of " +
      "generalizing across resolutions, to benchmarks that ask whether kernel-level knowledge " +
      "actually transfers between DSLs.",

    journey: [
      { when: "Mar 2025 —", what: "ENCODE Lab", where: "Westlake University · with Prof. Huan Wang" },
      { when: "Jan – Apr 2026", what: "NTU MMLab", where: "Nanyang Technological University · exchange" },
      { when: "Oct – Dec 2026", what: "Tencent", where: "Research intern" },
      { when: "2027 —", what: "CUHK", where: "Ph.D. · advised by Prof. Weiyang Liu" }
    ],

    news: [
      { date: "Dec 2026", text: "Two of our papers, [LVOmniBench](https://arxiv.org/abs/2603.19217) and **Saevia** (incoming), have been accepted to **ICLR 2027**! Congrats to [Keda](https://kd-tao.github.io/) and [Hesong](https://viridisgreen.github.io/)!" },
      { date: "Oct 2026", text: "Joined [Tencent](https://www.tencent.com/en-us/) as a **research intern**." },
      { date: "Oct 2026", text: "Our new preprint, **MetaKernelBench**, is available! We evaluate GPU kernel knowledge transfer across domain-specific languages. [project](https://yige24.github.io/MetaKernelBench/) [code](https://github.com/YIGE24/MetaKernelBench)" },
      { date: "Aug 2026", text: "I will start my Ph.D. at [**The Chinese University of Hong Kong (CUHK)**](https://www.cuhk.edu.hk/english/) in 2027, advised by [Prof. Weiyang Liu](https://wyliu.com/)." },
      { date: "Jun 2026", text: "Honored to receive the **SenseTime Scholarship**, one of only 30 recipients nationwide (20,000 RMB)!" },
      { date: "May 2026", text: "Started as a research intern at **Duke University**, advised by [Prof. Yiran Chen](https://ece.duke.edu/faculty/yiran-chen), working closely with [Zishan Shao](https://zishan-shao.github.io/)." },
      { date: "Mar 2026", text: "Our work, **LVOmniBench**, is released as a preprint! [arXiv](https://arxiv.org/abs/2603.19217) [code](https://github.com/KD-TAO/LVOmniBench) [datasets](https://huggingface.co/datasets/KD-TAO/LVOmniBench)" },
      { date: "Mar 2026", text: "I am honored to serve as a reviewer for **TPAMI**!" },
      { date: "Feb 2026", text: "One co-first author paper, **CR-Diff**, has been accepted to **CVPR 2026 Findings**!" },
      { date: "Jan 2026", text: "**OBS-Diff** has been accepted to **ICLR 2026**! A huge thanks to my supervisor, Prof. Huan Wang, and all co-authors. Let's talk about sparsity and efficiency in Brazil!" },
      { date: "Jan 2026", text: "Started my exchange semester at **Nanyang Technological University (NTU)** in Singapore!" },
      { date: "Jan 2026", text: "**OBS-Diff** models are now available on [HuggingFace](https://huggingface.co/Alrightlone)! Achieving training-free, one-shot structured pruning for [SDXL (10-30%)](https://huggingface.co/Alrightlone/OBS-Diff-SDXL) and [SD3.5-Large (15-30%)](https://huggingface.co/Alrightlone/OBS-Diff-SD3.5-Large)." },
      { date: "Dec 2025", text: "My personal blog, **Lonely Zone**, is launched! [Lonely Zone](https://alrightlone.github.io/Lonely-Zone/)" },
      { date: "Oct 2025", text: "Honored to receive the **Outstanding Bachelor's Student** award from Westlake University." },
      { date: "Oct 2025", text: "Our work, **OBS-Diff**, is released as a preprint. It is my first paper as a leading author! [arXiv](https://arxiv.org/abs/2510.06751) [code](https://github.com/Alrightlone/OBS-Diff)" },
      { date: "May 2025", text: "Released **SparAlloc**, a modular benchmark and toolkit for decoupled sparsity allocation in LLM pruning. [code](https://github.com/Alrightlone/SparAlloc)" },
      { date: "Mar 2025", text: "Started visiting at **ENCODE Lab** at Westlake University, supervised by [Prof. Huan Wang](https://huanwang.tech/)." },
      { date: "Jul 2023", text: "Admitted to Westlake University, skipping the final year of high school!" }
    ],

    papers: [
      {
        id: "saevia",
        kind: "other",
        badge: "incoming",
        title: "Saevia: Spatiotemporal Token Compression with Attention Compensation for Efficient Video Understanding",
        authors:
          "[Hesong Wang](https://viridisgreen.github.io/), Lu Lu, [Xin Jin](https://jinxins.github.io/), " +
          "**Junhan Zhu**, Chenhaowen Li, Jian Chen, Qiang Liu, [Huan Wang](https://huanwang.tech/)*",
        venue: "ICLR 2027",
        accepted: true,
        links: [],
        summary:
          "Saevia merges and prunes video tokens, then adjusts attention to compensate. Across three " +
          "models, it retains 95.3–99.2% of baseline accuracy with just 10% of the visual tokens."
      },
      {
        id: "lvomnibench",
        kind: "other",
        title: "LVOmniBench: Pioneering Long Audio-Video Understanding Evaluation for Omnimodal LLMs",
        authors:
          "[Keda Tao](https://kd-tao.github.io/)†, [Yuhua Zheng](https://pillor9.github.io/)†, " +
          "[Jia Xu](https://jiaxu0123.github.io/jiaxu/), [Wenjie Du](https://kurt232.github.io/), " +
          "[Kele Shao](https://cokeshao.github.io/), [Hesong Wang](https://viridisgreen.github.io/), " +
          "[Xueyi Chen](https://yige24.github.io/), [Xin Jin](https://jinxins.github.io/), " +
          "**Junhan Zhu**, Bohan Yu, Weiqiang Wang, Jian Liu, [Can Qin](https://canqin.tech/), " +
          "[Yulun Zhang](https://yulunzhang.com/), " +
          "[Ming-Hsuan Yang](https://faculty.ucmerced.edu/mhyang/), [Huan Wang](https://huanwang.tech/)*",
        venue: "ICLR 2027",
        accepted: true,
        note: "Adopted by Qwen3.8-Omni for evaluation.",
        noteHref: "https://arxiv.org/abs/2609.25611",
        links: [
          ["project page", "https://kd-tao.github.io/LVOmniBench/"],
          ["code", "https://github.com/KD-TAO/LVOmniBench"],
          ["paper", "https://arxiv.org/abs/2603.19217"],
          ["dataset", "https://huggingface.co/datasets/KD-TAO/LVOmniBench"]
        ],
        summary:
          "LVOmniBench pairs 275 videos (10–90 minutes each) with 1,014 questions that require " +
          "models to reason about both sound and visuals."
      },
      {
        id: "metakernelbench",
        kind: "other",
        badge: "arXiv preprint",
        title: "MetaKernelBench: Measuring GPU Kernel Knowledge Transfer Beyond Code",
        authors:
          "[Xueyi Chen](https://yige24.github.io/)†, Shiyu Liu†, [Xin Jin](https://jinxins.github.io/), " +
          "[Yuhua Zheng](https://pillor9.github.io/), [Xin Li](https://profile.slowist.top/), " +
          "[Haolei Bai](https://deadlykitten4.github.io/), **Junhan Zhu**, " +
          "[Huan Wang](https://huanwang.tech/)*",
        venue: "arXiv, 2026",
        accepted: false,
        links: [
          ["project page", "https://yige24.github.io/MetaKernelBench/"],
          ["code", "https://github.com/YIGE24/MetaKernelBench"],
          ["paper", "https://arxiv.org/abs/2610.05014"]
        ],
        summary:
          "A benchmark of 74 paired GPU kernel problems that evaluates whether experience " +
          "distilled into natural-language skills transfers between CuTe DSL and TIRx."
      },
      {
        id: "cr-diff",
        kind: "cofirst",
        badge: "Co-first author (second listed)",
        title: "Cross-Resolution Diffusion Models via Network Pruning",
        authors:
          "[Jiaxuan Ren](https://xuan9-9.github.io/)†, **Junhan Zhu**†, " +
          "[Huan Wang](https://huanwang.tech/)*",
        venue: "CVPR 2026 Findings",
        accepted: true,
        links: [
          ["project page", "https://xuan9-9.github.io/CR-Diff/"],
          ["paper", "https://arxiv.org/abs/2604.05524"]
        ],
        summary:
          "CR-Diff repurposes network pruning to improve generalization by removing " +
          "\"adverse weights\" that cause degradation at non-default resolutions."
      },
      {
        id: "obs-diff",
        kind: "first",
        badge: "First author",
        title: "OBS-Diff: Accurate Pruning For Diffusion Models in One-Shot",
        authors:
          "**Junhan Zhu**, [Hesong Wang](https://viridisgreen.github.io/), " +
          "[Mingluo Su](https://github.com/sunshine-0903), [Zefang Wang](https://github.com/aden9460), " +
          "[Huan Wang](https://huanwang.tech/)*",
        venue: "ICLR 2026",
        accepted: true,
        links: [
          ["project page", "https://alrightlone.github.io/OBS-Diff-Webpage/"],
          ["code", "https://github.com/Alrightlone/OBS-Diff"],
          ["paper", "https://arxiv.org/abs/2510.06751"],
          ["SDXL", "https://huggingface.co/Alrightlone/OBS-Diff-SDXL"],
          ["SD3.5-Large", "https://huggingface.co/Alrightlone/OBS-Diff-SD3.5-Large"]
        ],
        summary:
          "The first training-free, one-shot pruning framework for diffusion models, " +
          "demonstrating broad applicability across diverse architectures and pruning granularities."
      }
    ],

    projects: [
      {
        id: "stroke-by-stroke",
        title: "Stroke by Stroke: An Oil Painter Written in Code",
        links: [["code", "https://github.com/Alrightlone/stroke-by-stroke"]],
        summary:
          "Give it a picture and it repaints the whole thing on a blank canvas, one brush " +
          "stroke at a time: six passes from a wide brush down to a single pixel, a few " +
          "hundred thousand strokes, every frame saved."
      },
      {
        id: "sparalloc",
        title: "SparAlloc: A Simple and Modular Framework for Decoupled Sparsity Allocation in Layerwise Pruning for LLM",
        links: [["code", "https://github.com/Alrightlone/SparAlloc"]],
        summary:
          "A modular benchmark toolkit for decoupled sparsity allocation in LLM pruning. " +
          "Enables fair comparison and flexible combination of pruning algorithms."
      },
      {
        id: "paper2demo",
        title: "Paper2Demo: Turn Any Academic PDF into a Stunning Demo Video — Fully Automatically",
        links: [["code", "https://github.com/Alrightlone/Paper2Demo"]],
        summary:
          "An automated pipeline that converts research papers into ~30s animated video " +
          "presentations. Extracts text and figures via PyMuPDF, structures content with LLM " +
          "APIs, and renders polished videos with domain-aware theming using Remotion."
      }
    ],

    education: [
      {
        when: "Starting 2027",
        what: "The Chinese University of Hong Kong",
        where: "Incoming Ph.D. Student · advised by Prof. Weiyang Liu",
        href: "https://www.cuhk.edu.hk/english/"
      },
      {
        when: "Jan 2026 – Apr 2026",
        what: "Nanyang Technological University",
        where: "Exchange Student",
        href: "https://www.ntu.edu.sg/"
      },
      {
        when: "Jul 2023 – present (expected 2027)",
        what: "Westlake University",
        where: "B.Eng. in Electronic and Information Engineering · rank 1/23, admitted by skipping the final year of high school",
        href: "https://www.westlake.edu.cn/"
      }
    ],

    awards: [
      { year: "2026", text: "**Zhejiang Provincial Government Scholarship**, Zhejiang Provincial Government (6,000 RMB)." },
      { year: "2026", text: "**SenseTime Scholarship**, SenseTime (20,000 RMB) — one of only 30 recipients nationwide." },
      { year: "2025", text: "**Outstanding Bachelor's Student**, Westlake University, for outstanding academic performance." },
      { year: "2024, 2025", text: "**Outstanding Undergraduate Scholarship**, Westlake University (2,000 RMB each year)." },
      { year: "2024, 2025", text: "**Innovation Award**, Westlake University, for innovative research." },
      { year: "2024", text: "**Hongyi Scholarship**, Westlake University, for meaningful social activities." }
    ],

    services: [
      "Conference reviewer: NeurIPS 2026, ICLR 2027.",
      "Journal reviewer: IEEE Transactions on Pattern Analysis and Machine Intelligence (TPAMI)."
    ]
  };
})();
