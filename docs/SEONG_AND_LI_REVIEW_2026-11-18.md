# Seong 2026 色散参照与 Li 2021 近眼成像补核

2026-11-19 按原始光学校正证据复核，Seong 的焦距随波长变化，各颜色分别调焦，作为普通色散参照移出消色差矩阵。下列记录保留其证据和出处。[逐篇准入复核](ACHROMATIC_ELIGIBILITY_AUDIT_2026-11-19.md)

核对日期 2026-11-18。选入 Seong 的依据是 5 mm 实制可见光器件的逐色 PSF、Strehl 和效率，为同口径不同波长下的色散表现提供参照。研究沿已入库的两项 Jeon RGB 工作的引用找到，归普通色散对照。Li 已入库，本批选其作为毫米级离散 RGB 消色差和 VR/AR 实拍的经典原始研究，补齐标靶及系统条件。入选依据为器件和实测内容。

## Seong 2026

主文 p5–6、Fig. 4a–b。实制 ZrO₂ 10 nm 紫外镜和 TiO₂ 20 nm 可见光镜均为 5 mm，同为 532 nm 几何相位设计，名义 NA 0.20、焦距 12.25 mm。作者在色散设计段列有效焦距与 NA。数据库保留原值和方法语境，逐波长实测焦位及轴向焦差留空。

| 涂层和测试光 | 作者有效焦距（mm） | 作者有效 NA | x 向 FWHM（μm） | Strehl | 聚焦效率 |
|---|---:|---:|---:|---:|---:|
| ZrO₂，320 nm | 20.4 | 0.12 | 1.482 | 0.88 | 69.9% |
| TiO₂，450 nm | 14.5 | 0.17 | 1.516 | 0.85 | 70.9% |
| TiO₂，532 nm | 12.25 | 0.20 | 1.455 | 0.88 | 74.9% |
| TiO₂，635 nm | 10.2 | 0.24 | 1.813 | 0.70 | 68.8% |

效率为焦区收集功率除以入射光功率，具体焦圈、功率数表和重复次数待核。采用 Fig. 4b 蓝光印字 0.85，正文对 320–532 nm 的概括为 >0.85，原文差异保留。单元模拟在 250–400 nm、400–700 nm 的 CPT 均值约 69%、75%。审稿 PDF p27 Response 2.1 说明模型分母为单元透过功率。

主文 p8 Methods 式 (7) 与补充材料 p20 Fig. S17 给出实测 PSF 的二维傅里叶幅值及理想对照。横轴为 f/fc，二维曲面采用 fx/fc、fy/fc，纵轴或高度为 MTF。正文报告统一截止 752 lp/mm，原文缺少逐谱阈值和该尺度与归一化曲线的标定步骤。PSF 的样面像素尺、背景、裁边、场点和 1D 取向均待核。期刊 Source Data、主文 Data availability、正式补件、透明审稿材料、PMC 公开对象及 DataCite 的精确关联 DOI 入口均检查过。作者写明数据可向通讯作者索取。公开对象中取得论文、补件和发表图，逐频数表和原始 PSF 未取得。

主文 Fig. 5d 和审稿 PDF pp16–17 Response 1.4b 显示 OLED 的红、绿、蓝图在各自焦距拍摄。各通道保留独立的成像记录，中心波长、实测色移、SNR 均留空。紫外相机样张单列，审稿回应提到带内焦距色散造成的模糊。

