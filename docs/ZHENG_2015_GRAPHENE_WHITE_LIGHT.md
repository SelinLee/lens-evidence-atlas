# Zheng 等 2015 的可见白光焦区

论文第一、二作者为 Xiaorui Zheng 和 Baohua Jia，两人贡献相同。Han Lin 为第三作者。原作发表于 2015-09-22，Nature Communications 6, 8433。经 DOI 与正式题名去重，先前仅列在筛选清单。2026-12-03 的 OpenAlex 为 249 引，Crossref 为 160 引，满足经典原作超过 50 引的条件。文献编号为 `zheng2015graphene`。[期刊](https://doi.org/10.1038/ncomms9433) · [OpenAlex](https://api.openalex.org/works/W2227790815) · [Crossref](https://api.crossref.org/works/10.1038/ncomms9433)

作者用激光在约 200 nm 厚的氧化石墨烯（GO）膜上写出亚微米宽的还原氧化石墨烯（rGO）同心环。局部还原同时改变折射率、吸收与厚度，各环调制相位和振幅。式 (1) 与相邻正文用第一条 rGO 环的半径 a₁ 和总环数 N 定义器件。p.6 明确说明选取 a₁ 的目的是把可见光焦距随波长的变化限制在焦深内。作者随后制备该设计并测量其白光焦场。按可见连续光谱的色差抑制设计纳入，实验验证程度标为综合白光焦斑。原作没有给出可见光带端或实测的逐色共焦误差。[光学结构与式 (1)](https://pmc-oa-opendata.s3.amazonaws.com/PMC4595752.1/PMC4595752.1.pdf#page=2) · [可见光校正目标与实测宽度](https://pmc-oa-opendata.s3.amazonaws.com/PMC4595752.1/PMC4595752.1.pdf#page=6)

| 样品 | 测量及可追溯结论 | 数值缺口 |
| --- | --- | --- |
| a₁ = 1.2 μm，N = 3，Fig. 4b–d | 非相干白光。b 为横向截面，c 为轴向截面，两个标尺均为 1 μm。d 的红色剖面用下方横向位置轴，蓝色剖面用上方轴向位置轴，位置单位 nm，强度单位 a.u.。作者对实测剖面拟合，p.6 报告横向 FWHM 为 577 nm，轴向 FWHM 为 1.56 μm。 | 缺白光光谱、各色 z 峰位、参考波长、焦移跨度、器件清孔径／NA／名义焦距、MTF、Strehl 和效率。 |
| a₁ = 3.3 μm，N = 3，Fig. 4a | 超连续光源逐波长测量，图注明确为 450–1500 nm。黑点为横向宽度，红点为绝对聚焦效率，误差由重抽样获得。正文报告横向宽度约 0.8 μm，实测带内平均效率 >32%。分母为镜前入射总功率，分子为焦区内功率。 | 缺该镜的逐色焦位、固定面条件、功率积分范围和原始数表。其宽谱设计目标为聚焦强度，仅在研究底稿中单列。 |

[Fig. 4 原始页面](https://pmc-oa-opendata.s3.amazonaws.com/PMC4595752.1/PMC4595752.1.pdf#page=4) · [原刊 Fig. 4 图像](https://pmc-oa-opendata.s3.amazonaws.com/PMC4595752.1/ncomms9433-f4.jpg) · [实测汇总及 Methods](https://pmc-oa-opendata.s3.amazonaws.com/PMC4595752.1/PMC4595752.1.pdf#page=6)

补图 S13 对照 a₁ 为 1.2、3.3、5.0 μm 的模型，纵轴为聚焦强度；作者据此为宽带强度选 3.3 μm。补件 p.18 式 (9–11) 消去波长得到横向波矢分量，不能给出逐波长的实测焦距。Methods 的 NA 1.4 和 100× 属于采集显微物镜，100 nm 轴向步长出现在 700 nm 表征段。均未用来补填白光器件的 NA 或分色扫描。Fig. 2 的 700 nm 六环透镜和 Fig. 5 的三色光栅也属不同结构。[补图 S13](https://pmc-oa-opendata.s3.amazonaws.com/PMC4595752.1/ncomms9433-s1.pdf#page=13) · [补件式 (9–11)](https://pmc-oa-opendata.s3.amazonaws.com/PMC4595752.1/ncomms9433-s1.pdf#page=18)

2026-12-03 取回正式全文与 19 页补件，PMC 该版本目录有 14 个对象，包含五张主图和补件 PDF。目录中无数值表或可复算 PSF 的原始矩阵，DataCite 按主 DOI 查关联记录返回 0。用以下 SHA-256 核对取回的文件版本。

| 文件 | SHA-256 |
| --- | --- |
| PMC4595752.1.pdf | `7e1c0ae0d56a73ca01db98a6a0d04c359b0a5255579fbe48f1625095d07518b4` |
| ncomms9433-s1.pdf | `a5c696f0e1dc77b7e3a929fd70724aae9b0380d978474d7e32cdbcd50415ef21` |

[PMC 附件目录](https://pmc-oa-opendata.s3.amazonaws.com/?list-type=2&prefix=PMC4595752.1/) · [DataCite 关联入口](https://api.datacite.org/dois?query=relatedIdentifiers.relatedIdentifier%3A%2210.1038%2Fncomms9433%22)
