// Public profile and papers. Hidden entries can be enabled when ready.
// A missing URL is displayed as plain text; no fake links are generated.
window.homepageContent = {
  name: "Jingze Zhang",
  chineseName: "张竞择",
  introduction: [
    [
      { text: "I am a Ph.D. student at " },
      { text: "Peking University", url: "https://english.pku.edu.cn/" },
      { text: "’s School of Intelligence Science and Technology, advised by " },
      { text: "Prof. Song-Chun Zhu", url: "https://www.zhusongchun.net/" },
      { text: ". I earned my bachelor’s degree from the Department of Automation at " },
      { text: "Tsinghua University", url: "https://www.tsinghua.edu.cn/en/" },
      { text: " in 2025." }
    ],
    [
      { text: "I am also a research intern at " },
      { text: "BIGAI", url: "https://eng.bigai.ai/" },
      { text: ", where I am advised by " },
      { text: "Baoxiong Jia", url: "https://buzz-beater.github.io/" },
      { text: " and " },
      { text: "Siyuan Huang", url: "https://siyuanhuang.com/" },
      { text: "." }
    ],
    [
      { text: "My current focus is on building " },
      { text: "System 0 for humanoids", strong: true },
      { text: ". I envision a universal System 0 that enables humanoid robots to execute diverse tasks with precision, agility, and robustness, while providing a unified interface for higher-level intelligence." }
    ]
  ],
  photo: "assets/cat.png",
  photoAlt: "Jingze Zhang’s gray and white tabby cat",
  links: [
    { label: "Email", url: "mailto:jingzezhang2004@gmail.com" },
    { label: "CV", url: "", hidden: true },
    { label: "Google Scholar", url: "https://scholar.google.com/citations?user=eLzBddcAAAAJ&hl=en" },
    { label: "GitHub", url: "https://github.com/zhangjingze21" },
    { label: "Twitter", url: "https://x.com/jingze4042" },
    { label: "WeChat", qrCode: "assets/wechat-qr.png" }
  ],
  publications: [
    {
      title: "Playing Soccer Like Humans Do: Learning Versatile and Agile Humanoid Soccer via Latent Motion Priors",
      url: "https://arxiv.org/abs/2611.06564",
      authors: "Haoyu Shao, Yunshen Wang, Jingze Zhang, Shaohang Zhu, Yong-Lu Li, Tianzhu Zhang, Baoxiong Jia, Siyuan Huang",
      venue: "CoRL 2026",
      bibtex: `@inproceedings{shao2026soccerbot,
  title = {{Playing Soccer Like Humans Do: Learning Versatile and Agile Humanoid Soccer via Latent Motion Priors}},
  author = {Shao, Haoyu and Wang, Yunshen and Zhang, Jingze and Zhu, Shaohang and Li, Yong-Lu and Zhang, Tianzhu and Jia, Baoxiong and Huang, Siyuan},
  booktitle = {Conference on Robot Learning (CoRL)},
  year = {2026},
  url = {https://arxiv.org/abs/2611.06564}
}`,
      description: "SoccerBot learns from human motion capture to let a Unitree G1 move, trap, dribble, and kick the ball with a single policy.",
      image: "assets/soccerbot.jpg",
      imageSize: [1651, 597],
      imageAlt: "A Unitree G1 moving across the pitch, trapping the ball, dribbling, and shooting at goal",
      imageSource: "https://soccerbot-humanoid.github.io/static/images/teaser_skills.jpg",
      links: [
        { label: "Paper", url: "https://arxiv.org/pdf/2611.06564" },
        { label: "Project", url: "https://soccerbot-humanoid.github.io/" },
        { label: "Interactive demo", url: "https://soccerbot-humanoid.github.io/play/" }
      ]
    },
    {
      title: "LARA: Latent Action Representation Alignment for Vision-Language-Action Models",
      url: "https://arxiv.org/abs/2606.07100",
      authors: "Mengya Liu*, Baoxiong Jia*, Jiangyong Huang, Jingze Zhang, Siyuan Huang",
      equalContribution: true,
      venue: "ICML 2026",
      bibtex: `@inproceedings{pmlr-v306-liu26bl,
  title = {{LARA}: Latent Action Representation Alignment for Vision-Language-Action Models},
  author = {Liu, Mengya and Jia, Baoxiong and Huang, Jiangyong and Zhang, Jingze and Huang, Siyuan},
  booktitle = {Proceedings of the 43rd International Conference on Machine Learning},
  series = {Proceedings of Machine Learning Research},
  volume = {306},
  pages = {76855--76870},
  publisher = {PMLR},
  year = {2026},
  url = {https://proceedings.mlr.press/v306/liu26bl.html}
}`,
      description: "Aligns latent action representations with diffusion-based VLA policies to learn jointly from videos and robot demonstrations.",
      image: "assets/lara.png",
      imageSize: [2058, 720],
      imageAlt: "LARA framework aligning a latent action model and a vision-language-action policy",
      imageSource: "https://lmy1001.github.io/ICML26_LARA/assets/teaser.png",
      links: [
        { label: "Paper", url: "https://arxiv.org/pdf/2606.07100" },
        { label: "Project", url: "https://lmy1001.github.io/ICML26_LARA/" },
        { label: "Code", url: "https://github.com/lmy1001/LARA" }
      ]
    },
    {
      title: "Move as You Say, Interact as You Can: Language-guided Human Motion Generation with Scene Affordance",
      url: "https://arxiv.org/abs/2403.18036",
      authors: "Zan Wang, Yixin Chen, Baoxiong Jia, Puhao Li, Jinlu Zhang, Jingze Zhang, Tengyu Liu, Yixin Zhu, Wei Liang, Siyuan Huang",
      venue: "CVPR 2024 · Highlight",
      bibtex: `@inproceedings{wang2024move,
  title = {{Move as You Say, Interact as You Can: Language-guided Human Motion Generation with Scene Affordance}},
  author = {Wang, Zan and Chen, Yixin and Jia, Baoxiong and Li, Puhao and Zhang, Jinlu and Zhang, Jingze and Liu, Tengyu and Zhu, Yixin and Liang, Wei and Huang, Siyuan},
  booktitle = {Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)},
  year = {2024},
  url = {https://arxiv.org/abs/2403.18036}
}`,
      description: "Uses scene affordance to generate language-guided human motion in 3D environments.",
      image: "assets/afford-motion.png",
      imageSize: [1304, 577],
      imageAlt: "Language-guided motion generation results with predicted scene affordance maps",
      imageSource: "https://arxiv.org/html/2403.18036v1/results_h3d.png",
      links: [
        { label: "Paper", url: "https://openaccess.thecvf.com/content/CVPR2024/papers/Wang_Move_as_You_Say_Interact_as_You_Can_Language-guided_Human_CVPR_2024_paper.pdf" },
        { label: "Project", url: "https://afford-motion.github.io/" },
        { label: "Code", url: "https://github.com/afford-motion/afford-motion" }
      ]
    }
  ],
  preprints: [
    {
      title: "SteerWBC: Precise and Steerable Whole-Body Control for Humanoids",
      url: "https://arxiv.org/abs/2612.40660",
      authors: "Jingze Zhang, Ziyu Meng, Dianyi Yang, Min Yang, Haoyu Shao, Xianhao Wang, Zimeng Yuan, Song-Chun Zhu, Baoxiong Jia, Siyuan Huang",
      venue: "arXiv preprint · 2026",
      bibtex: `@misc{zhang2026steerwbc,
  title  = {{SteerWBC}: Precise and Steerable Whole-Body Control for Humanoids},
  author = {Zhang, Jingze and Meng, Ziyu and Yang, Dianyi and
            Yang, Min and Shao, Haoyu and Wang, Xianhao and
            Yuan, Zimeng and Zhu, Song-Chun and Jia, Baoxiong and
            Huang, Siyuan},
  year   = {2026},
  eprint = {2612.40660},
  archivePrefix = {arXiv},
  primaryClass = {cs.RO},
  url = {https://arxiv.org/abs/2612.40660}
}`,
      description: "SteerWBC makes controlling a humanoid as intuitive as controlling a pair of robot arms, providing a precise and flexible interface for higher-level intelligence.",
      featured: true,
      image: "assets/steerwbc-writing.jpg",
      imageSize: [1920, 1080],
      imageAlt: "A Unitree G1 writes SteerWBC in the air, leaving a multicolored light trail.",
      imageSource: "https://steerwbc.github.io/media/posters/demo-full.jpg",
      video: {
        preview: "assets/steerwbc-preview.mp4",
        speed: 6,
        original: "assets/steerwbc-realtime.mp4"
      },
      links: [
        { label: "Paper", url: "https://arxiv.org/pdf/2612.40660" },
        { label: "Project", url: "https://steerwbc.github.io/" },
        { label: "Live Demo", url: "https://steerwbc.github.io/#live", highlight: true }
      ]
    },
    {
      title: "BeyondContact: Function-Aware Retargeting of Human–Object Interactions to Humanoids and New Objects",
      url: "https://arxiv.org/abs/2612.08389",
      authors: "Yusu Fang, Zhenyu Wei*, Jingze Zhang*, Jingya Wang, Baoxiong Jia, Siyuan Huang",
      equalContribution: true,
      venue: "arXiv preprint · 2026",
      bibtex: `@article{fang2026beyondcontact,
  title = {{BeyondContact}: Function-Aware Retargeting of Human--Object Interactions to Humanoids and New Objects},
  author = {Fang, Yusu and Wei, Zhenyu and Zhang, Jingze and Wang, Jingya and Jia, Baoxiong and Huang, Siyuan},
  journal = {arXiv preprint arXiv:2612.08389},
  year = {2026},
  url = {https://arxiv.org/abs/2612.08389}
}`,
      description: "Transfers human demonstrations to humanoids and new objects by preserving the role of each contact, such as supporting the body or moving an object.",
      image: "assets/beyondcontact.jpg",
      imageSize: [2400, 845],
      imageAlt: "A humanoid adapts a human sitting motion to a stool, a sofa, and other seats",
      imageSource: "https://daydreamer-f.github.io/BeyondContact/figures/teaser.jpg",
      links: [
        { label: "Paper", url: "https://arxiv.org/pdf/2612.08389" },
        { label: "Project", url: "https://daydreamer-f.github.io/BeyondContact/" },
        { label: "GitHub", url: "https://github.com/Daydreamer-f/BeyondContact" }
      ]
    },
    {
      title: "Spatial-Temporal Multi-Scale Quantization for Flexible Motion Generation",
      url: "https://arxiv.org/abs/2508.08991",
      authors: "Zan Wang*, Jingze Zhang*, Yixin Chen, Baoxiong Jia, Wei Liang, Siyuan Huang",
      equalContribution: true,
      venue: "arXiv preprint · 2025",
      bibtex: `@article{wang2025spatial,
  title = {Spatial-Temporal Multi-Scale Quantization for Flexible Motion Generation},
  author = {Wang, Zan and Zhang, Jingze and Chen, Yixin and Jia, Baoxiong and Liang, Wei and Huang, Siyuan},
  journal = {arXiv preprint arXiv:2508.08991},
  year = {2025},
  url = {https://arxiv.org/abs/2508.08991}
}`,
      description: "Represents human motion with spatial and temporal multi-scale tokens for flexible generation, editing, and control.",
      image: "assets/msq.png",
      imageSize: [1277, 487],
      imageAlt: "Multi-scale motion quantization and decoded motions at three scales",
      imageSource: "https://arxiv.org/html/2508.08991v1/teaser_v2.png",
      links: [
        { label: "Paper", url: "https://arxiv.org/pdf/2508.08991" },
        { label: "Project", url: "https://sites.google.com/view/msquantizer" }
      ]
    }
  ],
  // Set to true to show Updates and its navigation entry.
  showUpdates: false,
  updates: [
    { date: "YYYY.MM", text: "A recent paper, project release, or research milestone.", url: "" },
    { date: "YYYY.MM", text: "A short update about your work or academic journey.", url: "" }
  ]
};
