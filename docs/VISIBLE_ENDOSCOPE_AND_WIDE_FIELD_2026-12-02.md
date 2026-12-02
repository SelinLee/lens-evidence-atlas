# 可见光宽视场双层镜及光纤内窥镜的证据核对

核验日为 2026-12-02。按 DOI、器件结构及参考目录去重。三篇原作中，一篇补入可见光比较，两篇保留筛选理由。

## Huang 2021 双层消色差设计

由 Chen 等 2026 年论文的参考文献回查。Huang 等在原作摘要第 3–5 句明确写出双层超透镜以数值模拟验证可见光消色差成像。其设计波段为 470–650 nm，视场为 60°，NA 为 0.61。正入射下作者只报告平均聚焦效率严格大于 50%。OpenAlex 65 引、Crossref 58 引，满足经典原作准入条件。[作者摘要及 Crossref 计数](https://api.crossref.org/works/10.1364/OE.422126) · [论文 DOI](https://doi.org/10.1364/OE.422126) · [OpenAlex](https://api.openalex.org/works/https://doi.org/10.1364/OE.422126) · [引文入口](https://doi.org/10.1002/nap2.70228)

同一模型在可见光筛选中占一条记录。用途表标明数值设计，应用需求表关联波段与视场、设计 NA、正入射平均聚焦效率三个指标。效率以严格下界保存，散点只绘有确定坐标的结果。出版社全文入口本次返回访问验证页；本批按出版方登记的作者摘要定位。仍需全文核对双层结构的口径与设计焦距、模拟波长和场角、参考像面、逐色焦位及 FWHM、方向 MTF、效率焦圈与分母。摘要里列为背景的相机、显微镜没有对应的整机验证结果。[摘要备查](https://pubmed.ncbi.nlm.nih.gov/33985087/)

## Fröch 2023 全彩光纤内窥镜

沿 Feng 2022 的后续引用核读主文 §2 及 Additional file 1。1 mm、f/2 的氮化硅超光学元件配合相干光纤束演示了实物全彩成像。补件 §S.2、Fig. S2 按波长和入射角优化传感器面 MTF 曲线面积相对衍射极限的比值，跨工况用几何平均汇总。此设计指标本身不能给出不同波长最佳焦点的位置。§S.9 另有 1 cm 元件和 Wiener 反卷积演示，单独归属。核验日 OpenAlex 118 引、Crossref 108 引。[原文及补件入口](https://link.springer.com/article/10.1186/s43593-023-00044-4) · [OpenAlex](https://api.openalex.org/works/https://doi.org/10.1186/s43593-023-00044-4) · [Crossref](https://api.crossref.org/works/10.1186/s43593-023-00044-4)

| 补件位置 | 实际采集或计算了什么 | 对残余色差能回答到哪里 |
| --- | --- | --- |
| §S.3，Fig. S3a–d | 455、525、625 nm 的 LED 经单模光纤出射，点源距镜约 15 cm。物镜和管镜将焦斑继像至相机。b 的 PSF 依红、绿、蓝排列，c 为横向强度剖面（μm），d 为由实测 PSF 计算的 MTF（空间频率 lp/mm）。作者概述三个通道的 FWHM 均约 1.2 μm。 | 未给三色独立的精确宽度、最佳焦位或换色时的调焦操作。图面 c、d 与 §S.3 正文一致，图注重复使用 b。 |
| §S.3，Fig. S4 | 直接在 Thorlabs CS165MU 探测，像元 3.5 μm。图上标出 400、450、490–650 nm（后段每 10 nm），共 19 列。四行为 0°、5°、10°、15°。76 幅归一化二维 PSF 的窗口均为 200 × 200 μm。 | 图中最右一列为 650 nm。正文所说可调至约 700 nm 指光源能力。像元大小只适用于这套直接探测。 |
| §S.3，Fig. S5a–c | a 是归一化 PSF 的截线，曲线显示时错开 0.5。b、c 分别为弧矢、切向 MTF，横轴 0–50 lp/mm，覆盖 S4 实测波长及四个入射角。 | 补件给出绘图图像，没有附逐频点 MTF 数表或可复算的原始 PSF 数组。未从图反读数值。 |
| §S.4 与主文成像实验 | 固定元件与光纤束的配置，改变场景物距，检验光纤采样下的成像和景深。 | 移动物体所得景深与固定物距下逐波长扫描的焦移是两种观测量。 |

现有材料能证明多色成像和多波长光学传递。作者未报告足以核实纵向或横向色差校正的逐色峰位、同面比较基准或同场点通道位移，故本轮暂缓纳入消色差比较。未来取得明确色差校正依据可重审。核读的补件为 `43593_2023_44_MOESM1_ESM.docx`，SHA-256 为 `efd55b418df303f3f3f15b77e1e7d97f8ea8633fa6a11468f476fcc586727fa1`。[期刊原始补件](https://static-content.springer.com/esm/art%3A10.1186%2Fs43593-023-00044-4/MediaObjects/43593_2023_44_MOESM1_ESM.docx)

## Liu 2021 级联微内窥物镜

沿 Fröch 的参考文献 43 核读原作。§2.B 和 Fig. 3c 报告 430、525、680 nm 的 USAF 图。作者明确说明，为保持四倍放大，在不同波长采用了不同物距。Fig. 3a、b 的焦斑与 x、y 向 MTF 均在 525 nm 测得，0.0 F、0.5 F、1.0 F 是场点。Fig. 2 的三色光线也代表三个场点。Fig. 5 展示光纤束与物镜的系统实验。印刷 p.113 的讨论明确将该物镜的校正限定为单色像差，故排除本器件。其三幅标靶照和绿色通道 MTF 不进入消色差比较或应用表现。核验日 OpenAlex 52 引、Crossref 48 引。校方提供的期刊 PDF 的 SHA-256 为 `0dab34873b233b4d1afa56b2b5d57ed33b1b2644d237c550287378171f22512c`。[校方原文，Fig. 3](https://phys.sysu.edu.cn/metaphotonics/sites/default/files/upload/doc/meta-objective_with_sub-micrometer.pdf#page=6) · [原文讨论](https://phys.sysu.edu.cn/metaphotonics/sites/default/files/upload/doc/meta-objective_with_sub-micrometer.pdf#page=8) · [OpenAlex](https://api.openalex.org/works/https://doi.org/10.1364/PRJ.406197) · [Crossref](https://api.crossref.org/works/10.1364/PRJ.406197)
