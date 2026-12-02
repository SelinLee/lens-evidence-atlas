# Tang 2020 的同场点横向色差

Dongliang Tang、Long Chen、Jia Liu、Xiaohu Zhang，*Achromatic metasurface doublet with a wide incident angle for light focusing*，Optics Express 28，12209–12218（2020），DOI `10.1364/OE.392197`。2026-12-02 OpenAlex 为 52 引，Crossref 为 46 引，经经典原作路径纳入。检索宽视场可见光消色差工作时发现该 DOI；从本篇参考 34 又回到此前排查的 Pu 2017。指定参考目录和现有数据库均未收录 Tang 2020。所有器件结果均来自模型。[出版社](https://doi.org/10.1364/OE.392197) · [OpenAlex](https://api.openalex.org/works/https://doi.org/10.1364/OE.392197) · [Crossref](https://api.crossref.org/works/10.1364/OE.392197)

## 能量和色差在哪个面比较

主设计的半径为 15 μm，口径换算为 30 μm，NA 为 0.35。TiO₂ 方柱高 600 nm、周期 200 nm，分别排布在 20 μm 厚的 BK7 玻璃两面。设计焦面在后表面后 40 μm。作者以 CST 求场，在后表面后 0.2 μm 提取场分布并用标量角谱法传播，Fig. 4 的共同观察面位于后表面后 40.2 μm。0°、10°、20° 为入射波矢相对光轴的倾角；入射为 x 线偏振。由这两个面的距离不能求出逐波长最佳焦位差。[期刊全文 §§2.1–3、Figs. 1–4](https://www.researchgate.net/publication/340422466_Achromatic_metasurface_doublet_with_a_wide_incident_angle_for_light_focusing)

Table 2 直接列出 473、532 nm 的水平 FWHM、焦面 x 坐标，N. 行另列效率。表头分别称 N. 为 numerical、S. 为 simulated；未逐行给算法映射及独立最佳 z，库中保留原标记。下表为本库由同场点同系列两列计算的横向色差。符号统一取绿色 532 nm 的横坐标减蓝色 473 nm 的横坐标。

| 入射角 | N. 的蓝、绿 x（μm） | N. 的 Δx（μm） | S. 的蓝、绿 x（μm） | S. 的 Δx（μm） |
| --- | --- | ---: | --- | ---: |
| 0° | 0，0 | 0 | 0，0 | 0 |
| 10° | 4.99，5.32 | +0.33 | 5.56，5.57 | +0.01 |
| 20° | 9.89，10.37 | +0.48 | 11.21，11.23 | +0.02 |

轴上零取自原表印字精度。20° 的 N. 行在蓝、绿光下分别报告水平 FWHM 793.2、881.3 nm，聚焦效率 8.53%、7.06%。原文定义效率为焦斑内能量占入射能量的比例，未列焦圈形状尺寸。作者讨论离轴泄漏、单元透射下降及相位失配可能影响效率；这些因素对每一个波长的独立贡献没有分解。光强阵列、逐色轴向峰值、方向 MTF、Strehl 和实测效率待原始证据。检索端同时核对出版方全文预览及排版 PDF 的 Table 2 行列，本机无头 Chrome 访问 ResearchGate 返回 403。[Table 2 与 Fig. 5，PDF p.7](https://www.researchgate.net/journal/Optics-Express-1094-4087/publication/340422466_Achromatic_metasurface_doublet_with_a_wide_incident_angle_for_light_focusing/links/6606a7c0390c214cfd2403a8/Achromatic-metasurface-doublet-with-a-wide-incident-angle-for-light-focusing.pdf#page=7)

## 还有哪些配置

- Fig. 5 另用三种波长匹配前后两面的相位，构成独立的蓝绿红设计。作者评估 473、532、632.8 nm 在 40.2 μm 共同面的聚焦，指出仅 532 nm 沿传播方向呈现单一焦斑。各色最佳 z、独立轴向误差及逐色效率留空。
- Fig. 6a 将玻璃厚度改为 10 或 30 μm，另测试空气间隔。固定 20° 入射，双波长模型在新的焦面聚焦。Fig. 6c 的 500 μm 厚基底只在 473 nm 求解，单列为对照。Fig. 6b 的 SNR 是加入相位噪声的强度参数，不能填为成像系统的信噪比。[正文 §4 与 Fig. 6，PDF p.8](https://www.researchgate.net/journal/Optics-Express-1094-4087/publication/340422466_Achromatic_metasurface_doublet_with_a_wide_incident_angle_for_light_focusing/links/6606a7c0390c214cfd2403a8/Achromatic-metasurface-doublet-with-a-wide-incident-angle-for-light-focusing.pdf#page=8)

## 同批来源复核

Lin 2025 的 NA 0.9 实物和 NA 0.7 成像透镜沿用一个文献编号。原主文 Fig. 3b–e 对前者按波长分列实测轴向场图、横截面及水平、垂直宽度。补件 Supplementary Discussion 3 第一段给出入射功率分母和半径 3×FWHM 的圆孔，以及前者五个波长的 FDTD 效率和实测效率。原文没有交代两个方向宽度不等时选哪个宽度计算焦圈，也未逐色列表实测最佳焦距。本批在聚焦任务内补入五条实测双向焦宽、五条实测效率及五条模拟效率。650、700 nm 位于可见区，其余三个波长为同一实物的近红外测点。用途表的聚焦条目指向 NA 0.9，标靶任务仍指向 NA 0.7。核读本地参考目录的原件并视觉复核 Fig. 3。[Lin 主文，PDF p.7](https://pmc-oa-opendata.s3.amazonaws.com/PMC11880545.1/PMC11880545.1.pdf#page=7) · [补件 §3](https://pmc-oa-opendata.s3.amazonaws.com/PMC11880545.1/41377_2024_1731_MOESM1_ESM.docx)

Pu 2017 的 Fig. 4b、c 用 632.8、532、490 nm 三束光，在 0°、32°、80° 不同入射角下观察到 z = 7.5 μm 截面上的三处焦斑。原文 §3 明确指出红光换绿光时轴向质心后移，并用长焦深解释三斑同面可见。保留为筛查记录。Tang 2020 的参考 16 确有另一套三色超振荡设计，2026-12-02 OpenAlex 49 引、Crossref 47 引。参考 13 的 Tang 2015 有宽带超振荡实物，OpenAlex 248 引、Crossref 241 引，接续核其逐色寻焦条件与焦面是否校正。[Pu 原文及 Fig. 4](https://www.researchgate.net/publication/321507987_Nanoapertures_with_ordered_rotations_symmetry_transformation_and_wide-angle_flat_lensing) · [Tang 2019 的引用入口](https://api.openalex.org/works/https://doi.org/10.1364/OE.27.012308) · [Tang 2019 Crossref](https://api.crossref.org/works/10.1364/OE.27.012308) · [Tang 2015 原作](https://doi.org/10.1002/lpor.201500182) · [OpenAlex](https://api.openalex.org/works/https://doi.org/10.1002/lpor.201500182) · [Crossref](https://api.crossref.org/works/10.1002/lpor.201500182)

## 2026-12-02 · 按独立配置复核

Fig. 5 有独立的三色设计。公开比较保留一条汇总与 473、532、632.8 nm 三条模型记录。作者在 p.12214 列出三色双片两面相位剖面的 RMSE。473 nm 的前／后表面分别为 67.71°／80.36°，532 nm 为 29.4°／57.42°，632.8 nm 为 67.71°／101.11°。Fig. 5d 中仅 532 nm 的纵向分布呈单焦点。作者没有把这六个相位误差定量换算为焦移或效率损失。Fig. 4、Table 2 和 Fig. 6a 的 16 条双色模型记录回到底稿，上文的横向色差读数属于该双色模型。公开应用表改连 Fig. 5。[出版方全文预览，§3 与 Figs. 4–6](https://www.researchgate.net/publication/340422466_Achromatic_metasurface_doublet_with_a_wide_incident_angle_for_light_focusing) · [比较范围](ACHROMATIC_SPECTRAL_SCOPE_2026-11-29.md)

沿引文复核早期超振荡候选。Tang 2015 原刊摘要写明几何相位近乎无色散、不同颜色的焦斑形态相似，未给共同焦面。Tao Li 等 2023 综述 p.R01-19 Fig. 18a 指出该样片有随波长变化的焦移。Zhu Li 等 2018 的原刊摘要将超表面称为宽带超振荡滤片，同一综述 Fig. 18b 指出搭配常规消色差折射镜。两篇暂留筛查；仍缺前者逐色寻焦原图和后者能将色差校正归给超表面的原始证据。综述数字未录入原始测量。2026-12-02 OpenAlex／Crossref 分别为 Tang 248／241 引、Li 110／106 引。[Tang 原作摘要](https://doi.org/10.1002/lpor.201500182) · [Li 原作摘要](https://doi.org/10.1002/lpor.201800064) · [综述 Fig. 18a、b](https://www.researching.cn/ArticlePdf/m00099/2023/2/1/R01.pdf#page=19) · [Tang OpenAlex](https://api.openalex.org/works/https://doi.org/10.1002/lpor.201500182) · [Tang Crossref](https://api.crossref.org/works/10.1002/lpor.201500182) · [Li OpenAlex](https://api.openalex.org/works/https://doi.org/10.1002/lpor.201800064) · [Li Crossref](https://api.crossref.org/works/10.1002/lpor.201800064)

同日继续核三篇明确多色设计的原作。按 OpenAlex／Crossref 次序，Tang 2019 为 49／47，Lu 2021 为 50／50，偏振复用超振荡镜（2020）为 27／27；均未越过经典准入的 50 引门槛。另沿 2020 原作的后续引用核 2026 年双光子扫描镜。p.2 的激发光为 920 nm，p.5 Fig. 3d 的可见光结果是为荧光收集计算的单元透过率，未据此纳入可见光消色差比较。[Tang 2019](https://api.crossref.org/works/10.1364/OE.27.012308) · [OpenAlex](https://api.openalex.org/works/https://doi.org/10.1364/OE.27.012308) · [Lu 2021](https://api.crossref.org/works/10.1364/OE.417036) · [OpenAlex](https://api.openalex.org/works/https://doi.org/10.1364/OE.417036) · [偏振复用原作](https://api.crossref.org/works/10.1364/OE.413078) · [OpenAlex](https://api.openalex.org/works/https://doi.org/10.1364/OE.413078) · [扫描镜原文 pp.2、5](https://onlinelibrary.wiley.com/doi/pdfdirect/10.1002/lpor.71849#page=5)

## 2026-12-03 · 可见光超振荡与三色分区器件的查漏

| 原作 | 装置与筛选判断 |
| --- | --- |
| Li 等 2018，10.1002/lpor.201800064 | 2026-12-02 OpenAlex 110 引、Crossref 106 引。原作摘要确认宽谱超振荡滤片。共同作者罗先刚署名的路线图 §5 p.13 Fig. 7a–d 注明复用该原作，成像光路清楚标出 AL1–AL4 消色差透镜与独立滤片，对比量为针孔像中心斑宽度。所取得的证据支持滤片改善分辨率，未显示该滤片校正镜组的色焦移。留作筛选记录。[原作](https://doi.org/10.1002/lpor.201800064) · [共同作者重刊的原图](https://www.ee.cityu.edu.hk/~amhwong/papers/%28AMHW%20Berry%202019%29%20Roadmap%20on%20Superoscillations.pdf#page=13) · [OpenAlex](https://api.openalex.org/works/https://doi.org/10.1002/lpor.201800064) |
| Zhang 等 2024，10.29026/oea.2024.230126 | 从 Li 的 Semantic Scholar 后续引用中找到。Fig. 3d–f 的 500、600、700 nm 对应焦距 1270、1055.5、906.6 μm。Fig. 4f–h 的超振荡镜也有显著色焦移。文中近乎消色差的量为功率效率，未进入共焦比较。[原作](https://doi.org/10.29026/oea.2024.230126) |
| Park 等 2020，10.1038/s41377-020-0329-5 | 为不同颜色的显示子像素分别设计相同轴向焦深，并将左右视图送至不同横向位置。Fig. 4、Table 1 以及补件的器件参数与校准表显示，实际 z 扫描用 405 nm 激光照射不同结构，不能从这些扫描得到同一瞳孔 RGB 的实测主峰位置。留作分色路由候选。2026-12-02 OpenAlex 53 引，Crossref 36 引。[原作 Fig. 4](https://pmc-oa-opendata.s3.amazonaws.com/PMC7275053.1/PMC7275053.1.pdf#page=6) · [出版社](https://doi.org/10.1038/s41377-020-0329-5) |
| Zheng 等 2015，10.1038/ncomms9433 | 2026-12-03 OpenAlex 249 引，Crossref 160 引。Fig. 4a 的 3.3 μm 参数样品与 Fig. 4b–d 的 1.2 μm 参数白光样品分开。作者以控制色焦移落在焦深内为优化目标；后一样品缺可比的逐色峰位。2026-12-03 完成逐图复核，1.2 μm 样品已录入，3.3 μm 样品保留为独立宽谱测量。[本篇核验](ZHENG_2015_GRAPHENE_WHITE_LIGHT.md)[原文 Fig. 4](https://pmc-oa-opendata.s3.amazonaws.com/PMC4595752.1/PMC4595752.1.pdf) |

Li 论文的后续引用入口这次返回 107 条。保留 Tang 2015 的同面条件与 Lu 2021 的引文门槛待办。[引文入口](https://api.semanticscholar.org/graph/v1/paper/DOI:10.1002/lpor.201800064/citations?limit=500&fields=title,externalIds,citationCount,year)
