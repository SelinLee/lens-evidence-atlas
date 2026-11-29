# 连续与离散消色差准入复核 · 2026-11-29

在原有准入审计的基础上，复核当前比较中的 80 篇研究、270 个器件／光路／测量配置和 1149 条记录。连续类型需要原论文支持器件或光路具有跨波段光学色差校正。验证可用扫谱抽样，连续类型描述的是设计或校正范围。离散类型要求同一配置至少三个指定波长共焦。滤片通带宽度、荧光谱宽及同一通道的名义值和实测中心均按各自含义读取。校正设计、模拟和实测仍保留各自的证据类型。[上一轮逐篇原文定位](ACHROMATIC_COMPARISON_AUDIT_2026-11-29.md)

| 比较范围 | 研究 | 配置 | 记录 |
| --- | ---: | ---: | ---: |
| 连续 | 48 | 157 | 814 |
| 离散 | 22 | 78 | 247 |
| 全部 | 69 | 235 | 1061 |

Hu 2023 的实物与宽带模型属于连续，补件 §15 的 1 mm RGB 模型属于离散，两类各计入该研究一次。可见光筛选与上述分类可同时使用。在口径／逐波长聚焦效率轴上，可见光显示 44 个连续记录点和 45 个离散记录点。[Hu 主文](https://pmc-oa-opendata.s3.amazonaws.com/PMC10589226.1/PMC10589226.1.pdf) · [Hu 更正补件 §15](https://static-content.springer.com/esm/art%3A10.1038%2Fs41467-023-43525-3/MediaObjects/41467_2023_43525_MOESM1_ESM.pdf)

## 双波长记录退出比较

| 研究 | 设计通道和定位 | 本轮移出的比较记录 |
| --- | --- | ---: |
| [Hsu 2022](https://tf.nist.gov/general/pdf/3189.pdf#page=10) | 附录 §12，780 nm 的 x 偏振和 850 nm 的 y 偏振 | 3 |
| [Chen 2024](https://doi.org/10.1002/lpor.202401595) | §2.2 和 Fig. 3，852 nm 俘获与 780 nm 荧光 | 3 |
| [Arbabi 2018](https://doi.org/10.1021/acs.nanolett.8b01737) | Figs. 2–4，605／820 nm 设计，对应 600／822 nm 实测 | 9 |
| [Arbabi 2016，Optica](https://doi.org/10.1364/optica.3.000628) | Fig. 4 和补件 Fig. S2，915／1550 nm | 10 |
| [Arbabi 2016，Optics Express](https://doi.org/10.1364/oe.24.018468) | Fig. 5，780／915 nm，在匹配的正交偏振下 | 15 |
| [Arbabi 2016，Scientific Reports](https://doi.org/10.1038/srep32803) | Fig. 6，915／1550 nm 在有限共轭下同像面 | 6 |
| [Eisenbach 2015](https://doi.org/10.1364/OE.23.003928) | Figs. 4–6，460／650 nm 偏振复用 | 9 |
| [Zang 与 Xia 2026](https://doi.org/10.1002/adfm.202530596) | §§2.1–2.2，532 nm 激发和约 700 nm 收集。收集谱峰随离焦偏移 | 7 |
| [Ji 2025](https://doi.org/10.1126/sciadv.adt2807) | Fig. 3 和补件 Figs. S3–S5，635／780 nm 正向共焦。690 nm 是反向收集实验 | 7 |
| [Barulin 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC10761847/) | Fig. 3d，635／670 nm | 4 |
| [Zhou 2018](https://www.osti.gov/servlets/purl/1491299) | Fig. 4，1180／1680 nm 的双层实物和共同像面。作者另述的三波长扩展未收入此器件配置 | 4 |

同篇包含不同设计时按配置复核。Avayu 2017 保留三层 RGB、其成像及三层反射式模型，移出 Fig. 4 的两个 550／650 nm STED 配置。Zhao 2015 保留 532／632.8／785 nm 的三色器件及其模型，移出 Figs. 2–3 的 405／532 nm STED 实物与模拟。共另移出 9 条双色配置记录。[Avayu 原文及补件](https://doi.org/10.1038/ncomms14992) · [Zhao 原文 Figs. 2–4](https://pmc-oa-opendata.s3.amazonaws.com/PMC4621515.1/PMC4621515.1.pdf#page=3)

## 分类边界

- Li 2026 马赛克镜的 11 个波长由各自的共振份额实现。Fig. 4 验证 11 个通道，作者将连续覆盖列入后续设计，归离散。[原文 Fig. 4 和 Discussion](https://doi.org/10.1038/s41467-026-71774-5)
- Wang 2024 的随机交织镜由 400／590／750 nm 三套相位构成。中间波长的测量随同一配置保存，归离散。Dai 2021 入库的是作者报告的五波长实验配置，其连续带宽对应的理论结果另见原核验。[Wang 2024，Fig. 1 与 §§2.1–2.3](https://mane.ustc.edu.cn/_upload/article/files/8c/03/317ceaf8400a895dd6b99fdce40b/3e2f5ffd-fe6d-46d3-bc09-35c9d31cd31a.pdf#page=2) · [Dai 实验和理论边界](DAI_2021_HOLOGRAPHIC_ACHROMATIC_EVIDENCE_2026-11-22.md)
- Zhang 2025 折叠镜采用群时延调控并在 195–225 THz 宽带上表征，归连续。Pan 2023 多层结构按 400–800 nm 校正，原文用六个波长验证峰位稳定，归连续。[Zhang 2025，Fig. 3](https://www.nature.com/articles/s41377-025-01850-w) · [Pan 2023，Fig. 3](https://pmc-oa-opendata.s3.amazonaws.com/PMC10732525.1/PMC10732525.1.pdf#page=6)
- 两条记录因归属或校正证据不足退出。Li 2021 专利单独给出 532 nm 方向 MTF，样片身份待核。Sun 2025 的 CaF₂ 组只核到长波热像比较，Fig. 4f 的色散曲线属于 BaF₂ 光路。[原专利及样片核验](LI_2021_PATENT_PSF_MTF_EVIDENCE_2026-11-25.md) · [Sun 正式主文 Fig. 4](https://pmc-oa-opendata.s3.amazonaws.com/PMC12574206.1/PMC12574206.1.pdf)

其余配置的类型逐条写入设备底稿。逐篇读取范围沿用已核的原始来源与定位，本批重查影响分类或准入的原文证据。聚焦效率定义、积分区域、原文数值和核验日期沿用原记录。
