# Hasegawa 2026 毫米级单层离散 RGB 超透镜

2026-11-18。纳入依据是新近实制的 1 mm 单层 SiN RGB 器件及逐波长实测焦距、效率及作者由实测剖面计算的 MTF 和 Strehl。按 DOI 和题名查项目及指定本地参考文献。采用同一研究编号 `hasegawa2026`。Crossref 与 OpenAlex 日期为 2026-11-11，作者机构公告所写刊出日为 11-12 JST，矩阵采用原刊年份和文章编号 e72174。未用引用量或影响因子。[期刊正式版](https://onlinelibrary.wiley.com/doi/pdfdirect/10.1002/lpor.72174) · [作者机构说明](https://www.tuat.ac.jp/outline/disclosure/pressrelease/2026/20261111_01.html)

TSF 用波长相关的常数相位偏移匹配三个波长的空间焦点，允许各波长存在光学到达时间差。作者展示 LCD RGB 伪白光照明的标靶图及 LCD 彩色图案。正式主文 Fig. 4a–b 报口径 1 mm、NA 0.1，十字形 SiN 柱高度 1750 nm，§2.6 报周期 340 nm。设计焦距 5.05 mm。400、490、580、680 nm 的实测结果显示设计波长之外仍有焦差。

| 波长 (nm) | 准直激光焦距 (mm) | 卤素灯滤片、物距 500 mm 的峰位 z (mm) | x 向 FWHM (μm) | PSF Strehl | 透过率 (%) | 聚焦效率，相对透过功率 (%) |
| --- | --- | --- | --- | --- | --- | --- |
| 450 | 5.07 | 5.08 | 2.75 | 0.80 | 55 | 8 |
| 532 | 5.03 | 5.10 | 2.65 | 0.97 | 80 | 26 |
| 633 | 4.98 | 5.11 | 3.39 | 0.95 | 82 | 23 |

准直激光的焦距和 FWHM 见 p7 §2.4 对应 Fig. 4c–d 的文字，各自相对 5.05 mm 参考的焦差为 +20、−20、−70 μm。卤素灯/滤片的实测峰位见 p8 §2.4 和 Fig. 5b/d/f，焦差为 +30、+50、+60 μm。六项偏差均由本库以印字相减，原文精度为 0.01 mm。两套照明、共轭和谱宽分别记录。§4.3 指明有限物距装置的 1 mm 针孔距超透镜 500 mm。Fig. 5a/c/e/g 未直报精确峰位，490 和 580 nm 有副焦点。Fig. 5i 是模拟，四条实测峰位留空。[正式主文 §§2.4、4.3](https://onlinelibrary.wiley.com/doi/pdfdirect/10.1002/lpor.72174)

Fig. 4d 焦斑是扣背景后的 x 向线剖面。Strehl 由作者在 50 μm 窗中对实测与理论剖面分别做等积分功率归一后比较峰强。Fig. 4e 的 MTF 来自线剖面傅里叶变换。作者机构 Fig. 3g–i 可核横轴 0–200 cycles/mm、纵轴无量纲 MTF，三条曲线零频为 1。方向为轴上 x，频率逐点表、二维实测 PSF、有效 μm/px、窗和离散 FFT 细节均未取得。曲线仅作定位。20× Mitutoyo 和 Thorlabs CS165MU/M 见 §4.3。[机构原图](https://www.tuat.ac.jp/images/tuat/outline/disclosure/pressrelease/2026/20261111_01_03.png)

主文 pp7–8 §2.4 报透过率为器件透过总功率除以 1 mm 口径内入射功率。作者聚焦效率的焦区写作 3×FWHM，分母为器件透过总功率。焦区标称尺度的半径/直径、详细形状和重复误差待核，两功率比各有字段。Fig. 6c–h 的实拍条件保留物距、USAF 或 LCD 图案、照明和传感器信息。缺少定量横向色差和成像 MTF。作者用于标靶的亮暗差判据仅作成像说明。[正式主文 §§2.4–2.5](https://onlinelibrary.wiley.com/doi/pdfdirect/10.1002/lpor.72174)

核到期刊 PDF 索引的正文和图注。独立无头 Chrome 访问 DOI 出版社正文、PDF 和 SI 入口返回 403，未取得 PDF 字节或 SI。作者机构联合发布 PDF 与图像均 200，复刊的焦斑与 MTF 图已视觉核对。Crossref 未列关联材料，DataCite 按精确关联 DOI 返回 0 条，OpenAlex 只列期刊正式版，Europe PMC 无匹配。作者实验室公告 200，正文指向期刊和机构公告。主文 Data Availability Statement 指定向通讯作者合理请求，未联系作者。[Crossref 记录](https://api.crossref.org/works/10.1002/lpor.72174) · [作者机构联合发布](https://www.tuat.ac.jp/documents/tuat/outline/disclosure/pressrelease/2026/20261111_01.pdf)

## 2026-12-01 两套三色聚焦实验与标靶成像

沿 Baek 2022 的后续引用重新核对这只 1 mm、NA 0.1、设计焦距 5.05 mm 的镜片。应用表将准直激光与 500 mm 物距针孔的三色结果分列。在 450、532、633 nm，按上表作者印出的焦位取最大值减最小值，得到 90 μm（准直激光焦距）与 30 μm（针孔成像强度峰）。两者各用同一套光路的三个数，未校正原文舍入或扫描不确定度。四个非设计色有场图，490 和 580 nm 还出现副焦点。Fig. 5i 段给出的约 4.6、5.5 mm 属于模拟。逐色激光焦斑、Strehl、MTF 和功率比另列于各自焦面。蓝光 Strehl 取作者实际印出的 0.80。作者在 §2.6 讨论加工误差及 340 nm 周期可能造成的高阶模式，未单独测量残余焦差对效率的贡献。[主文 pp.7–11](https://onlinelibrary.wiley.com/doi/pdfdirect/10.1002/lpor.72174#page=7) · [作者机构 Fig. 3](https://www.tuat.ac.jp/images/tuat/outline/disclosure/pressrelease/2026/20261111_01_03.png)

Fig. 6c–f 在 20 mm 物距拍摄同一 USAF 靶，分别用 LCD 伪白光、蓝、绿和红光照明。作者报横向放大率 0.38，图注给像方 10 μm 和物方 26 μm 两种标尺，换算约 0.385。四幅插图均展示 G3E2 和 G3E3。§2.5 只在伪白光下报告 G3E3（约 10 lp/mm）的亮暗强度差仍高于最大值的 15%。各单色的对比度及换色时是否固定像面均待核。Fig. 6g–h 是距镜 20 mm 的 LCD 彩色图案实拍，其独立倍率、定量色差及 SNR 待核。作者机构把轻量 AR 眼镜列作展望，论文演示的系统是彩色相机。[主文 §2.5](https://onlinelibrary.wiley.com/doi/pdfdirect/10.1002/lpor.72174#page=9) · [机构原图](https://www.tuat.ac.jp/images/tuat/outline/disclosure/pressrelease/2026/20261111_01_04.png) · [机构公告 p.1](https://www.tuat.ac.jp/documents/tuat/outline/disclosure/pressrelease/2026/20261111_01.pdf)

复核期刊 14 页正式版索引、Data Availability 和补件入口。两处 Wiley 补件链接的本机请求均返回 403。DataCite 精确关联 DOI 和 Zenodo 按 DOI 检索均返回零条。已取得机构公告及两份原图；未取得原始焦场数组、有效空间采样、逐频 S/T MTF 或补件 Table S4 的滤片带宽。作者提供依合理请求获取数据的渠道。[期刊补件](https://onlinelibrary.wiley.com/doi/suppl/10.1002/lpor.72174/supinfo/lpor72174-sup-0001-SuppMat.pdf) · [DataCite](https://api.datacite.org/dois?query=relatedIdentifiers.relatedIdentifier%3A%2210.1002%2Flpor.72174%22) · [Zenodo](https://zenodo.org/api/records?q=%2210.1002%2Flpor.72174%22)
