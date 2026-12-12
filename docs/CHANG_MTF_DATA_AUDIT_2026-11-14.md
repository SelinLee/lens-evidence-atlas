# Chang 2024：400μm器件MTF公开性核查

核查日期2026-11-14；任务QUALITY-001d；分支`codex/chang-mtf-source-audit`；基线`1ca70a4`。本次按用户指定问题补已有研究，不新增文献编号或虚增器件数。入选理由：已有400μm、名义NA0.02、全可见光实制器件，SI明确有由实测PSF计算的MTF，直接对应当前研究问题。未用引用量或期刊影响因子筛选。

结论：在下列实际检查的公开入口中，只核到作者MTF曲线，未找到弧矢/切向数值表、原始二维PSF及足够的采样与处理元数据。主文明确要求向通讯作者合理请求数据。此结论是有范围的检索结果，不是全网不存在数据的证明；未联系作者。作者数表、原始PSF、自行重算MTF在数据库中均为`null`，未数字化曲线。

## 方法、器件与图表

| 核验项 | 原始位置与结果 |
| --- | --- |
| 主文与器件归属 | [正式主文](https://www.nature.com/articles/s41467-024-53701-8)，DOI 10.1038/s41467-024-53701-8；PDF p.5制备与聚焦表征、pp.5–7成像段、Fig.3D、SI Fig.S6图注明确是400μm/名义NA0.02器件；设计焦面12.5mm。沿用`study_id=chang2024`、`specimen_id=d400`。 |
| 实际测量波长 | SI Fig.S6 p.17七面板：400、450、500、550、600、650、700nm。作者声明连续400–700nm工作，与七个实际采样波长分别保留。 |
| 数据性质 | SI Note S5 p.6：相机捕获二维PSF，作二维Fourier transform后取模；属于**作者由实测计算**，不记为本库复算。 |
| 方向 | Fig.S6：蓝线MTF-Tangential，橙线MTF-Sagittal，黑线MTF-Ideal；未报告方向与相机x/y的对应关系。 |
| 横轴 | Spatial Frequency (cycles/mm)，标注0、50、100；不读取曲线上单点、不估计MTF50或截止频率。S5讨论57lp/mm条纹靶，不当成精确数值MTF测点。 |
| 纵轴、归一化 | MTF (a.u.)，显示0–1。公开方法未给零频归一化公式，不能仅凭曲线从1开始就补写算法。 |
| 场点与评价面 | 聚焦表征所得PSF；未报告场角/像高、方向坐标定义及每波长采用峰值焦面还是共同固定焦面的明确规则。不能当作全场MTF，也不能自行指定0°。 |
| 继像与采样 | 主文PDF p.8 Methods：10×/NA0.25物镜、200mm管镜、GigE单色CCD、沿轴扫描。相机具体型号、像元间距、有效放大率/物方μm每像素、轴向步长缺失；10×名义值不足以建立PSF数值频率轴。 |
| 处理条件 | 缺PSF数组、裁剪区域、暗场/背景处理、窗函数、补零、Fourier归一化、S/T截线与焦面选择规则；SI S4关于效率扣遮光背景的文字不能自动套给S5 MTF。 |

已视觉核SI p.17 Fig.S6和主文p.8；审稿PDF pp.20–21（内页17–18）也已视觉核。正式SI S5称600nm红通道，审稿回应正文称650nm，随后引用拟增补SI文字又写600nm；保留这个措辞差异，不据此改动七个面板的独立波长。RGB相机通道是宽谱响应，不能当成三个已标定单色MTF采样点。

## 数据入口与检索范围

均于2026-11-14核查；网页与公开API使用本机独立无头Google Chrome，不使用已有标签页或登录资料。Google搜索遇检查页后停止，改用搜索工具发现原始入口，再用无头Chrome核页面；未处理验证码。

| 入口 / 查询 | 实际结果及边界 |
| --- | --- |
| 正式主文Methods / [Data availability](https://www.nature.com/articles/s41467-024-53701-8#data-availability) / Supplementary information | 数据向通讯作者合理请求；附件目录只有MOESM1补充PDF及MOESM2审稿PDF，无Source Data链接、独立数据DOI或代码入口。 |
| [41467_2024_53701_MOESM1_ESM.pdf](https://static-content.springer.com/esm/art%3A10.1038%2Fs41467-024-53701-8/MediaObjects/41467_2024_53701_MOESM1_ESM.pdf) | 24页，S5 p.6和Fig.S6 p.17只有方法/曲线；未找到MTF数表、原始PSF文件或仓库链接。与用户本地SI SHA256相同，PDF无嵌入附件。主文Fig.3D排版PSF图不能当原始相机数组。 |
| [41467_2024_53701_MOESM2_ESM.pdf](https://static-content.springer.com/esm/art%3A10.1038%2Fs41467-024-53701-8/MediaObjects/41467_2024_53701_MOESM2_ESM.pdf) | 读Reviewer #1问题4–5及作者对应回应、搜索data/MTF/PSF/仓库入口；内容为讨论、排版图像与曲线，未提供数表/原始PSF。PDF无嵌入附件。 |
| 作者实验室[NanoLight Publications](https://nanolight.psu.edu/publications/) | 该论文条目只列Link（正式DOI）和SOM（同一MOESM1），未列作者数据仓库。未将同团队其它研究仓库冒充该文数据。 |
| [DataCite关联DOI查询](https://api.datacite.org/dois?query=relatedIdentifiers.relatedIdentifier%3A%2210.1038%2Fs41467-024-53701-8%22&page%5Bsize%5D=25)及[论文后缀查询](https://api.datacite.org/dois?query=%22s41467-024-53701-8%22&page%5Bsize%5D=25) | 两次均HTTP200、total=0；只能排除被这些查询命中的记录，不能覆盖没有关联DOI的所有数据。 |
| [Zenodo DOI后缀查询](https://zenodo.org/api/records?q=%22s41467-024-53701-8%22&size=10) | HTTP200、hits.total=0。 |
| GitHub公开仓库搜索 | 查询`"dispersion-matched"`及`"Achromatic metalenses for full visible spectrum"`，HTTP200、total_count=0、incomplete_results=false。只查仓库元数据，没有冒称已搜索全部代码或私有仓库。 |
| Figshare API | `POST /v2/articles/search`，search_for=`s41467-024-53701-8`，HTTP403，记为未能核查，不记为无结果。 |
| 搜索引擎定向查找 | DOI/精确题名 + data/github/zenodo；DOI限定figshare.com、zenodo.org、github.com、scholarsphere.psu.edu、data.psu.edu；作者Shengyuan Chang/Xingjie Ni + metalens/data。未找到可归属本论文的数值数据入口；同名复旦化学研究者排除。 |

Europe PMC DOI索引确认同一研究为PMC11544246，只用于核对版本入口，未以索引字段代替原文数据。未从审稿人估读值或其它研究制造MTF数表。

## 2026-11-20 补查 Penn State 专利申请公开件

专利申请公开件 US20250224542A1 的发明人包括 Xingjie Ni、Lidan Zhang 和 Shengyuan Chang。公开文本的多层补偿器件部分描述 400 μm 口径、名义 NA 0.02、六级 SiN 底层及 400–700 nm 七谱点。独立无头 Google Chrome 取得 70 页 PDF，5906213 字节，SHA-256 为 `fe179b208c940362d1fa1e50c4fe7bfaf713faaf82f998885f341cbc6c483b6b`，PDF 附件清单为 0。[专利公开文本](https://patents.google.com/patent/US20250224542A1/en) · [公开 PDF](https://patentimages.storage.googleapis.com/95/26/c3/5ac3ebf5a04dc7/US20250224542A1.pdf)

视觉核对 PDF pp.47–51 的 Figs. 46–50 以及论文 Fig. 3D–G 和 SI Fig. S6。Fig. 46 的波长、图版布局、设计焦面标注和两组比例尺对应论文 Fig. 3D。图版为压缩排版的轴向及横向强度图，缺相机原始像素、背景、裁剪和物方像素标定。Figs. 47–49 分别为焦距、FWHM 与 Strehl 曲线，Fig. 50 是靶图和全彩图。文本搜索了 sagittal、tangential、spatial frequency 及 MTF，结合图表目录和上述图页，未定位 Fig. S6 的数值表或可复算的 PSF 文件。美国公开件 PDF p.66 段落 [0182] 报告 12.35 mm，Fig. 46 的设计参考线与正式论文标示 12.5 mm。该差异留作版本核查，数据库中的论文数据沿用正式原文。[专利 Fig. 46](https://patentimages.storage.googleapis.com/95/26/c3/5ac3ebf5a04dc7/US20250224542A1.pdf#page=47) · [论文 Fig. 3](https://www.nature.com/articles/s41467-024-53701-8.pdf#page=6) · [正式 SI Fig. S6](https://pmc-oa-opendata.s3.amazonaws.com/PMC11544246.1/41467_2024_53701_MOESM1_ESM.pdf#page=17)

同族 PCT 公开件 WO2023235186A2 的 107 页 PDF 共 6255536 字节，SHA-256 为 `0711d3131c362581f7e3ce0724096a1aa0f5c9770414a6a9ab7242c6afa17573`，0 个嵌入附件。PDF pp.98–102 是对应 Figs. 46–50。检查图版、目录及正文中 MTF 与 sagittal 的检索结果，未见追加数表或相机原始文件。其文字同样报告 12.35 mm。[PCT 公开文本](https://patents.google.com/patent/WO2023235186A2/en) · [PCT 图页](https://patentimages.storage.googleapis.com/e9/d9/ed/8ca01f71c296e2/WO2023235186A2.pdf#page=98)

## 仍需的原始材料与复算边界

最小补证包：七波长的S/T频率–MTF表，或对应原始二维PSF；各文件的器件、波长、偏振、场点、方向、评价焦面；物方像素尺度及轴向采样；背景/裁剪/窗函数/补零/归一化与截线程序。若将来取得PSF并复算，另立`derived_from_measurement`测量记录，注明本库计算、输入文件与校验值，不覆盖作者曲线数据。

12.5mm→12500μm保持既有转换；MTF无量纲，空间频率cycles/mm。没有依据将MTF换算CPD、cycles/pixel或推算精确截止频率；没有把聚焦近似消色差推成全场无横向色差。数据新增两份同研究材料引用，论文/器件/记录数不变。

原始文件不上传公开仓库。重新下载SI SHA256=`ffd9cd70b5cce3039855dd285bcc51036ff133273a593c5de54bf3cefec328c0`；审稿PDF SHA256=`3e0e223c5ce5fb30ea765e507fc836ab4fd2019130b90830e1c5284ed1aeb12d`。

## 接续：Lin 2025两器件焦距缺口

QUALITY-001e已接着核查[Lin正式主文](https://www.nature.com/articles/s41377-024-01731-8)及本地SI DOCX。入选理由为用户指定目录中的既有研究缺口、NA0.9/0.7实制器件及650/700nm可见光测量，不以新增同文谱点虚增研究。

主文Fig.2b–e是数值模拟，Fig.2e焦距曲线不能转录为实测；NA0.9实际PSF在Fig.3b/c，NA0.7在SI Fig.S5a/b。未核到逐波长实测焦距、参考波长/焦面明确的焦移数表，不能由白色焦面线估读或由几何反推后冒充实测。主文p.9 Data availability称额外数据可向通讯作者请求；正式页面只列MOESM1 DOCX，无Source Data。已将两个配置、10条既有谱点的焦距证据边界及缺失条件补入`chromatic`，保留原有FWHM和效率数值，实测焦距仍空缺。主文/SI共用原文献编号；本批没有新增数值测量。

下一篇沿Chang原作参考文献20接Chen 2019（10.1038/s41467-019-08305-y）：可见光、偏振不敏感实测研究，当前文献域未收录；先查其Source Data与逐波长焦距/PSF/效率，避免重复Chen 2018。未用综述参数替代原作。

## 校验与发布

结构校验、145项测试、构建通过；当前无新增数值点，既有10研究/27配置/82行、可见光7研究/29行不变。[PR #82](https://github.com/SelinLee/lens-evidence-atlas/pull/82)头`001f1d70b45c94771591e079025ed747f0682561`，PR CI43585071600成功；合并`472cb0aebfe4ea4cc862bccd969e367d780fc883`，主线CI43585115931和[Pages43585116051](https://github.com/SelinLee/lens-evidence-atlas/actions/runs/43585116051)成功。公开12个构建文件与本地逐字节一致，devices-data.js SHA256=`1d3f04b27a2c1d27e83b2162d18ee12aeb6fd82a9d17a4cf78e353b4fc084598`。

线上独立无头Google Chrome复验：Chang散点横轴400μm/纵轴12500μm及双轴投影读数，四份同文材料共用一个编号，MTF单元格到原始材料再返回原单元格，分享重载，可见光前后10篇/82行→7篇/29行，Lin可见光四谱点及CSV保留模拟/实测说明。1440/1024/768/390/375/320六视口无页面错误或页面横向溢出；桌面散点和320宽表格截图已查看，表格内部滚动保留。原始主文/SI/审稿/作者条目链接均与实际读到的来源一致，未将链接可点击等同数据公开。

仅关闭QUALITY-001d的有范围公开性核查；原始数据缺口保留。QUALITY-001e的本批证据边界已发布，逐波长焦距补证仍开放。持续目标保持active。接续Chen2019主文/SI已合法取得并提取文本，尚未录入数值；分别SHA256=`536b806b00025967b76630b79f6f16f2be4432fb899fdc6508edb18cc6ad44ea`与`24f5ac948f366fbab5d140532bc12436df0166377887f06d8a62950d936b3d54`。

## 2026-12-01 白光标靶分色与公开原始数据复查

同一枚 400 μm、名义 NA 0.02 透镜有三种实验条件。主文 Fig. 3D–G 与补件 Fig. S6 对应单色焦场表征。Fig. 4A–D 对应准直白光照明的 USAF 1951 标靶。Fig. 4E、G、I 则是从全高清 LCD 经 15 倍缩小投到物面的三幅图案的实拍结果，F、H、J 为参考图。后三组六幅图共用一个图案中继配置。作者指出选镜针孔限制了场边光线。论文末段提出显微及多光谱成像用途。[主文 pp.5–8](https://pmc-oa-opendata.s3.amazonaws.com/PMC11544246.1/PMC11544246.1.pdf#page=5)

标靶光路以 0.5 mm 针孔选择镜片，配 30 mm 消色差双胶合管镜组成 2f–2f 中继。作者指出白光整幅图最细可辨组元是 G5E6，对应物方 57 lp/mm、线宽 8.77 μm。量纲复核为 1000/(2 × 8.77) ≈ 57.0 lp/mm。S9 说明三色来自同一次彩色 CCD 采集，S12a–c 分别平均九条相邻截线，横轴为像素，纵轴为任意单位的强度。G5E6 在蓝通道可辨、绿通道可辨但对比较低、红通道不可辨。S12d 使用 MATLAB rgb2gray，作者称剖面接近绿通道。各通道的独立极限、对应的中心波长及定量对比阈值待核。[白光整图及分色图](https://pmc-oa-opendata.s3.amazonaws.com/PMC11544246.1/PMC11544246.1.pdf#page=7) · [补件 S9](https://pmc-oa-opendata.s3.amazonaws.com/PMC11544246.1/41467_2024_53701_MOESM1_ESM.pdf#page=9) · [Fig. S12](https://pmc-oa-opendata.s3.amazonaws.com/PMC11544246.1/41467_2024_53701_MOESM1_ESM.pdf#page=23)

单色记录分别定位至 S6 的 400、450、500、550、600、650、700 nm 七面板。按作者的实测 PSF 作二维傅里叶变换并取模，标记为作者由实测计算。S5 以 450、550、600 nm 定性讨论 57 lp/mm 的传递，分别指出对比清楚、接近截止、超出截止。公开审稿 PDF p.20 的回复正文提到 650 nm；p.21 引用拟增补的文字时又使用 600 nm。数据库保留各自原述。MTF 数值、截止频率及每个谱点的实测焦距留空。主文给 12.5 mm 设计焦面并概述带内焦点稳定；篇级最佳焦距偏差 1.61% 的器件归属与详细统计口径仍待核。[补件 S5](https://pmc-oa-opendata.s3.amazonaws.com/PMC11544246.1/41467_2024_53701_MOESM1_ESM.pdf#page=6) · [Fig. S6](https://pmc-oa-opendata.s3.amazonaws.com/PMC11544246.1/41467_2024_53701_MOESM1_ESM.pdf#page=17) · [审稿回复](https://pmc-oa-opendata.s3.amazonaws.com/PMC11544246.1/41467_2024_53701_MOESM2_ESM.pdf#page=20)

| 当日复查入口 | 结果 |
| --- | --- |
| [期刊页](https://www.nature.com/articles/s41467-024-53701-8#data-availability)及[实验室条目](https://nanolight.psu.edu/publications/) | 期刊给出补件和审稿回应两份 PDF，数据声明为向通讯作者合理请求。实验室在该论文条目下仅列出版链接与 SOM。 |
| [PMC 完整对象清单](https://pmc-oa-opendata.s3.amazonaws.com/?list-type=2&prefix=PMC11544246.1%2F) | 返回 10 项，未截断。包含四张排版图、两份附件，以及四种主文格式。三份 PDF 均无嵌入附件。 |
| [DataCite 关联 DOI](https://api.datacite.org/dois?query=relatedIdentifiers.relatedIdentifier%3A%2210.1038%2Fs41467-024-53701-8%22)、[Zenodo DOI 后缀](https://zenodo.org/api/records?q=%22s41467-024-53701-8%22)、[GitHub 题名片段](https://api.github.com/search/repositories?q=%22Achromatic%20metalenses%20for%20full%20visible%20spectrum%22) | 查询均返回 0。GitHub 检索限公开仓库元数据。Figshare API 按资源 DOI 的请求返回 HTTP 403，该入口此次未能核实。 |
| [主文 PDF](https://pmc-oa-opendata.s3.amazonaws.com/PMC11544246.1/PMC11544246.1.pdf)、[补件 PDF](https://pmc-oa-opendata.s3.amazonaws.com/PMC11544246.1/41467_2024_53701_MOESM1_ESM.pdf)、[审稿 PDF](https://pmc-oa-opendata.s3.amazonaws.com/PMC11544246.1/41467_2024_53701_MOESM2_ESM.pdf) | 当日重取的 SHA-256 依次为 `d0e68a3ab84bb6c78cf843981f2980b0be952916c16478e845d71a8e0de238b1`、`ffd9cd70b5cce3039855dd285bcc51036ff133273a593c5de54bf3cefec328c0`、`3e0e223c5ce5fb30ea765e507fc836ab4fd2019130b90830e1c5284ed1aeb12d`。前两份与用户指定目录中的 PDF 字节一致。 |

此次核查仍缺作者的 S/T 数表或原始二维 PSF、物方像素尺度、场点与焦面选择、校正和归一化条件。本库复算栏为空。

## 2026-12-13 四个口径的实测焦区与效率分组

复核指定参考目录的 Chang 2024 主文、补件与期刊公开回复。原作于 [2024-11-07 正式上线](https://api.crossref.org/works/10.1038/s41467-024-53701-8)，在滚动三年内。[2025 年中科院升级版](https://cce.ncepu.edu.cn/docs/2026-09/0e77800bf2744596a26e43c83acceed0.xlsx)「大类分区」B1357:E1357 为 Nature Communications、2041-1723、综合性期刊、1。继续使用同一编号 `chang2024`。

### 逐项核对

[制样与聚焦表征，主文 p.5](https://pmc-oa-opendata.s3.amazonaws.com/PMC11544246.1/PMC11544246.1.pdf#page=5) 给出口径和 NA 的配对。四只镜均按 400、450、500、550、600、650、700 nm 采集。前三组从上到下读图内波长标签，第四组从左到右。补件 p.8 Note S7 和 [审稿答复 PDF p.11](https://pmc-oa-opendata.s3.amazonaws.com/PMC11544246.1/41467_2024_53701_MOESM2_ESM.pdf#page=11) 说明追加了前三只镜的 xOz 纵向强度图和对应焦斑。

| 被测口径 | 标称 NA | 采集物镜 | 横截面图示宽度 | 纵向图端点 | 原件 |
| --- | --- | --- | --- | --- | --- |
| 16 μm | 0.27 | 50×，NA 0.60 | 20 μm | 15–55 μm | [补件 p.19 S8](https://pmc-oa-opendata.s3.amazonaws.com/PMC11544246.1/41467_2024_53701_MOESM1_ESM.pdf#page=19) |
| 66 μm | 0.11 | 10×，NA 0.25 | 33 μm | 210–480 μm | [补件 p.20 S9](https://pmc-oa-opendata.s3.amazonaws.com/PMC11544246.1/41467_2024_53701_MOESM1_ESM.pdf#page=20) |
| 200 μm | 0.04 | 10×，NA 0.25 | 100 μm | 1.6–3.4 mm | [补件 p.21 S10](https://pmc-oa-opendata.s3.amazonaws.com/PMC11544246.1/41467_2024_53701_MOESM1_ESM.pdf#page=21) |
| 400 μm | 0.02 | 10×，NA 0.25 | 100 μm | 8–17 mm | [主文 p.6 Fig. 3D](https://pmc-oa-opendata.s3.amazonaws.com/PMC11544246.1/PMC11544246.1.pdf#page=6) |

[主文 p.8 Methods](https://pmc-oa-opendata.s3.amazonaws.com/PMC11544246.1/PMC11544246.1.pdf#page=8) 首段明确写出 16 μm 镜更换采集物镜。单模光纤输出激光经准直后从背面照明，电动台移动物镜，以 200 mm 管镜与单色 GigE CCD 接收。纵向坐标表示展示窗口，横截面图宽不能替代光斑半高全宽。图内只在 400 μm 镜标了 12.5 mm 设计面，未确认各波长横截面的选面规则。

Fig. 3E、F、G 横轴均为波长 (nm)，纵轴依次为相对焦距变化 Δf/f (%)、实测与理想焦宽之比 (%) 和 Strehl Ratio。作者指出各测点 Strehl 均大于 0.8。主文 p.2 的 1.61% 为篇级最佳焦距偏差，分母为设计焦距，缺具体器件与统计口径。未从曲线反算焦距、轴向残差、绝对 FWHM 或逐点 Strehl。

### 效率与错位

1. [作者回复 PDF p.30 第 3 问](https://pmc-oa-opendata.s3.amazonaws.com/PMC11544246.1/41467_2024_53701_MOESM2_ESM.pdf#page=30) 按 NA 明确了分组。0.27 与 0.04 组平均 15–20%，0.11 与 0.02 组约 50%。同一级数内还区分大小口径，因此用 NA 配对。每只镜的独立带均值仍空。回复解释了测量精度，正式采用 88%。此点归于 66 μm、NA 0.11、550 nm，从汇总移到该测点，只保留一次。
2. [补件 pp.5–6 Note S4](https://pmc-oa-opendata.s3.amazonaws.com/PMC11544246.1/41467_2024_53701_MOESM1_ESM.pdf#page=5) 给出 CCD 积分和遮光背景扣除。分子取焦点周围 3 FWHM 内功率，半径或直径不详。分母为进入透镜口径的功率。文字指向 S4，实际谱图为 [p.16 S5](https://pmc-oa-opendata.s3.amazonaws.com/PMC11544246.1/41467_2024_53701_MOESM1_ESM.pdf#page=16)，横轴 400–700 nm，纵轴 Focusing Efficiency 0–1。
3. [Note S8 与 Fig. S11](https://pmc-oa-opendata.s3.amazonaws.com/PMC11544246.1/41467_2024_53701_MOESM1_ESM.pdf#page=22) 用半径 12.18 μm、NA 0.27 的模型改变两层的横向对准。直径由本库按 2R 得 24.36 μm。a、b、c 为 0、500、1000 nm 错位，d 是效率谱。作者报告 500 nm 错位时已出现次焦点，增大错位使聚焦变差。没有证据可将这三种模拟直接配给实制样品，或将效率差唯一归因于残余色差。

### 原始数据复查

主文与补件的本地副本和 PMC 文件 SHA-256 完全一致，分别为 `d0e68a3ab84bb6c78cf843981f2980b0be952916c16478e845d71a8e0de238b1`、`ffd9cd70b5cce3039855dd285bcc51036ff133273a593c5de54bf3cefec328c0`。公开审稿回复为 `3e0e223c5ce5fb30ea765e507fc836ab4fd2019130b90830e1c5284ed1aeb12d`。三个 PDF 的内嵌文件数均为 0。

- 复核 [PMC 清单](https://pmc-oa-opendata.s3.amazonaws.com/?list-type=2&prefix=PMC11544246.1%2F) 的 10 个对象、[作者组论文页](https://nanolight.psu.edu/publications/)和主文 p.8 数据声明，未找到补件及审稿回复之外的独立 Source Data。S6 仍只有 400 μm 镜的切向与弧矢曲线。数据可向通讯作者合理请求。
- [DataCite 关联 DOI](https://api.datacite.org/dois?query=relatedIdentifiers.relatedIdentifier%3A%2210.1038%2Fs41467-024-53701-8%22) 和 [OSTI 按 DOI](https://www.osti.gov/api/v1/records?doi=10.1038/s41467-024-53701-8) 均未命中。DataCite 作者名查询仅返回三篇其他预印本。[课题组公告](https://nanolight.psu.edu/senior-group-members-of-nanolight-awarded-with-recognition-of-outstanding-doctoral-research-and-dissertation-excellence/) 给出 Chang 博士论文题名。Penn State 学位库首页可访问，作者与题名查询、Zenodo 请求本次均为 403，不能据此排除尚未核到的数据。期刊主页原生请求未成功，原件核读使用 PMC 正式版。
- 保留原缺口。未取得 S/T 数值表或含采样、选面与处理条件的二维 PSF，没有独立复算 MTF。
