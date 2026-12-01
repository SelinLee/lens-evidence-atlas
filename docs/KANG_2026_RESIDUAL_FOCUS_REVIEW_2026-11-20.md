# Kang 2026 两只实物的逐波长残余焦差

Hyunjung Kang、Dongmin Jeon、Eunji Lee 与 Junsuk Rho，*Advanced Functional Materials* 36(49), e75854，2026-05-18 正式上线。2025 年 3 月中科院升级版为材料科学大类一区。复核原刊正文 §§2.2–2.4、§4.8、图注和补件目录。SiNₓ 实物用材料色散调节元胞的相位与相位色散，ZrO₂ PER 实物采用相应元胞库与纳米压印。硅氮化物的实测色散对照见 Fig. 4a、c。两只实物的连续设计范围及其实际采样波长各自保留。[正式主文](https://advanced.onlinelibrary.wiley.com/doi/10.1002/adfm.75854) · [期刊正式 PDF 入口](https://advanced.onlinelibrary.wiley.com/doi/epdf/10.1002/adfm.75854) · [武汉大学图书馆分区](https://topj.lib.whu.edu.cn/show.asp?cat=sci&id=13450) · [2025 年分区](https://www.fabiao.com.cn/sci/1616301x/)

## 实测焦差与取焦

| 器件与工作波段 | 实测波长 (nm) | 原文焦位换算 (μm) | 各谱点相对设计焦面 (μm) |
| --- | --- | --- | --- |
| SiNₓ，60 μm，320–450 nm | 320／375／405／430／450 | 656／584／656／592／624 | +30／−42／+30／−34／−2 |
| ZrO₂ PER，100 μm，375–645 nm | 375／405／435／465／495／525／555／585／615／645 | 1320／1100／1100／1380／1440／1530／1380／1410／1350／1380 | −80／−300／−300／−20／+40／+130／−20／+10／−50／−20 |

§2.3 与 §2.4 给原始焦位、名义设计焦距 626 和 1400 μm。两只镜分别以 8 μm 和 30 μm 步长采集轴向强度，取焦深范围内的峰强度位置。表中有符号结果用同一器件的实测峰位减设计焦距。每个值均绑定设计参考面、原测量记录和轴向步长，不确定度和重复数未知。Fig. 4b 与 Fig. 5g 是各波长各自的最佳焦面 PSF，固定设计面上 FWHM 随焦移的变化仍缺实测。

- **SiNₓ** 的五点峰峰值为 656 − 584 = 72 μm。§2.3 的作者最大相对偏差 6.7% 对应 375 nm 的 42 μm / 626 μm。
- **ZrO₂ PER** 的十点峰峰值为 1530 − 1100 = 430 μm。§2.4 的作者平均偏差 6.9% 与十点等权平均绝对相对偏差 6.93% 一致。405／435 nm 离设计面最远，绝对偏差 300 μm（约 21.43%）。

作者标称 NA 分别为约 0.056 和 0.025。以原文口径和设计焦距做空气圆孔几何校核得到约 0.04787 和 0.03569。有效口径定义和介质条件待核。NA 散点保持空值，两种读数的依据在参数说明中列出。

Fig. 4a 第一行与 Fig. 4c 的 SiNₓ 对照镜在 385 nm 单色设计，作者明确报告 320 nm 有实测焦斑模糊，且焦距随波长增长单调下降。对照镜的口径、准确峰位、FWHM 和逐点色差等待原图或数值。Fig. 4a 第二行的实测色散校正结果归 60 μm 消色差样品。

## 焦斑、MTF 与效率

SiNₓ 的五个作者模拟焦斑宽度为 2.7269／3.3295／3.5653／3.7483／3.8913 μm，见 §2.3 Fig. 4e 与 Fig. S16。ZrO₂ PER 的十个模拟宽度为 6.5／7.1／7.5／8.1／8.6／9.1／9.8／10.3／10.8／11.4 μm，见 §2.4 和 Fig. S22。模拟宽度使用独立字段，保留横向截线和模拟评价面未核的情况。两只实物的实测 FWHM 与作者由实测 PSF 计算的 Strehl 逐点按正文复核。

§4.8 的 SiNₓ 光路由线偏振准直光照明。320 nm 用 15× 紫外物镜，其余用 20×/0.4 物镜继像至相机。ZrO₂ PER 测量段指向 Fig. S10，未将 SiNₓ 的倍率或源阵列直接套入该器件。轴扫步长不能作为 PSF 的横向采样尺度。

SiNₓ 的 Fig. 4g、Fig. S17 为作者以实测 PSF 的傅里叶变换幅值求得的 MTF，归一化与 Strehl 共同指向 Note S19。正文核对了各波长的取焦定义。频率轴、MTF 方向及场点标定、归一化、原始 PSF 与逐频数表仍缺。Fig. 4d 比较实测与模拟聚焦效率，正文定义为焦面圆形光阑透射功率除以照到器件的总入射功率。积分光阑直径、逐波长数值、背景及完整测量协议继续查 Table S1 和 Fig. S10。ZrO₂ PER 的 §2.4 和 Fig. 5 未核到 MTF 图或定量效率，未沿用 SiNₓ 协议。正文作者把像质变化归因于制造尺寸和侧壁误差、准直调节及寄生焦点等项，未给残余焦移单独造成的损失。

## 数据检索边界

正文的 Data Availability 指向向通讯作者合理请求。同一期刊的 HTML、可索引正式 PDF 与图注用于本次数值核验。补件目录列 `adfm75854-sup-0001-SuppMat.pdf`（1.4 MB）。本机独立无头 Chrome 对 Wiley 主页与子刊入口、补件、图像代理和 ResearchGate 原图文件均未取到正文或图件字节。Crossref 登记正式日期与主文链接，未列关联数据。OpenAlex 仅 DOI 入口，DataCite 按 DOI 精确关联为零项，Figshare 接口返回 403。已登记曲线与出处，图中未印入正文的数值留空。[主文与数据声明](https://advanced.onlinelibrary.wiley.com/doi/10.1002/adfm.75854) · [Crossref](https://api.crossref.org/works/10.1002/adfm.75854) · [DataCite](https://api.datacite.org/dois?query=relatedIdentifiers.relatedIdentifier%3A%2210.1002%2Fadfm.75854%22)

## 2026-11-30 · 逐谱点焦斑对照与接收链

按正式正文 §2.3 Fig. 4e 和 §2.4 Fig. 5g 逐谱点配对两套作者序列。实测列为各波长自身最佳焦面的横向 FWHM；本库计算的宽度差为实测减模拟。模拟横向剖面和 z 评价面仍待补件，因此将差值作为同谱点的观察量。两镜的固定设计面未取得可定量重算的 PSF，制造、采集和焦移的各自贡献仍待证。作者在 SiNₓ 段引 Fig. S14，说明关键结构尺寸变化约 ±10 nm 时，模型相位误差可达约 0.1–0.4π。该数值随模型说明保存，实物的尺寸分布及对应宽度损失未知。[正式 PDF pp.6–8](https://advanced.onlinelibrary.wiley.com/doi/pdf/10.1002/adfm.75854#page=7) · [Fig. 4 原刊图注](https://www.researchgate.net/figure/Optical-characterization-of-the-SiNx-metalens-a-Experimental-intensity-I_fig4_404964439) · [Fig. 5 原刊图注](https://www.researchgate.net/figure/Optical-characterization-of-the-achromatic-ZrO2-nanoparticle-embedded-resin-PER_fig5_404964439)

| 器件 | 波长 (nm) | 实测 FWHM (μm) | 模拟 FWHM (μm) | 实测减模拟 (μm) |
| --- | ---: | ---: | ---: | ---: |
| SiNₓ | 320 | 4.0297 | 2.7269 | 1.3028 |
| SiNₓ | 375 | 3.7392 | 3.3295 | 0.4097 |
| SiNₓ | 405 | 3.6911 | 3.5653 | 0.1258 |
| SiNₓ | 430 | 4.9220 | 3.7483 | 1.1737 |
| SiNₓ | 450 | 4.9556 | 3.8913 | 1.0643 |
| ZrO₂ PER | 375 | 9.2 | 6.5 | 2.7 |
| ZrO₂ PER | 405 | 10.3 | 7.1 | 3.2 |
| ZrO₂ PER | 435 | 10.1 | 7.5 | 2.6 |
| ZrO₂ PER | 465 | 10.3 | 8.1 | 2.2 |
| ZrO₂ PER | 495 | 12.4 | 8.6 | 3.8 |
| ZrO₂ PER | 525 | 11.8 | 9.1 | 2.7 |
| ZrO₂ PER | 555 | 11.3 | 9.8 | 1.5 |
| ZrO₂ PER | 585 | 12.6 | 10.3 | 2.3 |
| ZrO₂ PER | 615 | 12.6 | 10.8 | 1.8 |
| ZrO₂ PER | 645 | 14.4 | 11.4 | 3.0 |

SiNₓ 在 320 和 405 nm 的残余轴移同为 +30 μm，宽度差分别为 1.3028 和 0.1258 μm。ZrO₂ PER 的最大宽度差 3.8 μm 出现在 495 nm，该点轴移为 +40 μm。以上对照保留实验各自重新定位至最佳焦面的条件。共同像面、固定焦面复算、归一化及误差仍待原始焦场。[正式结果](https://advanced.onlinelibrary.wiley.com/doi/pdf/10.1002/adfm.75854#page=8)

§4.8 记录 SiNₓ 的 320 nm 接收镜为 Thorlabs LMU-15X-UVB，工程图的标称 NA 是 0.31。375、405、430、450 nm 使用 N PLAN 20×/0.4。pco.panda 4.2 bi UV 原厂数据表给 6.5 μm 标称像元与 2048×2048 阵列。实际管镜、中继倍数及图像裁剪未知，焦面 μm/px 保持空值。ZrO₂ PER 归另一段 Fig. S10。主文给颗粒直径约 20 nm、玻璃基底和 PMMA 黏附层，工艺展示最小特征为 50 nm。[测量方法](https://advanced.onlinelibrary.wiley.com/doi/pdf/10.1002/adfm.75854#page=10) · [Excelitas 数据表](https://www.excelitas.com/sites/default/files/assets/product/document/247147.pdf#page=2) · [Thorlabs 工程图复载](https://lenlasers.ru/upload/iblock/31d/uvkxixgalc9t30a400y7cn4yx9n8048b/LMU_15X_UVB_AutoCADPDF.pdf)

Kang 正式全文可从索引读取，Wiley ePDF、ResearchGate 全文下载及 Fig. 4 图像两域均为 403。课题组论文目录第 461 条链接回正式 DOI。Europe PMC 精确 DOI 返回零项。Excelitas 和 Thorlabs 两份规格原件实际取到，补件 `adfm75854-sup-0001-SuppMat.pdf` 仍 403。SiNₓ 的 Fig. 4d 五个实测效率点保留出处与空值。焦圈、原始 PSF、MTF 坐标轴与逐频数表仍待核。[课题组论文目录](https://photonics.postech.ac.kr/publications) · [原刊补件](https://advanced.onlinelibrary.wiley.com/doi/suppl/10.1002/adfm.75854/supinfo/adfm75854-sup-0001-SuppMat.pdf)

## 2026-12-02 · 逐色取焦、共用光路用途与任务读数

正式正文把同一光路兼顾可见光成像与紫外防伪作为应用方向。实验分别扫描两只实物的焦场，正文没有给出防伪目标识读、误判率或固定像面标靶图像。用途表登记两项展望与一项已实测的聚焦元件验证。两只实物共用原论文编号。[摘要及引言末段](https://advanced.onlinelibrary.wiley.com/doi/10.1002/adfm.75854)

光束聚焦任务新增 68 条结果或条件。15 个谱点各列作者实测焦距、本库相对设计面的有符号差、逐色最佳面实测 FWHM 和作者由实测 PSF 算得的 Strehl。每项带谱点在正文数列中的位置。两只样片另列各自的扫描方法、作者报告的相对偏差和本库算出的轴向峰峰值。SiNₓ 的 Fig. 4 在印刷页及 PDF 的第 6 页，五个波长数列续在第 7 页。实验为移动接收物镜与 sCMOS 相机的电动台逐面成像，步长 8 μm。ZrO₂ PER 的 Fig. 5 与十个谱点在第 8 页，步长 30 μm，具体光路引用补件 Fig. S10。两种步长均已接入散点可选指标。[SiNₓ 图注与取焦](https://advanced.onlinelibrary.wiley.com/doi/pdf/10.1002/adfm.75854#page=6) · [SiNₓ 数列](https://advanced.onlinelibrary.wiley.com/doi/pdf/10.1002/adfm.75854#page=7) · [ZrO₂ PER 图注与数列](https://advanced.onlinelibrary.wiley.com/doi/pdf/10.1002/adfm.75854#page=8) · [接收光路](https://advanced.onlinelibrary.wiley.com/doi/pdf/10.1002/adfm.75854#page=10)

SiNₓ 的 MTF 与效率按正文和图注登记。前者由各色自身焦面的 PSF 计算；后者分子为焦面圆形光阑内的透射功率，分母为照到镜上的总入射功率。焦斑宽度和 Strehl 的跨色变化不能单独量化残余色差在固定面造成的损失。能核验的材料为正式主文索引正文和图注。本地独立 Chrome 访问 Wiley 主文、PDF、补件及 ResearchGate 图页均返回 403；作者目录可核题名与 DOI。DataCite 按关联 DOI 及题名检索均为零条，Semantic Scholar 论文记录的提取图版列表为空。未核实 MTF 频率轴、原始 PSF、逐频表、积分圆尺寸或逐色效率原值，保留空值。[作者论文目录](https://photonics.postech.ac.kr/publications) · [期刊数据说明与补件](https://advanced.onlinelibrary.wiley.com/doi/10.1002/adfm.75854) · [DataCite](https://api.datacite.org/dois?query=relatedIdentifiers.relatedIdentifier%3A%2210.1002%2Fadfm.75854%22)
