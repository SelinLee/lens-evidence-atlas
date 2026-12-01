# Kim 2020 三色双片超透镜的后焦距与离轴聚焦

Changhyun Kim、Sun-Je Kim、Byoungho Lee，*Optics Express* 28(12), 18059–18076，DOI 10.1364/OE.387794。沿 Li 2020 参考文献 40 找到，按 DOI、题名和指定本地文献目录去重。Crossref 在 2026-12-01 的引用计数为 87，按经典研究纳入。正式 PDF 首页标明 2020-05-27 接收、06-02 发表。标题、作者摘要、正文 §§3–4 都明确讨论光学校正。作者设计了两套双片相位并进行数值传播，原文没有样品制备或实物评价。[原刊 DOI](https://doi.org/10.1364/OE.387794) · [作者机构题录及摘要](https://yonsei.elsevierpure.com/en/publications/doublet-metalens-design-for-high-numerical-aperture-and-simultane/) · [Crossref](https://api.crossref.org/works/10.1364/OE.387794)

## 同一几何下的两组优化

前片直径 300 μm、后片直径 720 μm，两片位于 500 μm 厚熔融石英基底的两侧。前层多晶硅纳米结构高 600 nm，以传播相位独立调节三个波长；后层多晶硅结构高 330 nm，负责选色和几何相位，两层格距均为 300 nm。§2.2 给出后片的参考设计波长 532 nm 与焦距 360 μm。§2.3 用光线落点和 Adam 优化两面相位，再用角谱法计算传播。附录 §7.2 表 1、2 分别列出两套相位系数。一项研究、两套模型，另存单片 532 nm 对照。[原文 Figs. 1–5 和附录](https://www.researchgate.net/publication/341681374_Doublet_metalens_design_for_high_numerical_aperture_and_simultaneous_correction_of_chromatic_and_monochromatic_aberrations)

| 优化目标 | 三色后焦距偏差 | 适用条件与原文位置 |
| --- | --- | --- |
| 全部像差，§3 | 约 5 μm | p.18066 末与 p.18068 续段合读，明确为正入射。Fig. 4d 为后焦距，4e 为焦面内峰位。不同颜色仍有场曲及横向色差。 |
| 轴向色差及球差、彗差、像散、场曲，§4 | 约 1 μm | p.18068 Eq. (7) 后，Fig. 5d。作者给出三个目标色的综合描述，没有逐角定义、逐色峰位或参照色。Fig. 5e 和 p.18069 表明离轴时仍有畸变及横向色差。 |

作者把后焦距定义为从后表面至该场点强度峰的轴向距离。两个约值均保留作者的 deviation 说法。其统计没有明确到最大互差或标准差。图中 z 轴显示中心为 360 μm，具体峰位只有曲线。第二套模型以小入射角的像高和 tan θ 计算有效焦距。附录 §7.3 再以薄透镜模型讨论有限物距的像面错位。这些模型没有实物轴扫、实拍图像或处理后的通道配准验证。[原文 §3、§4 与附录 §7.3](https://www.researchgate.net/publication/341681374_Doublet_metalens_design_for_high_numerical_aperture_and_simultaneous_correction_of_chromatic_and_monochromatic_aberrations)

| 波长 | 有效焦距 | NA | 正入射聚焦效率 | 30° 入射聚焦效率 |
| --- | --- | --- | --- | --- |
| 445 nm | 425.2 μm | 0.33 | 9.27% | 7.47% |
| 532 nm | 370.3 μm | 0.38 | 24.8% | 20% |
| 660 nm | 284.6 μm | 0.47 | 52.6% | 41.26% |

以上均为第二套模型，数值在 p.18071 Fig. 7 下面逐项印出。效率分子为三倍焦斑 FWHM 所指圆区内的功率，分母为入射光功率。原文未说明三倍宽度对应半径还是直径。30° 数值只考虑相位分布，p.18072 首句指明再计入 Fig. 9b 的斜入射衍射损失会进一步降低效率。Fig. 6a–b 为目标面点像，Fig. 7a–c 为双片 x 实线、y 虚线 MTF，7d 为单片对照。作者把正入射绿光的 MTF 下降归因于 0.5 μm 以内的离焦、残余球差和前片相位失配。该段给的离焦界限没有用于反推 532 nm 的焦位。Fig. 8 显示非目标谱点也会漂移并损失强度，收录范围为离散三色。[原文 Figs. 6–9](https://www.researchgate.net/publication/341681374_Doublet_metalens_design_for_high_numerical_aperture_and_simultaneous_correction_of_chromatic_and_monochromatic_aberrations)

## 已查材料与仍缺的证据

公开索引提供 Optica 出版 PDF 的 18 页分页文本。核对原刊图注、正文数值、公式说明及两张相位系数表。独立无头 Chrome 取得 Crossref 和延世大学研究门户的作者摘要。Optica 直达返回验证页，ResearchGate 的 PDF、正文及部分图像直达返回 403。本批没有取得能独立读取 Fig. 7 刻度的本地图版，因此空间频率单位留空。DataCite 关联 DOI 与 Zenodo 精确 DOI 查询均为零。仍缺可重算的二维复场或 PSF、逐角逐色峰位、MTF 的频率数表和归一化方法。[出版 PDF](https://www.researchgate.net/journal/Optics-Express-1094-4087/publication/341681374_Doublet_metalens_design_for_high_numerical_aperture_and_simultaneous_correction_of_chromatic_and_monochromatic_aberrations/links/6606973810ca867987264a1e/Doublet-metalens-design-for-high-numerical-aperture-and-simultaneous-correction-of-chromatic-and-monochromatic-aberrations.pdf) · [DataCite](https://api.datacite.org/dois?query=relatedIdentifiers.relatedIdentifier%3A%2210.1364%2FOE.387794%22)