[主文 PDF](https://www.nature.com/articles/s41467-026-74547-2.pdf) · [正式补件](https://static-content.springer.com/esm/art%3A10.1038%2Fs41467-026-74547-2/MediaObjects/41467_2026_74547_MOESM1_ESM.pdf) · [透明同行评议](https://static-content.springer.com/esm/art%3A10.1038%2Fs41467-026-74547-2/MediaObjects/41467_2026_74547_MOESM2_ESM.pdf) · [PMC 公开对象](https://pmc-oa-opendata.s3.amazonaws.com/?list-type=2&prefix=PMC13444320.1%2F)

## Li 2021

- 正式主文 p4 Fig. 3A–C，NA 0.7 镜在 488/532/658 nm 使用约 1 nm 线宽的激光二极管，辨认 USAF 第 7 组第 5/6 元素，最小线宽约 2.2 μm。G/H 的三色合成白光另记。
- 同页 Fig. 3I–L，NA 0.3 镜在 470/548/647 nm 观察第 7 组，单色采用线宽 >5 nm 的超连续谱可调光源。RGB 合成白光另记。该镜的最小可辨线宽暂留空。
- 主文 pp5–7 Figs. 4–5。被动 VR 在 548 nm 辨认直径 1.3 μm 的掩模圆点，光路示意标眼距约 7 cm。光纤扫描用 RGB 源，线宽 <5 nm。作者在 Discussion 给 VR 视场 <10°，数据库按上界保存。被动/扫描 VR 与被动/扫描 AR 各归实际系统，系统 MTF、SNR 和横色差待核。
- 既有的 NA 0.7 三色最大焦差约 1 μm 保留。逐色绝对焦位、NA 0.3 轴向残差、原始 PSF 和 MTF 数表继续补证。正式 PMC 对象清单仅含正文和发表图片。期刊正式 Supplementary PDF 及旧 DC1 本次返回 403，S3/S5/S14 的条件待完整原件核对。

[Li 2021 正式 PDF](https://pmc-oa-opendata.s3.amazonaws.com/PMC7840120.1/PMC7840120.1.pdf) · [PMC 公开对象](https://pmc-oa-opendata.s3.amazonaws.com/?list-type=2&prefix=PMC7840120.1%2F)

## 入库

同一文献按一篇归组。Seong 新增 14 条记录、8 个器件/测量/系统配置。Li 补 12 条记录、6 个测量/系统配置。两篇均未加入读图估值或独立复算的 MTF。合计 38 篇、221 个配置、1442 条记录。

## 2026-11-30 · Li 的标靶成像与近眼显示任务

Li 等在 2 mm、NA 0.7 三色镜上实测聚焦并给出约 1 μm 的跨色最大焦差，另以标靶和近眼光路测试成像。按经典文献保留；2026-11-30 查得 Crossref 328 次、OpenAlex 371 次。[Crossref](https://api.crossref.org/works/10.1126/sciadv.abe4458) · [OpenAlex](https://api.openalex.org/works/https://doi.org/10.1126/sciadv.abe4458)

| 光路及原文位置 | 原文支持的结论 | 比较条件及缺口 |
| --- | --- | --- |
| p.4 Fig. 3A–C，独立 USAF 台 | NA 0.7 镜在 488／532／658 nm 均可辨靶上约 2.2 μm 的最细单线，作者提到轻微彗差。 | 第 7 组第 5、6 元素，激光线宽约 1 nm。NA 0.3 的 Fig. 3I–L 另用超连续光源。各场点的极限分辨率、共同像面和定量对比阈值待核。[原图](https://pmc-oa-opendata.s3.amazonaws.com/PMC7840120.1/PMC7840120.1.pdf#page=4) |
| p.5 Fig. 4A、C、D，被动 VR | VR 装置眼距约 7 cm。548 nm 照明下，盾形掩模内直径 1300 nm（1.3 μm）的圆点在模拟眼实拍中可辨。 | 筒镜模拟晶状体，CMOS 模拟视网膜。保留标靶尺寸、约值和照明条件；眼盒、圆点间距、实测 MTF 和人眼视力待核。[原图](https://pmc-oa-opendata.s3.amazonaws.com/PMC7840120.1/PMC7840120.1.pdf#page=5) |
| pp.5–6 Fig. 4B、E–P，扫描 VR | 548 nm 的 E–H 是 1 MP 二值图案；I 的三角形用四级，J 的方形用五级，K 用连续调制。O 显示 RGB 字母；P 实拍七色盾形，三原色加四种混色。 | 二值示例用 Lissajous 扫描与开／关调制，1 MP 表示图案规模。各激光线宽 <5 nm。完整颜色坐标、整机配准误差及场点 MTF 待核。[正文](https://pmc-oa-opendata.s3.amazonaws.com/PMC7840120.1/PMC7840120.1.pdf#page=6) |
| p.6 Fig. 5A–D，AR 合成器 | 被动紫色盾形（B）、扫描图标（C）和扫描 RGB 字母（D）分别与实景同框。 | 图注给出演示配置和内容。各色焦面、场点和叠加偏差未取得数表。[原图](https://pmc-oa-opendata.s3.amazonaws.com/PMC7840120.1/PMC7840120.1.pdf#page=6) |

本机独立无头 Chrome 取得 PMC 正式 PDF 和 XML；PDF 为 8 页、1,689,230 字节，SHA-256 为 `d3f65dc84d74f4cc39fa01df4a8dae28b6e131681d2d45927aebca4b3f7c1da3`。对照 XML、PDF 印字、p.4–6 渲染图和相邻段落。期刊现行补件 PDF、旧 DC1、以关联 DOI 查询 Figshare 的入口和 Harvard 实验室正文镜像本批均返回 HTTP 403。S5、S6、S8、S9、S12 的检索仍开放。各系统沿用已登记光路，单镜 RGB 的三个数值不移入显示光源或 AR 实拍读数。p.7 Discussion 给出 VR 视场 <10° 的原因，方向和逐场原始测量仍待核。
