# Lin 2016 的三色共焦透镜

Lin 等人的 *Photonic Multitasking Interleaved Si Nanoantenna Phased Array* 发表于 2016 年的 *Nano Letters*。标题着重介绍复用方法；轴向透镜的三色光学校正有实测支持。该研究按经典原作收录，2026-12-02 查询 OpenAlex 为 150 引，Crossref 为 143 引。DOI 为 `10.1021/acs.nanolett.6b03505`，主文、补件和不同配置共用文献编号 `lin2016interleaved`。[正式论文](https://doi.org/10.1021/acs.nanolett.6b03505) · [OpenAlex](https://api.openalex.org/works/https://doi.org/10.1021/acs.nanolett.6b03505) · [Crossref](https://api.crossref.org/works/10.1021/acs.nanolett.6b03505)

## 从器件到测量

| 器件与条件 | 作者给出的结果 | 证据边界 |
| --- | --- | --- |
| 三个子镜交织在同一孔径上。D=96 μm，NA=0.43，设计 f=100 μm | 480、550、620 nm 的 x–z 实测图各有三个焦点，其中一支在镜后约 100 μm 处共焦。 | 轴向图按色分行，坐标单位为 μm。逐色峰位、峰位误差、连续谱扫描数据待核。三个共同面的记录均注明“约”。[主文 Fig. 2b](https://creol.ucf.edu/kik/wp-content/uploads/sites/86/2025/10/2016-lin-nlett.pdf#page=3) |
| 550 nm，镜后 z=100 μm | x 向焦斑 FWHM 实测 683 nm，Fresnel 模拟 640 nm。 | Fig. 2a 插图为二维实测，S1c 实心点为实测、实线为模拟。y 向宽度、红蓝两色宽度和二维原始数组待核。[补件 §S1、Fig. S1](https://hasman.technion.ac.il/files/2017/11/nl6b03505_si_001.pdf#page=1) |
| 同一绿光传播模型，与同口径单功能镜比较 | 焦点峰强比 0.12，主瓣积分功率比 0.12，含背景散斑的全焦面功率比 0.31。 | 三个比的分母分别是对照镜的峰强、主瓣功率及焦面总功率。作者未给主瓣边界、积分窗口尺寸或绝对入射功率。相对功率比可在应用表单独查看。[补件 Fig. S1 下方正文](https://hasman.technion.ac.il/files/2017/11/nl6b03505_si_001.pdf#page=2) |
| 同一轴向镜，有限物距，共同像面拍摄 | iPhone 6 的 LCD 像素为物体，约 20 μm。盖板使物距约 1 mm，倒像缩小 6 倍。边缘亮度和分辨率下降。 | S6c 三色通道共像。S6d 的红绿、S6e 的绿蓝像分别对应 f=87、117 μm。数值指各像面对应的焦距，逐场角色移及 LCD 发光谱线待核。[补件 §S6](https://hasman.technion.ac.il/files/2017/11/nl6b03505_si_001.pdf#page=8) |
| 另一只横向分色镜，Fig. 3–5 | RGB 同轴向面、按设计分到不同横向位置。字母 S 的物宽为 4 μm。 | 分色镜保留为独立器件。S7b 为原始拍摄图，Fig. 5c 经通道截取并扣除蓝光对绿通道的串扰。普通单功能对照镜见 S4e–g，换色时像距与放大率改变。[主文 Fig. 4](https://creol.ucf.edu/kik/wp-content/uploads/sites/86/2025/10/2016-lin-nlett.pdf#page=4) · [补件 §S7](https://hasman.technion.ac.il/files/2017/11/nl6b03505_si_001.pdf#page=10) |

轴向扫描的正文描述使用正入射 LCP。Optical Characterization 则说由偏振片和四分之一波片生成 RCP 入射，CCD 记录三维强度。标靶成像部分另述探测端滤除透过的 RCP。数据库保留两处原文位置，精确手性需澄清。[主文 p.7672](https://creol.ucf.edu/kik/wp-content/uploads/sites/86/2025/10/2016-lin-nlett.pdf#page=2) · [Methods p.7675](https://creol.ucf.edu/kik/wp-content/uploads/sites/86/2025/10/2016-lin-nlett.pdf#page=5)

## 公开材料与缺口

主文 Associated Content 列出一个 PDF 补件，核读团队存档的正式主文与 `nl6b03505_si_001.pdf`。两个 PDF 均无嵌入附件。按主文 DOI 查 DataCite 关联记录及 Zenodo，均返回 0 条。本次取得的材料能定位焦斑图和作者给出的宽度，仍缺三色轴向强度数表、原始二维 PSF 及空间采样、方向 MTF、Strehl 和绝对聚焦效率。数据库保留空值。[Associated Content](https://creol.ucf.edu/kik/wp-content/uploads/sites/86/2025/10/2016-lin-nlett.pdf#page=5) · [补件](https://hasman.technion.ac.il/files/2017/11/nl6b03505_si_001.pdf) · [DataCite 查询](https://api.datacite.org/dois?query=relatedIdentifiers.relatedIdentifier%3A%2210.1021%2Facs.nanolett.6b03505%22) · [Zenodo 查询](https://zenodo.org/api/records?q=%2210.1021%2Facs.nanolett.6b03505%22)
