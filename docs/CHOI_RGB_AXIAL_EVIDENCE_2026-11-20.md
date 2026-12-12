# Choi 2025 厘米级 RGB 超透镜的焦距误差及焦斑协议

Choi 等，*Nature Materials* 24, 535–543，DOI `10.1038/s41563-025-02121-0`，2025-02-24 正式在线。2025 年 3 月中科院期刊分区表材料科学大类一区。作者用全口径 FDTD 和伴随拓扑优化使树脂同心环超透镜在 450、532、635 nm 三个指定谱点近似共焦，制备 1 cm、设计 NA 0.70 的实物。三色轴向测量见 Fig. 3b。同研究的全息近眼显示还用 CGH 校正场相关像差。主文和公开补充材料共用原文编号。[原刊](https://www.nature.com/articles/s41563-025-02121-0) · [分区版本](https://m.ais.cn/journal/database/6054)

主文数值以用户参考目录中的 10 页排版稿 `s41563-025-02121-0.pdf` 为依据，页码按文件顺序。首页上线日仍是占位符。原刊页面核对发表信息、Fig. 3 题名与数据声明。排版稿 SHA-256 为 `cb66d1523c9ceb0d68467e9a994c0d49fbfbcdc1c581f7ca852f8d18b4f2b043`。正式补件 `41563_2025_2121_MOESM1_ESM.pdf` 共 34 页，官方 CDN 的两份下载均为 2235231 字节，SHA-256 为 `ca52ff345b1f36686f9279d300132af639573a9e98cc6d8a7f48bf20ffd2c262`。[正式补件](https://static-content.springer.com/esm/art%3A10.1038%2Fs41563-025-02121-0/MediaObjects/41563_2025_2121_MOESM1_ESM.pdf)

| 原始记录 | 定位 | 实验条件 |
| --- | --- | --- |
| 635 nm 相对设计焦距偏差 5.77 μm，0.11% | 排版稿 pp.3–4 光学表征，p.5 Fig. 3b。补件 p.24 Note 12 给名义约 5.1 mm | 作者由实测轴扫给出幅值，未写符号和精确归一化分母。5.77／5100×100≈0.113%，与公布的百分数精度一致 |
| 三色实测相对轴向强度图 | 排版稿 p.5 Fig. 3b | X 是横向位置，Z 是相对轴向位置，二者单位 μm。色标为归一化强度 0–1。绝对焦距、轴向零点标定、峰位求取法、残余 RGB 互差待补。Fig. 3a 是模拟 |
| z 扫描步进 0.5 μm | 补件 p.20 Note 10、Fig. S9 | CPS450、CPS532、CPS635 激光经光纤准直照满口径。LMPLFLN 100X 物镜、TTL180-A 管镜和 INFINITY2-1RC CCD 继像。0.5 μm 是平台步进，焦位误差和横向像素尺度待补 |
| 平均有效 NA 约 0.55 | 排版稿 p.4 光学表征，p.5 Fig. 3c,d | 各色最佳焦面 x 向 FWHM 0.4821、0.4732、0.5565 μm。保留作者用 0.514λ/FWHM 求得的三谱点均值，与名义设计 NA 0.70 分列 |
| 三色聚焦效率为 10.05／10.64／9.51% | 排版稿 p.4 光学表征、p.5 Fig. 3d，补件 p.20 Note 10、p.31 Table 1 | 设计段的 3×FWHM 属于模拟光通量计量。实测积分窗口和分母未给。补件 Table 1 的非偏振光比较列给总体 10%，逐色测量的偏振未单列 |
| USAF 成像与系统条纹对比 | 排版稿 p.5 Fig. 3e；补件 pp.21–22 Note 11、p.29–30 Note 14 | Fig. 3e 是按 6.4 倍缩小的 USAF 靶，作者明确补件的分辨率还受前置 0.30 NA 物镜制约。裸镜仅公布 PSF、靶图及剖面。近眼系统用 Eq. S31 的 Michelson 条纹对比度评价 CGH 校正，保留在 XR 配置 |

2026-11-20 核原刊 Data availability、Supplementary Information、作者 POSTECH 发布目录及档案检索。作者说明可向通讯作者合理请求数据。原刊补件区列一份 PDF，未列独立 Source Data。POSTECH 条目指回原刊并链接报道。按 DOI 查 DataCite 的关联标识符和 Zenodo 均为 0。公开数表、原始二维及轴向 PSF、横向标尺、轴向零点、去背景或裁剪协议、逐色测量的功率分母和积分范围仍缺。原文数值入库，轴扫图保留定位，绝对焦距轴留空。[原刊](https://www.nature.com/articles/s41563-025-02121-0) · [作者目录](https://photonics.postech.ac.kr/publications) · [DataCite DOI 关联查询](https://api.datacite.org/dois?query=relatedIdentifiers.relatedIdentifier%3A%2210.1038%2Fs41563-025-02121-0%22)

## 2026-11-29 三色模拟焦斑和有效 NA 复算

再核用户参考目录的排版稿 p.4 Characterization of metalens 和 p.5 Fig. 3c–d。灰虚线为优化理想镜 FDTD 横向剖线，彩色实线为各色各自最佳焦面的 x 剖线。两序列共用 1 cm、设计 NA 0.70 和三设计波长。波长由 nm 换成 μm 后用论文公式 `0.514 × λ / FWHM` 复算。按三个未舍入值等权平均约 0.548，与论文的约 0.55 一致。[原刊 Fig. 3](https://www.nature.com/articles/s41563-025-02121-0/figures/3)

| 波长 (nm) | FDTD FWHM (μm) | 实测 FWHM (μm) | 实测相对 FDTD 增量 (μm) | 本库复算有效 NA |
| --- | --- | --- | --- | --- |
| 450 | 0.336 | 0.4821 | +0.1461 | 约 0.4798 |
| 532 | 0.4029 | 0.4732 | +0.0703 | 约 0.5779 |
| 635 | 0.469 | 0.5565 | +0.0875 | 约 0.5865 |

p.4 将实测／模型差异联系到制作误差和照明不均。三色焦斑是在各自最佳焦面测得，共同评价平面的焦斑及残余焦差对像质的独立影响仍待测。现有 635 nm 对名义设计面偏差 5.77 μm 保留在对应谱点。p.3 另有三个模型效率和 3 × FWHM 的通量说明，Note 9 对应模型优化目标，逐值谱点顺序和光通量分母待核。本轮正式期刊 HTML 200，PDF 入口返回 HTML。正式补件取到 34 页、2,235,231 字节，SHA-256 与上一轮相同。[正式期刊](https://www.nature.com/articles/s41563-025-02121-0) · [补件 Notes 9–10](https://static-content.springer.com/esm/art%3A10.1038%2Fs41563-025-02121-0/MediaObjects/41563_2025_2121_MOESM1_ESM.pdf#page=18)

## 2026-11-30 有限共轭标靶分辨率及焦斑接收链

补件 pp.21–22 Note 11、Fig. S10a–b 对同一 1 cm、设计 NA 0.70 的三色镜使用独立标靶台。各色激光经扩散片照明反相 USAF 1951 靶。UPLFLN 10X 前置物镜把靶像缩小 6.4 倍，PLN 40X 放在超透镜位置标定尺度。超透镜、Thorlabs TTL180-A 管镜和 Lumenera INFINITY2-1RC CCD 接收。下表采用 p.22 最后一句的逐色印字，对应第 6 组实拍可辨对象侧单线宽。[补件 Fig. S10](https://static-content.springer.com/esm/art%3A10.1038%2Fs41563-025-02121-0/MediaObjects/41563_2025_2121_MOESM1_ESM.pdf#page=21)

| 波长 (nm) | 作者辨认的最小单线宽 (μm) | 前置物镜的 Abbe 参考 (μm) | 原图 |
| --- | ---: | ---: | --- |
| 450 | 0.8625 | 0.75 | Fig. S10b 左，蓝光 |
| 532 | 0.96875 | 0.8867 | Fig. S10b 中，绿光 |
| 635 | 1.0875 | 1.0583 | Fig. S10b 右，红光 |

p.21 图注列 G6E2、E3、E4 与 450、532、635 nm，按文字次序配对时，E2 的标称线宽最大，E4 最小，与 p.22 的逐色数值顺序相反。第 6 组线宽按 USAF 标准标称尺寸并除以 6.4，E4、E3、E2 依次约 0.86、0.97、1.09 μm。数据库保留 p.22 明确绑定波长的原值，逐色元素号留空。三图的剖线横轴为 X（μm），纵轴为归一化强度，蓝／绿／红所示位置范围约 0–5.1／6.2／7.2 μm。Fig. S10b 未给共同评价面、像距、数值场点、对比阈值、剖线数据数组和 MTF。主文 Fig. 3e 的第 4 组用于较粗靶纹展示。p.22 的 `λ/(2 NA)` 参考取前置物镜 NA 0.30，其分辨率会限制最小靶线。[补件 p.22](https://static-content.springer.com/esm/art%3A10.1038%2Fs41563-025-02121-0/MediaObjects/41563_2025_2121_MOESM1_ESM.pdf#page=22) · [USAF 组元计算](https://www.edmundoptics.ca/knowledge-center/tech-tools/1951-usaf-resolution)

另核 Note 10、Fig. S9 的独立焦斑接收链。Evident M1703E 厂家目录 PDF p.20 的 LMPLFLN100X 行标称 NA 0.80、f 1.8 mm、工作距 3.4 mm。Lumenera 厂家规格 PDF p.2 对 INFINITY2-1R 系列给出 4.65 × 4.65 μm 像元、1392 × 1040 像素、支持 2×2 与 4×4 合并，Ordering Information 列论文同型号 INFINITY2-1RC。实际合并模式、系统继像放大率、焦面坐标原点、原始强度阵列和去背景条件仍待作者数据。Note 10 和 Note 11 对同型号 TTL180-A 的厂商归属有差异，已按各注保留定位。补件、目录、相机规格复载实际取件 200，后两份的 SHA-256 分别为 `dac49cd7302d9e4b9e4ed25fe2821f7c25f31b59ca22223ae708693da49e531c`、`b1e14f37d02b70e80a2958015c12ec1ecd4c967a89e8d72971d9696f03827069`。[补件 Fig. S9](https://static-content.springer.com/esm/art%3A10.1038%2Fs41563-025-02121-0/MediaObjects/41563_2025_2121_MOESM1_ESM.pdf#page=20) · [Evident 目录](https://adobeassets.evidentscientific.com/content/dam/downloads/276827715/M1703E_MicroscopeComponentsGuide_EN_2023_10_Web.pdf#page=20) · [Lumenera 数据表复载](https://microscopeinternational.com/content/PDF/catalog/lumenera-infinity-2-1r-datasheet.pdf#page=2)

## 2026-11-30 · 从标靶台到全息近眼显示

三色标靶任务的 0.8625、0.96875、1.0875 μm 依次取自 Note 11 p.22 对 450、532、635 nm 的直接叙述。三幅图的剖线给出归一化强度，未给条纹可辨的数值阈值、逐色像面位置或全场条件。应用页按元件验证登记，并保留 NA 0.30 前置物镜和缩小倍率 6.4 的限制。[原件 pp.21–22](https://static-content.springer.com/esm/art%3A10.1038%2Fs41563-025-02121-0/MediaObjects/41563_2025_2121_MOESM1_ESM.pdf#page=21)

同一论文的台式近眼原型使用 450、520、638 nm 激光和二元 FLCoS。排版稿 p.6 给实拍对角视场 60°，补件 pp.23–24 说明在 20 ms 内显示 24 帧全彩 CGH。下表每格按 PSNR／SC 排列。三幅整图右下角印字已与原刊图像核对。PSNR 采用作者刻度，图内没有单位，Note 14 给出目标图与实拍图的比较，未给峰值范围、颜色汇总和具体 ROI。SC 为强度标准差除以均值。[正式 Fig. 5](https://www.nature.com/articles/s41563-025-02121-0/figures/5) · [补件 Note 14](https://static-content.springer.com/esm/art%3A10.1038%2Fs41563-025-02121-0/MediaObjects/41563_2025_2121_MOESM1_ESM.pdf#page=29)

| 全彩实拍场景 | 八帧，仅几何变换 | 八帧，像差校正后 | 二十四帧，像差校正后 |
| --- | --- | --- | --- |
| 虎 | 14／0.107 | 15.2／0.112 | 15.8／0.078 |
| 街车 | 14.2／0.134 | 15.2／0.135 | 15.8／0.08 |
| 水果 | 12.4／0.113 | 14.6／0.111 | 15.5／0.081 |

固定八帧时三幅图的 PSNR 均上升，而 SC 在前两幅略增。固定已校正的算法，从八帧增加到二十四帧时，三幅图的 SC 均下降。论文的“约 32%”是作者概括，逐幅记录使用原图印字。正式 Fig. 5 PNG 为 3810945 字节，SHA-256 为 `dc864817ee5745c6e272911cbba7cc056d4e74ff4bb4ebd8f6352bcc793b84ff`。[期刊原图](https://media.springernature.com/full/springer-static/image/art%3A10.1038%2Fs41563-025-02121-0/MediaObjects/41563_2025_2121_Fig5_HTML.png)

补件 Fig. S12a 标出 1、1.8、3.5、7、14、28 cycles/mm 六档条纹输入和两种重建实拍。Eq. S31 先对水平截线上的亮峰、暗谷分别平均，再以两者之差除以和求 Michelson 对比度。作者使用最大视场区域裁切，未给精确场角、每档输出对比度数表、统一的分辨阈值或角频率标定。应用表保留 Fig. S12b 曲线入口及上述频率，输出值留空。[原件 pp.29–30](https://static-content.springer.com/esm/art%3A10.1038%2Fs41563-025-02121-0/MediaObjects/41563_2025_2121_MOESM1_ESM.pdf#page=29)

## 2026-12-02 · 各色最佳面上的实物与理想模型

独立无头 Google Chrome 取得出版者 Fig. 3 原图，2166 × 2411 像素，943559 字节，SHA-256 为 `e36042705fdd793512771300abba661b2a2ed3c26d73b036cce99881ab85e066`。图 d 的三列印有实测 x 向半高全宽、Strehl 比和效率。Fig. 3b 是三色实测轴扫，c 与 d 分别在各色最佳焦面观察，a 是模拟。排版稿 p.4 逐点给出优化理想透镜的 FDTD 宽度。两组都对应同一设计，口径 1 cm，设计 NA 0.70，名义焦距约 5.1 mm。[正式 Fig. 3 原图](https://media.springernature.com/full/springer-static/image/art%3A10.1038%2Fs41563-025-02121-0/MediaObjects/41563_2025_2121_Fig3_HTML.png) · [主文](https://doi.org/10.1038/s41563-025-02121-0) · [补件 Note 12](https://static-content.springer.com/esm/art%3A10.1038%2Fs41563-025-02121-0/MediaObjects/41563_2025_2121_MOESM1_ESM.pdf#page=24)

| 波长（nm） | 实测 x 向 FWHM（μm） | 理想镜 FDTD（μm） | 本库计算的相对宽度差 | 作者 Strehl 比 | 实测聚焦效率 |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 450 | 0.4821 | 0.336 | +43.48% | 0.71 | 10.05% |
| 532 | 0.4732 | 0.4029 | +17.45% | 0.83 | 10.64% |
| 635 | 0.5565 | 0.469 | +18.66% | 0.75 | 9.51% |

相对宽度差用实测减模拟，再除以同色模拟宽度。蓝光的相对差最大，红光的绝对实测宽度最大。作者提及制作误差和入射照明不均。孤立残余色差对固定像面焦斑或 MTF 的贡献，仍需同面测量或独立的误差对照。红光偏离设计焦距的幅值 5.77 μm 来自轴扫正文，蓝、绿缺对应偏差，三色峰峰差继续留空。补件给出激光表征装置，实测功率的分母与积分边界仍待核。[主文 Fig. 3 与光学表征](https://www.nature.com/articles/s41563-025-02121-0) · [原始补件 Note 10](https://static-content.springer.com/esm/art%3A10.1038%2Fs41563-025-02121-0/MediaObjects/41563_2025_2121_MOESM1_ESM.pdf#page=20)

## 2026-12-13 · 第 4 组单色与混色成像

沿用户参考目录回查同一片 1 cm、设计 NA 0.70 的实物。排版稿 p.4 左栏末段讲标靶成像，p.5 Fig. 3e 图注明确第 4 组第 5、6 元，缩小 6.4 倍。作者在三色条件下合述可辨尺寸 2.74 μm。三条单色记录引用同一句话，不能当成三次独立求得的极限分辨率。补件 p.22 Note 11 第一段将这组实拍与第 6 组的更细标靶区分开来。[主文](https://www.nature.com/articles/s41563-025-02121-0) · [出版 Fig. 3e](https://media.springernature.com/full/springer-static/image/art%3A10.1038%2Fs41563-025-02121-0/MediaObjects/41563_2025_2121_Fig3_HTML.png) · [补件 p.22](https://static-content.springer.com/esm/art%3A10.1038%2Fs41563-025-02121-0/MediaObjects/41563_2025_2121_MOESM1_ESM.pdf#page=22)

| Fig. 3e 从左至右 | 照明波长 (nm) | 图文支持的结论 |
| --- | --- | --- |
| 1–3，蓝、绿、红 | 450、532、635，各自拍摄 | 三色均可辨 2.74 μm。标尺 10 μm。未指明换色时的焦面操作 |
| 4，品红 | 450 与 635 | 作者认为红蓝焦距差对这张图影响很小。没有给出残余焦移、通道位移或单独的线宽判读 |
| 5，合成白光 | 450、532、635 | 作者将轻微模糊归因于激光功率差和彗差。未独立量化残余色差的贡献。三条谱线无法验证连续可见光校正 |

**量纲核对**　[Edmund Optics 标靶频率表](https://www.edmundoptics.ca/f/1951-usaf-glass-slide-resolution-targets/12064)中，第 4 组第 5、6 元原靶频率分别为 25.39、28.50 lp/mm。按等宽亮暗条纹，缩小后单线宽为 1000/(2 × 频率 × 6.4) μm，依次约 3.08、2.74 μm。将正文 2.74 μm 对应到第 6 元是本库复核，靶具厂商与公差未知。第 6 组第 2–4 元依次为 71.8、80.6、90.5 lp/mm，线宽递减，补件图注的顺序问题依然保留。

**光路限制**　将作者在第 6 组给出的三色 Abbe 参考存为可画散点的独立数值。公式 λ/(2 NA) 取前置物镜的 NA 0.30。量纲为长度。接收超透镜的 NA 0.70、轴扫继像物镜的 NA 0.80 各有适用光路。Fig. 3e 和 Fig. S10b 缺定量场点、调焦记录、通道偏移及 MTF。补件 Fig. S12 属于全息显示系统，条纹对比度仍只引用曲线。[补件 p.21](https://static-content.springer.com/esm/art%3A10.1038%2Fs41563-025-02121-0/MediaObjects/41563_2025_2121_MOESM1_ESM.pdf#page=21) · [补件 p.29](https://static-content.springer.com/esm/art%3A10.1038%2Fs41563-025-02121-0/MediaObjects/41563_2025_2121_MOESM1_ESM.pdf#page=29)

本地排版稿与本页首段哈希一致。两处出版 CDN 的正式补件均与既有补件哈希相同。出版 Fig. 3 PNG 的 SHA-256 为 `e36042705fdd793512771300abba661b2a2ed3c26d73b036cce99881ab85e066`。本次主文网页请求未取得全文，2.74 μm 据本地排版稿正文，未从图像估读。
