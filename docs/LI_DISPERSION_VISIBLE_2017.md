# Li 2017 的三色模拟焦差

Ke Li 等人的 *Dispersion controlling meta-lens at visible frequency* 发表于 *Optics Express* 25(18), 21419–21427。它引用了已入库的 Lin 2016。2026-12-02 查得 OpenAlex 110 引、Crossref 105 引、Semantic Scholar 70 引，满足经典原作条件。M1、普通色散对照以及 M2–M5 使用同一文献编号 `li2017dispersion`。[正式 DOI](https://doi.org/10.1364/OE.25.021419) · [OpenAlex](https://api.openalex.org/works/https://doi.org/10.1364/OE.25.021419) · [Crossref](https://api.crossref.org/works/10.1364/OE.25.021419) · [Semantic Scholar](https://api.semanticscholar.org/graph/v1/paper/DOI:10.1364/OE.25.021419?fields=title,citationCount)

## M1 的设计与结果

Fig. 2b、c 与第 21423 页 §2 给出三色共轴设计。模型半径为 8.1 μm，换算口径为 16.2 μm，作者计算 NA 为 0.6294。三个设计波长使用共同焦距 10 μm。硅纳米柱高 400 nm，晶胞周期 200 nm。Fig. 1d 的半径 3 μm 是布局示意所用的尺寸。[Optica 提供的全文预览，§2](https://www.researchgate.net/publication/319279141_Dispersion_controlling_meta-lens_at_visible_frequency)

| 模拟波长（nm） | M1 模拟焦位（μm） | 相对设计面的有符号偏差（μm，本库计算） | 模拟横向 FWHM（nm） | 作者理论参考 FWHM（nm） | 模拟聚焦效率 | 普通镜模拟焦位（μm） |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 473 | 10.19 | +0.19 | 380 | 383 | 21.13% | 11.62 |
| 532 | 10.19 | +0.19 | 437.4 | 430.8 | 54.66% | 9.89 |
| 632.8 | 9.89 | −0.11 | 490.6 | 502.5 | 31.49% | 7.74 |

第 21424 页 §3 在 Fig. 3 前列出逐色数值，a–d 对应普通镜，e–h 对应 M1。各模拟轴向焦位减去 M1 的 10 μm 设计焦距，得到表中的有符号差。三色最远与最近焦位之差为 M1 的 0.30 μm、普通镜的 3.88 μm，均由本库按作者印字计算。普通镜在 532 nm 针对 10 μm 焦距设计。[原文第 21424 页](https://www.researchgate.net/publication/319279141_Dispersion_controlling_meta-lens_at_visible_frequency) · [Fig. 3](https://www.researchgate.net/figure/The-comparison-of-normal-flat-meta-lens-and-achromatic-meta-lenses-a-c-Simulative_fig3_319279141)

作者给出的功率分母为入射光功率，分子为聚焦光束功率，焦区积分半径、采集窗口和取面细节未列出。Fig. 1b 另给晶胞交叉偏振转换率。Fig. 3e–g 的焦面横向宽度可核到数值，截线方向和三个截面是否均固定在 z=10 μm 仍不确定。三波长轴向图分别使用各自的最大光强归一化，不能从图的显示亮度推算绝对功率。论文缺实物焦差、实测 PSF、方向 MTF、Strehl 或终端成像演示。[原文 §§2–4](https://www.researchgate.net/publication/319279141_Dispersion_controlling_meta-lens_at_visible_frequency)

## 对照与复核入口

M2、M3 主动改变三个轴向焦点的排序，M4、M5 为两种横向分色配置。四个模型和普通镜分别留在底稿。应用表将 M1 归入三色共焦设计与模拟，焦位、点斑和效率均关联到各自波长。作者未给该任务的通用验收阈值。[Figs. 2、4、5 与结论](https://www.researchgate.net/publication/319279141_Dispersion_controlling_meta-lens_at_visible_frequency)

本次通过可检索的出版社全文预览核对页码、图注和原文数字，正式期目录同时列有书目信息和 HTML/PDF 入口。独立无头 Chrome 打开全文预览和图页均返回 HTTP 403，期刊 PDF 入口显示验证页；没有取得独立 PDF 或原始场数组。Crossref 的 DOI 和卷期记录可由本机直接读取。[期刊目录](https://opg.optica.org/oe/issue.cfm?issue=18&volume=25) · [Crossref](https://api.crossref.org/works/10.1364/OE.25.021419)
