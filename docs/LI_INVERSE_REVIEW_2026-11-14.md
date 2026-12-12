# Li 2022：大口径离散多色器件的实测证据

核验日期2026-11-14；QUALITY-001h；分支`codex/li-2022-polychromatic-evidence`，基线`d02881b`。上一目标轮仅确认命令与状态，没有新增研究交付；本轮重查工作区和远程后接续未提交的证据，开放PR仅#69，不混入其XR草稿。持续目标保持active，具体论文只在本记录和待办安排。

## 宏观定位与材料边界

[Li, Pestourie et al., Nature Communications 13, 2409 (2022)](https://www.nature.com/articles/s41467-022-29973-3)，DOI **10.1038/s41467-022-29973-3**，题名 *Inverse design enables large-scale high-performance meta-optics reshaping virtual reality*。原作参考文献21列出已入库Li2021；本篇作为其后续原始研究扩展，选择理由是实制毫米/厘米口径、高NA、离散六色和不同照明下的实测PSF，以及可直接逐列核对的效率表。不以未查询的引用量、未核年份的期刊影响因子或作者“最优”措辞选文。

取得正式**11页主文、18页SI**，下载后用PDF页数重新核验。主文读摘要、Large-scale inverse-designed polychromatic metalenses、结构/制造、Data/Code availability；视觉核pp.5–7 Fig.3–5及相关文字。SI读测量装置、Fig.S5–S17相关文字/图注及Tables S1–S3，视觉核pp.7–10、12–16；没有冒称完整重现优化、全场成像或VR系统性能。正式页面2023-09-15说明只修正参考文献69的链接，不能据此称实验数据被更正。

作者以局部周期近似与代理模型加速逆向设计，制造TiO2纳米鳍/熔融石英器件。主文p.4和Methods给结构高度600nm、方格周期400nm；制造中的约210nm ALD沉积描述不是鳍高。本批只纳入四个实制透镜配置；VR系统演示和模拟设计没有合并为裸镜测量。

## 器件、波长与剩余焦差

所有焦差均来自作者对实测轴向聚焦的文字报告，标记`derived_from_measurement`、`calculation_origin: authors`、`maximum_pairwise_difference`。它们是跨谱点最大互差，未指定单参考波长；不是本库计算，不是单点有符号Δf。设计焦距、逐波长绝对焦距、轴向步长/拟合与误差均未取得，不从相对Z坐标、百分数或D/NA反填。

| specimen_id | 口径 / NA | 离散实际测点（nm） | 可录焦差与位置 |
| --- | --- | --- | --- |
| `rgb2_na07` | 2mm / 0.7 | 488 / 532 / 658 | **约1.5μm**；主文p.4及Fig.3c p.5，作者称约0.15%焦距。 |
| `six2_na03` | 2mm / 0.3 | 490 / 520 / 540 / 570 / 610 / 650 | **500nm=0.5μm**；主文p.5末段及Fig.4c p.6，作者称<0.02%焦距。 |
| `six2_na07` | 2mm / 0.7 | 与上项相同六色 | SI S14/S15 pp.13–14及主文Fig.4d有实测曲线；未取得可独立归属本镜的焦差数值，留空。 |
| `rgb10_na03` | 1cm / 0.3 | 488 / 532 / 658 | **约4.5μm**；主文p.7及Fig.5c，作者称约0.03%设计焦距。 |

四配置在同一`study_id: li2022`下共19行：7/7/1/4行。2mm RGB的两种照明共用同一实物标识，汇总与谱点不增加器件数。SI按`publication_source`归入主文编号。未设置连续工作波段；SI p.10 Fig.S10明确532nm附近非设计波长有色散焦移，20nm范围“可聚焦”不等同连续消色差，也未估读其ΔZ曲线。

## PSF、光源与效率的逐项绑定

主文Fig.3b/4b/5b是模拟，c为实测轴向强度；横向图/截线分别以X/Y或x（μm）为坐标，强度归一化。主文Fig.4e–j在**共同焦面**测六色，参考波长未说明。其标量FWHM标签直接录入未分方向字段，不捏造x/y平均。NA0.7六色的宽度只有曲线，不用NA0.3标签替代。

| 配置及条件 | 逐波长数值（顺序同上表） | 具体位置 / 性质 |
| --- | --- | --- |
| 2mm RGB，激光二极管 | Strehl **0.97 / 0.96 / 0.94** | SI p.8 Fig.S6后正文；主文p.5 Fig.3d标签。作者由实测PSF/Airy参考计算，不当纯粹直接测量。 |
| 同镜，超连续谱光源 | FWHM **450 / 468 / 520nm** | SI p.9 Fig.S8后正文，直接印字；理想358/391/483nm不录实测。 |
| 2mm六色，NA0.3，超连续谱 | FWHM **873 / 914 / 936 / 988 / 1049 / 1074nm** | 主文p.6 Fig.4e/f/g/h/i/j直接标签，非曲线估读。 |
| 同镜 | 效率 **8.7 / 7.8 / 8.3 / 8.2 / 8.1 / 7.2%** | SI p.14 **Table S1**，Focusing efficiency行，第1–6个数据列，波长对应表头。 |
| 1cm RGB，NA0.3 | Strehl **0.90 / 0.92 / 0.84** | SI p.15 Fig.S17后正文及主文p.7 Fig.5d/e/f印字；作者由实测计算。 |
| 同镜 | 效率 **16.1 / 13.6 / 15.8%** | SI p.15 **Table S2**，Focusing efficiency行，第1–3个数据列，波长对应表头。 |

新增照明/光谱线宽文字字段，区分器件波段和光源带宽：SI pp.9–10 S9给二极管线宽范围0.5–1nm、超连续谱最低线宽范围4–7nm，不能将范围端点分派给每个颜色。作者将宽光源下PSF展宽及尾部归于光谱线宽；本库保留这一解释，不用两个光源的不同指标拼成一组测量。六色S13 p.12给光谱FWHM范围4.5–7nm。厘米镜没有单独逐色线宽，不能自动复制2mm光源参数；SI S17指出口径照明不均匀造成轻微不对称。

Strehl比较实测与理想Airy，主文图注明确峰值按Airy参考归一化；完整总功率匹配/背景扣除步骤仍未取得，不套其他研究的第二瓣规则。聚焦效率采用主文p.4的焦斑功率/入射功率定义，但S1/S2没有重述积分半径/直径、焦面选择、功率采样面积、偏振检出和非均匀照明标定。协议与缺口随每条效率保存，不称已同条件可比。S3 p.16三个**23.8%是模拟**，排除于本批实测效率；主文RGB约15%曲线概述也没有拆成精确单色值。

2mm×1000=2000μm、1cm×10000=10000μm，宽度nm÷1000→μm；0.450/0.520μm等保留三位小数展示，Strehl无量纲。对比SI明示Airy理想宽度，超连续谱实测均较大，与作者解释量级一致；未用衍射公式取代测量或计算MTF。最大焦差不能推出指定参考面的每色失焦，效率损失不能仅归因残余色差。

## 原始数据公开性核查

2026-11-14，本机独立无头Google Chrome读取正式页面与Data/Code availability（HTTP200），附件目录仅列SI和影片，未列Source Data。**Harvard内部受限非商业数据库存的是设计元胞库**，可向通讯作者合理请求；代码同样合理请求。这不是已公开实测PSF，也不能从该声明推断原始相机数据可直接下载。SI是表格/曲线和处理后图像，不是可复算MTF的原始PSF数组。

定向检索`"10.1038/s41467-022-29973-3" github data`及`"Inverse design enables large-scale high-performance meta-optics" repository data`，结果定位正式论文、PMC/arXiv和作者课题组等页面，未找到可确认属于本研究的实测PSF/MTF仓库。作者课题组[关联条目](https://capasso.seas.harvard.edu/publications/inverse-design-enables-large-scale-high-performance-meta-optics-reshaping)实际返回403，记为未能核查，不声称该入口没有数据；未联系作者，未据有范围检索断言全网不存在。

缺原始2D PSF、物方像素采样尺度与ROI/裁剪、暗场/背景、焦面选择和归一化等处理协议，未进行MTF复算；没有录任何定量MTF、离轴横向色差或全场MTF值。若后续取得材料，应新建并标记本库复算，保留输入文件和处理条件，不能覆盖作者数据。

原始全文/图像仅保留本机，不提交公开仓库。文件定位与SHA256：

| 正式文件 | SHA256 |
| --- | --- |
| `s41467-022-29973-3.pdf`，主文11页 | `2b334f70e30940e7e2ea5c795a6140846dd98aac48d8279cf9fbb3c4c3ba4f7a` |
| [`41467_2022_29973_MOESM1_ESM.pdf`](https://static-content.springer.com/esm/art%3A10.1038%2Fs41467-022-29973-3/MediaObjects/41467_2022_29973_MOESM1_ESM.pdf)，SI18页 | `4c8ccd55b05515fff4a32458a7120195ba4d7566e3072d307e4690b128ddab96` |

## 验证、交付与接续

已发布v0.3.5：13研究/36配置/109行，27个文献字段；可见光10研究/56行。新增一研究、四配置、19行，含3跨谱点焦差、9实测FWHM、6作者由实测计算Strehl和9逐波长效率，未增加虚构的逐点焦距。原15逐波长实测焦距保留；效率谱点共60。153项测试、数据校验和构建通过。本机独立无头Chrome通过三焦差散点/双轴投影读数、九FWHM/六Strehl/九效率有效点、光源分条件单元格、同文两材料引用往返、未知焦距空态、分享重载/CSV、完整/可见光计数及1440/1024/768/390/375/320六视口。主文实际打开新页标题匹配，SI返回HTTP200且PDF签名有效；无页面错误/页面横向溢出，已查看桌面与320宽截图。

下一篇查 *Hybrid achromatic microlenses with high numerical apertures and focusing efficiencies across the visible* 的原作与作者数据，优先核混合配置、逐波长焦距/PSF、效率分母及是否公开可复算原始数据。此处只是线索，不预填未读结果。QUALITY-001h仅在本批实际交付后关闭；本篇原始PSF、MTF和逐点绝对焦距缺口仍保留，长期目标不关闭。

实际交付：[PR #87](https://github.com/SelinLee/lens-evidence-atlas/pull/87)头`abc1b2e47b69dd04b5f9a66f187d526c673c7875`，PR CI43589250176成功；合并`64b7547f2979ba13640be98664e801fc3e68c609`，主线CI43589333431及[Pages43589333379](https://github.com/SelinLee/lens-evidence-atlas/actions/runs/43589333379)成功。公开12文件与本地逐字节一致，devices-data.js SHA256=`1e711e7066695feb772594856eaa4bf88ae736c1690fea34663d052cdf9cc5cb`。线上独立无头Chrome重复本地上述全部检查，三焦差/九宽度/六Strehl/九效率有效点、投影读数、出处往返及实际原始链接、光源分条件、空态、分享/CSV、完整/可见光计数和六视口均通过；已查看线上桌面与320宽截图，无页面错误/页面横向溢出。只关闭001h本批纳入，原始证据缺口保留。

接续已核去重：下一篇Richards2023不是全新论文，旧`app_14`已有`richards_main`/`richards_high`，待补SI与逐谱点；本轮取得正式11页主文和15页SI、视觉核SI p.9 Table S1，确认八配置/四波长表格和均值/单样品区别，尚未录入新数值。接续检查点见[RICHARDS_NEXT_CHECKPOINT_2026-11-14.md](RICHARDS_NEXT_CHECKPOINT_2026-11-14.md)。

## 2026-11-30 · 标靶台、微显示面板与近眼动态实拍

作为 Li 2021 的后续工作，本篇实制了厘米级消色差目镜，并将其与激光背照微型液晶面板组成近眼显示台。2026-11-30 按原作 DOI 核得 Crossref 270 次、OpenAlex 354 次，满足经典论文的引用门槛。沿用同一文献编号。[Crossref](https://api.crossref.org/works/10.1038/s41467-022-29973-3) · [OpenAlex](https://api.openalex.org/works/https://doi.org/10.1038/s41467-022-29973-3)

| 配置 | 原文支持的结果及适用条件 |
| --- | --- |
| 2 mm、NA 0.7，USAF 标靶 | 第 7 组第 5、6 元素，最细单线 2.2 μm，在 488、532、658 nm 下均清晰可辨。p.5 Fig. 3g–i 分别对应这三个谱点。Fig. 3j 为混合入射 RGB 光后拍摄的白光靶像。SI p.11 Fig. S11A–C 分别使用蓝绿、蓝红、绿红混光。SI p.6 Fig. S4 的照明路径有扩散片和 10× 聚光物镜，靶后由超透镜、筒镜和 CMOS 采集。逐色是否调焦、判据和场点的 MTF 未取得。[Fig. 3](https://pmc-oa-opendata.s3.amazonaws.com/PMC9064995.1/PMC9064995.1.pdf#page=5) · [Fig. S11](https://pmc-oa-opendata.s3.amazonaws.com/PMC9064995.1/41467_2022_29973_MOESM1_ESM.pdf#page=11) |
| 1 cm、NA 0.3，独立目镜 | 488、532、658 nm 三色轴向峰位最大互差约 4.5 μm，作者未指定单参考波长。在各自焦面，作者给出 Strehl 0.90、0.92、0.84；Table S2 的聚焦效率为 16.1%、13.6%、15.8%。焦斑功率相对于入射功率，焦圈半径未明。作者报告 1 cm 口径照明不均。对实际显示系统的色边、入眼亮度或整机 MTF，以上测试均缺少相应的系统实测。[Fig. 5](https://pmc-oa-opendata.s3.amazonaws.com/PMC9064995.1/PMC9064995.1.pdf#page=7) · [Fig. S17 与 Table S2](https://pmc-oa-opendata.s3.amazonaws.com/PMC9064995.1/41467_2022_29973_MOESM1_ESM.pdf#page=15) |
| 微型液晶 VR，静态 | Fig. 6c,d 的红色盾形放大图可辨单个面板像素，正文给面板像素尺寸约 8 μm。屏幕位于厘米级目镜焦面附近，装到可移动平台，筒镜与 CMOS 模拟眼。Fig. S18A 是实际背照光路，S18B 的紧凑波导照明板为作者提案。Fig. 7a–c、e–g 分别拍摄圆形和塔楼的三个颜色通道，d、h 为作者事后叠加生成的模拟全彩图。系统的逐色焦面、色边和曝光待核。[Fig. 6](https://pmc-oa-opendata.s3.amazonaws.com/PMC9064995.1/PMC9064995.1.pdf#page=8) · [Fig. S18](https://pmc-oa-opendata.s3.amazonaws.com/PMC9064995.1/41467_2022_29973_MOESM1_ESM.pdf#page=17) |
| 微型液晶 VR，动态 | 红色跑猫的四幅实拍图由作者标为 0、180、460、600 ms。作者报告近眼显示器刷新率 60 Hz。公开 MP4 的视频流 0 为 H.264、1920 × 1080、25 帧/秒、250 帧、10.000 s，由本库 ffprobe 读取并抽帧核对内容。原文未给相机采样率、光电时序、运动到光子延迟或面板每眼分辨率。图示时刻按论文印字保存。[Fig. 7](https://pmc-oa-opendata.s3.amazonaws.com/PMC9064995.1/PMC9064995.1.pdf#page=9) · [原始发布视频](https://pmc-oa-opendata.s3.amazonaws.com/PMC9064995.1/41467_2022_29973_MOESM2_ESM.mp4) |

本机独立无头 Chrome 从 PMC 原刊对象取得主文、SI、视频和 XML。主文 5,138,064 字节，SHA-256 `2b334f70e30940e7e2ea5c795a6140846dd98aac48d8279cf9fbb3c4c3ba4f7a`；SI 1,992,395 字节，`4c8ccd55b05515fff4a32458a7120195ba4d7566e3072d307e4690b128ddab96`；视频 2,596,485 字节，`07f265f8411215c454ce585ec446fd2a251b5a893bf3f8371bd670ecdf7b3d74`。主文、补件和视频按同一研究归组。材料作为外部原文链接提供。

## 2026-12-13 · 绿光附近的实测焦移与两只六色镜

沿 Choi 2025 补件参考文献 S5，按 DOI 复查同一篇 Li、Pestourie 等 2022。2026-12-13 从 PMC 原刊对象重取[主文](https://pmc-oa-opendata.s3.amazonaws.com/PMC9064995.1/PMC9064995.1.pdf)和[正式补件](https://pmc-oa-opendata.s3.amazonaws.com/PMC9064995.1/41467_2022_29973_MOESM1_ESM.pdf)，SHA-256 与 11 月 30 日记录相同。逐页核主文 Figs. 3–5 和补件 pp.8–10、12–14 的原图、图注及正文。4 个实物配置、46 条超透镜记录共用一个文献编号。

### 2 mm、NA 0.7 三色镜

[主文 p.4](https://pmc-oa-opendata.s3.amazonaws.com/PMC9064995.1/PMC9064995.1.pdf#page=4)与 [Fig. 3c、f](https://pmc-oa-opendata.s3.amazonaws.com/PMC9064995.1/PMC9064995.1.pdf#page=5)给出 488、532、658 nm 的实测轴向峰位最大互差约 1.5 μm。三色绝对聚焦效率约 15%，定义为焦斑内功率除以入射功率。偏振角轴为 0–180°，效率轴为 0–20%。正文是三色概述，没有给出逐角逐色数字、跨色平均方法或焦斑积分半径。

[Fig. S10A–B](https://pmc-oa-opendata.s3.amazonaws.com/PMC9064995.1/41467_2022_29973_MOESM1_ESM.pdf#page=10)另测 522、527、532、537、542 nm。A 的横轴是 ΔZ（μm），标出 −50 至 50，随波长增加主亮区向较小 ΔZ 移动。作者明确观察到色散。图中没有给出逐色峰位或相对坐标的零点定义。B 的横轴为 520–545 nm，纵轴为归一化聚焦效率，刻度 0.8–1.2。正文又称聚焦强度。532 nm 是归一化基准。没有把该波长当作轴向零点，或把归一化的 1 换算成绝对效率 100%。20 nm 是扫描跨度，离散三色共焦结论不变。

[补件 p.8 Fig. S7](https://pmc-oa-opendata.s3.amazonaws.com/PMC9064995.1/41467_2022_29973_MOESM1_ESM.pdf#page=8)使用超连续谱光源。[p.9 Fig. S8 下方正文](https://pmc-oa-opendata.s3.amazonaws.com/PMC9064995.1/41467_2022_29973_MOESM1_ESM.pdf#page=9)按三色顺序印出实测及 Airy 参考宽度。下列相对差由本库按 100 × (实测 − 参考) / 参考 计算。

| 波长 (nm) | 实测 FWHM (nm) | 理想 Airy FWHM (nm) | 相对差 |
| ---: | ---: | ---: | ---: |
| 488 | 450 | 358 | +25.70% |
| 532 | 468 | 391 | +19.69% |
| 658 | 520 | 483 | +7.66% |

作者在 Fig. S9 后将展宽和拖尾联系到光源线宽，超连续谱为 4–7 nm，激光二极管为 0.5–1 nm。不同光源对应的 Strehl 与 FWHM 分开。缺同面窄带对照以及逐谱点轴向峰位数表，不能从宽度差中分离残余色差贡献。

### 六色与厘米级实物

- [主文 Fig. 4c–j](https://pmc-oa-opendata.s3.amazonaws.com/PMC9064995.1/PMC9064995.1.pdf#page=6)及前一页右栏末句给 2 mm、NA 0.3 镜六色最大互差 500 nm（0.5 μm），明确六个横向焦斑在共同焦面测量，未注明参考色。聚焦效率按 [Table S1](https://pmc-oa-opendata.s3.amazonaws.com/PMC9064995.1/41467_2022_29973_MOESM1_ESM.pdf#page=14)逐列核对，范围 7.2–8.7%。积分半径、效率采集面的选择待核。
- 同口径 NA 0.7 镜按 [Figs. S14、S15](https://pmc-oa-opendata.s3.amazonaws.com/PMC9064995.1/41467_2022_29973_MOESM1_ESM.pdf#page=13)各图 A–F 展开 490、520、540、570、610、650 nm。焦面图和 x 向实测剖线分别对照 Airy 模型。主文 Fig. 4d 的红色三角形没有逐点印字。FWHM、轴向峰位和逐色效率仍留空。
- [Fig. S16A–F](https://pmc-oa-opendata.s3.amazonaws.com/PMC9064995.1/41467_2022_29973_MOESM1_ESM.pdf#page=14)按图注给 NA 0.3 六色镜的六个实拍波长。[Fig. 5g–i](https://pmc-oa-opendata.s3.amazonaws.com/PMC9064995.1/PMC9064995.1.pdf#page=7)为 1 cm、NA 0.3 三色镜，只按标靶图注明示的蓝、绿、红光登记。两镜的 9 幅第 7 组靶像均未给出独立的最细可辨判据。原 2 mm RGB 镜的 2.2 μm 线宽不外推。
