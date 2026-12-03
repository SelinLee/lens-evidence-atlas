# Dou 2020 · 三束离散可见光的反射式合束镜

Dou、Xie 等在 *Opto-Electronic Advances* 3, 190005（2020）给出反射式单层超透镜设计，以不同入射方向的三色激光照明同一结构。OpenAlex 于 2026-12-03 记录 109 引，Crossref 为 106 引。此前因文中只有模拟而留在待办，现按原作确有光学校正设计及经典原作被引超过 50 次的规则收录。[期刊原作](https://doi.org/10.29026/oea.2020.190005) · [OpenAlex](https://api.openalex.org/works/W3020801164) · [Crossref](https://api.crossref.org/works/10.29026/oea.2020.190005)

Fig. 2 的方形 TiO₂ 柱、SiO₂ 间隔层和 Ag 反射层共同提供反射相位。正文给出完整模型口径 40.4 μm、NA 0.38、共同设计焦距 50 μm，按 101×101 像素优化相位。光线的入射角与颜色绑定，作者未在同一场角扫描整个可见带。[Fig. 2 与设计参数](https://www.researching.cn/ArticlePdf/m00091/2020/3/4/04190005.pdf#page=3) · [完整模型](https://www.researching.cn/ArticlePdf/m00091/2020/3/4/04190005.pdf#page=4)

| 波长 | 入射角 | TE 模拟焦位 | 相对 50 μm 的偏移（本库计算） | 模拟 y 向 FWHM | 模拟聚焦效率（该段未注明偏振） |
| --- | ---: | ---: | ---: | ---: | ---: |
| 473 nm | 0° | 49.90 μm | −0.10 μm | 0.592 μm | 47.82% |
| 532 nm | −17° | 49.45 μm | −0.55 μm | 0.669 μm | 52.04% |
| 632 nm | +17° | 50.05 μm | +0.05 μm | 0.730 μm | 51.82% |

模拟焦位和 y 向半高全宽来自正文 p.5 的印字数值。三色模拟焦位相隔最多 0.60 μm（50.05 − 49.45）。作者未明确三条横向截线是否取自相同的轴向位置。聚焦效率由 p.4 直接给出，分母、积分半径及各波长的入射功率未详述。无法由这些数据求固定像面上的 MTF 或把焦宽变化归因于残余色差。[效率与相位误差](https://www.researching.cn/ArticlePdf/m00091/2020/3/4/04190005.pdf#page=4) · [Fig. 4 与逐色焦位](https://www.researching.cn/ArticlePdf/m00091/2020/3/4/04190005.pdf#page=5)

TM 偏振的结果只有归一化焦场和截线。Fig. S3c 右上印作 532 nm，而图注明列右栏为 632 nm。右栏记录保留两处文字，波长数值留空，未从强度图估算 TM 焦位或 FWHM。[补件 Fig. S3](https://pdfs.semanticscholar.org/5537/6447df209492bfc840cc26bd5a1969fc5f8d.pdf#page=3)

三片 DMD 投影模型采用同一反射镜叠合各色图像。R/G/B 等功率入射时，反射图像强度比为 1/0.878/0.667。为配平颜色，作者将入射强度设为 1/1.138/1.5。两组量都以各自的红通道为 1。应用表单列这两组比值及三色焦场。仍缺制成器件的 PSF、MTF、逐色焦位、实测功率及系统配准误差。[Fig. 5 投影系统模型](https://www.researching.cn/ArticlePdf/m00091/2020/3/4/04190005.pdf#page=6)

## 同批检索范围与去重

于 2026-12-03 以 Crossref 期刊 ISSN 为入口，检索 2023-12-03 至 2026-12-03 的 journal-article，使用题名检索词 `achromatic metalens`。下表给出每个入口实际返回数以及与库中央题录精确匹配的 DOI 数。8 个入口共返回 62 个不同 DOI，10 个已在中央题录中登记。其余 52 个仍包含评论、非光学工作、其他器件和已筛查的候选。这个检索式无法覆盖题名中完全不出现相关词的原作。

| 期刊检索入口 | 返回 | 中央题录已登记 |
| --- | ---: | ---: |
| [Nature Photonics](https://api.crossref.org/journals/1749-4893/works?filter=from-pub-date%3A2023-12-03%2Cuntil-pub-date%3A2026-12-03%2Ctype%3Ajournal-article&query.title=achromatic+metalens&rows=50&select=DOI%2Ctitle%2Cauthor%2Cpublished%2Cscore) | 1 | 0 |
| [Nature Nanotechnology](https://api.crossref.org/journals/1748-3395/works?filter=from-pub-date%3A2023-12-03%2Cuntil-pub-date%3A2026-12-03%2Ctype%3Ajournal-article&query.title=achromatic+metalens&rows=50&select=DOI%2Ctitle%2Cauthor%2Cpublished%2Cscore) | 2 | 0 |
| [Light: Science & Applications](https://api.crossref.org/journals/2047-7538/works?filter=from-pub-date%3A2023-12-03%2Cuntil-pub-date%3A2026-12-03%2Ctype%3Ajournal-article&query.title=achromatic+metalens&rows=50&select=DOI%2Ctitle%2Cauthor%2Cpublished%2Cscore) | 14 | 2 |
| [Nature Communications](https://api.crossref.org/journals/2041-1723/works?filter=from-pub-date%3A2023-12-03%2Cuntil-pub-date%3A2026-12-03%2Ctype%3Ajournal-article&query.title=achromatic+metalens&rows=50&select=DOI%2Ctitle%2Cauthor%2Cpublished%2Cscore) | 17 | 6 |
| [Advanced Science](https://api.crossref.org/journals/2198-3844/works?filter=from-pub-date%3A2023-12-03%2Cuntil-pub-date%3A2026-12-03%2Ctype%3Ajournal-article&query.title=achromatic+metalens&rows=50&select=DOI%2Ctitle%2Cauthor%2Cpublished%2Cscore) | 11 | 1 |
| [Advanced Materials](https://api.crossref.org/journals/1521-4095/works?filter=from-pub-date%3A2023-12-03%2Cuntil-pub-date%3A2026-12-03%2Ctype%3Ajournal-article&query.title=achromatic+metalens&rows=50&select=DOI%2Ctitle%2Cauthor%2Cpublished%2Cscore) | 6 | 0 |
| [ACS Nano](https://api.crossref.org/journals/1936-086X/works?filter=from-pub-date%3A2023-12-03%2Cuntil-pub-date%3A2026-12-03%2Ctype%3Ajournal-article&query.title=achromatic+metalens&rows=50&select=DOI%2Ctitle%2Cauthor%2Cpublished%2Cscore) | 4 | 0 |
| [Optica](https://api.crossref.org/journals/2334-2536/works?filter=from-pub-date%3A2023-12-03%2Cuntil-pub-date%3A2026-12-03%2Ctype%3Ajournal-article&query.title=achromatic+metalens&rows=50&select=DOI%2Ctitle%2Cauthor%2Cpublished%2Cscore) | 7 | 1 |

- Guo 的聚合物消色散数和材料折射率可核，摘要给出的制成镜头效率只对应 550 nm。保留候选，待找到同一镜跨色校正的器件证据。[原作摘要](https://doi.org/10.1002/adma.74791)
- 扩视场光场 XR 阵列通过各子透镜的线性相位项校正离轴成像。原作设计波长为 525 nm。AR 波导另文的校正对象是 RGB 的出射角。两项结果均未用作消色差超透镜焦移读数。[XR 阵列正文 Fig. 2 与设计公式](https://pmc.ncbi.nlm.nih.gov/articles/PMC13315926/) · [波导原作 Fig. 2](https://doi.org/10.1038/s41377-025-01761-w)
- Liu 2025 的全息实验用两枚可调液体镜改变重建深度及大小。Fig. 5 有 473、532、638 nm 的多色图像，需要逐色控制条件才能判定同一设置下的光学残差。Xia 2025 则明确以不同波长的涡旋环直径恒定定义消色差。两篇研究的原始量均未移入逐色轴向焦位表。[Liu 的 Fig. 5](https://scholars.cityu.edu.hk/ws/portalfiles/portal/301989251/282820237.pdf#page=9) · [Xia 原作 Figs. 3–4](https://pmc.ncbi.nlm.nih.gov/articles/PMC12749659/)
- 另沿经典原作检索复查 Dong 的深度网络工作。作者以网络恢复单镜原始图像的色差，本次未核到光学共焦设计。Hu 的四镜全斯托克斯实物 2026-12-03 仍为 OpenAlex 46 引、Crossref 27 引，另查 Semantic Scholar 39 引，未达经典门槛。[Dong 作者稿 Fig. 1](https://arxiv.org/pdf/2308.00211) · [Hu 引用记录](https://api.openalex.org/works/doi:10.1021/acs.nanolett.4c03785)
