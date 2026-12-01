# Hu 2016 三个指定波长的等离激元晶格透镜

沿 Hsiao 2018 的第 25 条参考文献，复核 Jingtian Hu 等的 ACS Nano 原作。DOI 为 `10.1021/acsnano.6b05855`，2016-10-27 正式在线。2026-12-01 Crossref 被引 101 次、OpenAlex 被引 118 次。原刊摘要明确提出平面三波长共焦；作者补件 Fig. S14 显示以三种形状的 Au 纳米粒子组成同一晶格并计算透射焦场。以经典研究纳入一个文献编号。三波长透镜有明确模拟依据；双波长样片实验另列在此核查中。[原刊](https://pubs.acs.org/doi/10.1021/acsnano.6b05855) · [原始补件](https://pstorage-acs-6854636.s3.amazonaws.com/6639999/nn6b05855_si_001.pdf) · [Crossref](https://api.crossref.org/works/10.1021/acsnano.6b05855) · [OpenAlex](https://api.openalex.org/works/https://doi.org/10.1021/acsnano.6b05855)

| 测试问题 | 原始位置 | 可核结果与适用范围 |
| --- | --- | --- |
| 哪些波长参与共焦设计？ | p.S19 Fig. S14a–f；p.S7 Fig. S5c | 目标为 600、785、980 nm，跨可见光与近红外。Fig. S14 的三组目标焦距为 3、5、7 μm，插图为 3 × 3 μm 的焦面窗口。10 μm 设计亦见 S5c、S17。透镜口径、NA 和精确焦位无可录原始数值。 |
| 波长偏离目标后怎样？ | pp.S20–S21 Figs. S15a–c、S16 及跨页正文 | 3、5、7 μm 设计各计算 532、600、690、785、900、980、1080 nm。3 μm 设计的最大归一化焦距偏差为 34%；7 μm 设计的各剖面偏离其目标均 <1.4 μm。比较参照为各自设计焦距，覆盖七个模型谱点，仅上界的长度留空并显示不等式。 |
| 可读到多大的焦斑？ | p.S7 Fig. S5c；p.S8 第一段 | 作者从 FDTD 场提取 FWHM。左图纵轴宽度 nm，右图为 x 向强度剖面，按 3、5、7、10 μm 设计分线型。三目标波长逐点宽度缺数值标签，保留原图。S9 的 1.5%–6% 衍射效率属于单波长晶格。 |
| 不同优化重复有何差异？ | pp.S22–S23 Fig. S17a、b 与正文 | 4 个目标焦距各 16 次优化；强度按同波长、同目标焦距的重复结果最大值归一化。3–7 μm 目标在各次达到预定焦点，10 μm 的偏差较大。缺逐次结果矩阵。 |
| 哪个是实物？ | pp.S17–S18 Fig. S13 与续文 | 作者讨论 f=5 μm 的**双波长**晶格；EBL 制备沉积 2 nm Ti，模型采用 4 nm Ti。实物有类似的额外焦峰，实验未分辨模拟的小焦位变化。尚无能将这项观察归给三波长样片的原始记录。 |

Fig. S1 给出近场传播到远场的 FDTD 方法；图中单粒子／小阵列、整片透射场和长程传播网格各有适用对象。S15 远场图和 S16 焦距散点均缺逐波长峰位数表。主文摘要、原始补件与 Odom 组发表目录第 126 项均已对照；主文全文及 ACS Figshare API 本机直达 403，DataCite 关联 DOI 检索无记录。可读补件 `nn6b05855_si_001.pdf` 共 24 页、5,274,656 字节，SHA-256 为 `dbf913318ca723ecf84fcaa8aa9c245b71d852e603b832d102c87338d9ffd786`。[模拟方法](https://pstorage-acs-6854636.s3.amazonaws.com/6639999/nn6b05855_si_001.pdf#page=2) · [双波长样片说明](https://pstorage-acs-6854636.s3.amazonaws.com/6639999/nn6b05855_si_001.pdf#page=17) · [三波长七谱点与误差](https://pstorage-acs-6854636.s3.amazonaws.com/6639999/nn6b05855_si_001.pdf#page=20) · [课题组目录](https://www.odomgroup.northwestern.edu/publications/)
