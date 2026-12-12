# Hua 2022 的可见光光场阵列

2026-12-13 沿 Lin 2019 的施引文献找到 [Hua 等原作](https://doi.org/10.1038/s41467-022-30439-9)，Nature Communications 13, 2732，2022-05-18。此前库中没有这篇论文。按 DOI 当日查询 [OpenAlex](https://api.openalex.org/works/doi:10.1038/s41467-022-30439-9) 的 cited_by_count 为 237，[Crossref](https://api.crossref.org/works/10.1038/s41467-022-30439-9) 的 is-referenced-by-count 为 201。两库分别满足经典原作超过 50 次的门槛。主文、补件、作者回复和算法数据合用一个编号 `hua2022slim`。

## 为什么计入纵向校正

[主文 p.2 式 (1) 后的说明](https://pmc-oa-opendata.s3.amazonaws.com/PMC9117667.1/PMC9117667.1.pdf#page=2)将固定轴向焦面作为分光前提。[作者答复 PDF p.11](https://pmc-oa-opendata.s3.amazonaws.com/PMC9117667.1/41467_2022_30439_MOESM2_ESM.pdf#page=11)明确说明要补偿 longitudinal chromatic aberration，同时引入 transverse chromatic aberration。数据库将其归为连续波段的轴向光学校正。设计目标是把不同颜色落在同一个平面的不同位置。若筛选多色同点成像，需要单独排除此用途。没有实测数据支持零轴向残差。

- 右栏工作带段给定 400–667 nm、f = 165 μm、θ = −16°。以式 (1) 的 x 坐标计，两端设计位置分别为 +11.15 和 −13.85 μm。补件 §3.4 对 META 照明写作 16°，未将两段角度统一符号。两个端点是相位设计输入，不能据此估算通道残差。
- 主文 p.2 右栏和 [Fig. 1d–g](https://pmc-oa-opendata.s3.amazonaws.com/PMC9117667.1/PMC9117667.1.pdf#page=3) 对应 48 × 48 阵列，单镜直径 30 μm。[补件](https://pmc-oa-opendata.s3.amazonaws.com/PMC9117667.1/41467_2022_30439_MOESM1_ESM.docx) Fig. S1 给出 TiO₂ 单元高度 800 nm、周期 110 nm。物镜 NA 不能代填子镜 NA。
- Fig. 1c 按行给出 400/450、500/550、600/667 nm 的模拟 x–z 强度图。Fig. 1h 上排自左向右为 550、500、450 nm，左列下方为 600、650 nm。作者把 450–650 nm 白光下数字 4 的模糊归因于不同波长的像横移后重叠。视场、横移量和通道 MTF 没有数表。与补件 Fig. S7 的同波长光心定标分列。

## 哪些量实际测过

| 单镜激光波长 | 聚焦效率 | 取值位置 |
| --- | --- | --- |
| 633 nm | 39% | 补件 §3.1 激光段第 1 对 |
| 520 nm | 55% | 同段第 2 对 |
| 455 nm | 72% | 同段第 3 对 |

[作者回复 p.5](https://pmc-oa-opendata.s3.amazonaws.com/PMC9117667.1/41467_2022_30439_MOESM2_ESM.pdf#page=5)复述了这三对数字及入射光分母。Fig. S6 左图为三色焦斑，右图横轴 Wavelength (nm)、纵轴 Efficiency (%)。采用正文数字，未从图反推。积分焦圈、入射功率测量面、逐色是否调焦、激光偏振、误差和光斑宽度仍缺。无法把不同颜色的效率差定量归因于残余色差。

补件 §3.1 首段与 Fig. S5 描述另一段白光 LED 测量。线偏振器和四分之一波片产生圆偏振光，5× NA 0.14 与 10× NA 0.28 物镜配 FLIR BFS-U3-200S6，沿 z 采集二维图后拼接。文字所引 S3 是 TiO₂ 折射率及消光系数，未找到可用的 z 栈。§3.1 末段与 Fig. S7 用 FB450-10 至 FB650-10 五个滤片，每隔 50 nm、FWHM 10 nm，通过圆霍夫变换确定各子镜光心，未给逐场点光心表。

[Data availability，p.8](https://pmc-oa-opendata.s3.amazonaws.com/PMC9117667.1/PMC9117667.1.pdf#page=8) 说明完整数据可向作者合理请求。[Source Data](https://pmc-oa-opendata.s3.amazonaws.com/PMC9117667.1/41467_2022_30439_MOESM6_ESM.zip) 共七个文件，Readme.txt 首段把代码和数据限定于 Fig. S22 光谱算法模拟。无依据把 imageStack.mat 当作镜头实测 PSF。按 DOI 关联查询 DataCite 未返回独立数据集。缺少焦斑数组、采样尺度、逐色焦位和处理参数，未复算 MTF 或 Strehl。

## 应用与测试条件

- 微透镜阵列与光场表中的分光任务记录焦面、效率、光心标定和标靶。补件 §3.3 按波长调整物距，Fig. S10 图注写 450 nm、带宽 10 nm、10× 与 50× 物镜，正文段落写两只 7.5× NA 0.21 物镜。Fig. S11A 为原始照片，B 为重建图。§3.3 报 USAF 第 7 组第 3 单元线宽 3.10 μm，[主文 p.5 左栏末](https://pmc-oa-opendata.s3.amazonaws.com/PMC9117667.1/PMC9117667.1.pdf#page=5) 报第 7 组第 2 单元、约 2.9 μm。保留分歧，不将两者折成一个散点。
- 高光谱任务将 [pp.5–7，Figs. 4–6](https://pmc-oa-opendata.s3.amazonaws.com/PMC9117667.1/PMC9117667.1.pdf#page=5) 分为光场子图 8 nm、光谱超分辨识别织物与涂色纸 4 nm、调整阵列位置并缩小主镜光阑 3 nm。材料的 618、626 nm 是比较光谱辐亮度的位置。上述分辨率只用于相应光路与算法的重建性能，均未用作任务验收阈值。

## 原件校验

四件均来自 PMC9117667.1 公开包，按二进制内容记录 SHA-256。

| 文件 | SHA-256 |
| --- | --- |
| PMC9117667.1.pdf | ac9d07ad5d1fa3ed2d0f61913d1b994eb26449bbc7001474c20e726d0f175183 |
| 41467_2022_30439_MOESM1_ESM.docx | 7ecd8d61c1d67c1dacc4aa58fbc6049f2fe009579eab26ac58887c72c6dc998c |
| 41467_2022_30439_MOESM2_ESM.pdf | 0a4dbd081f11d2e947679783967ca75cf4e7a163e12f93eef6f3b52b8636abf9 |
| 41467_2022_30439_MOESM6_ESM.zip | 0270a75439719bffa2902cb610c57709d20874fb061fceaaf541e5f63f15185b |
