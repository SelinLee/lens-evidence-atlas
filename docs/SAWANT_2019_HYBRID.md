# Sawant 等的平凸透镜色散补偿模型

*Advanced Materials* 31(3), 1805555，2018-11-23 在线，2019 年刊出。文献号对应 DOI `10.1002/adma.201805555`。Liang 2019 原作参考 95 指向此文。2026-12-02 核到 OpenAlex 59 引、Crossref 56 引，满足经典原作准入条件。2021 年的厘米级混合透镜实物另有 DOI 与文献号。[原刊](https://doi.org/10.1002/adma.201805555) · [OpenAlex](https://api.openalex.org/works/W2900846359) · [Crossref](https://api.crossref.org/works/10.1002/adma.201805555) · [Liang 原作参考 95](https://api.crossref.org/works/10.1364/OPTICA.6.001461) · [2021 年实物](SAWANT_HYBRID_REVIEW_2026-11-19.md)

| 配置 | 作者验证了什么 | 证据与限制 |
| --- | --- | --- |
| 径向相位梯度超表面与平凸镜 | MATLAB 光线追迹。轴上平行光先入射曲面，平面上叠加式 (2) 的相位梯度。作者报告 600–800 nm 内相对裸镜的色散补偿最高约 94%。该波段有 600–780 nm 落在本库的可见光范围。 | p.3 式 (2) 后、p.4 Fig. 2b。这里的 r 是光线到轴的高度，R 是折射面的曲率半径。两者都不能直接填作器件口径。图中保留不同光线高度的焦距曲线，作者指出校正后仍有明显单色像差。[作者组全文](https://capasso.seas.harvard.edu/sites/g/files/omnuum6306/files/capasso/files/adma.201805555.pdf#page=3) |
| 同一平凸裸镜 | 相同轴向入射条件下，追迹焦距随波长及光线高度的变化。 | Fig. 2a 为对照，b 为加装超表面的计算，焦距以 mm 表示。正文给出的补偿率是最高约值，缺少各高度的独立补偿率、逐色焦距数表和明确的百分比计算式。[作者上传的图 2](https://www.researchgate.net/figure/Ray-tracing-analysis-showing-a-dispersion-shift-of-the-focal-length-for-a-plano-convex_fig2_329157168) |
| 等相位梯度超表面与棱镜 | 对样机制备后在傅里叶面测量光束折射方向随波长的变化。 | Figs. 1、3、4。Fig. 1 的 NA 0.2 属于测量物镜。摘要的约 150 nm 带宽描述实测偏转。此实验不提供所提平凸透镜的实测焦距、MTF 或效率。[作者摘要](https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A10.1002%2Fadma.201805555&resultType=core&format=json) |

公开比较收录一个连续波段聚焦模型，普通镜对照存于底稿。用途表将聚焦标为模拟，将作者提及的成像和增强现实记为展望。混合聚焦任务收录 94% 的原文限定；器件口径、NA、设计焦距、实测残余焦移和成像性能留空。

本次读到作者组排版稿的可检索版本和通讯作者团队上传的同版全文。独立无头 Chrome 直取 Harvard PDF 和 Wiley 的 `adma201805555-sup-0001-S1.pdf` 均返回 403。可由 Europe PMC 打开作者摘要并核对题录和装置归属。主文将推导指向补件 S6、MATLAB 追迹指向 Fig. S5.2。按 DOI 查 HAL 未返回记录，DataCite 关联检索和 Zenodo DOI 检索为零项。仍待补件内可复用的几何和模型输入，或各光线高度对应的原始焦距数组。[Wiley 补件入口](https://advanced.onlinelibrary.wiley.com/doi/suppl/10.1002/adma.201805555/supinfo/adma201805555-sup-0001-S1.pdf) · [DataCite](https://api.datacite.org/dois?query=relatedIdentifiers.relatedIdentifier%3A%2210.1002%2Fadma.201805555%22) · [Zenodo](https://zenodo.org/api/records?q=%2210.1002%2Fadma.201805555%22&size=5)
