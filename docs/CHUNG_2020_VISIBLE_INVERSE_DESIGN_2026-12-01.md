# Chung 与 Miller 2020 的可见光消色差逆设计

作者用数值逆设计使不同波长在同一目标面附近聚焦。本文提供模拟场与聚焦效率，可以回答给定 NA 和拓扑对焦区收光的影响。实物加工、逐色实测焦移、成像 MTF 和终端应用演示均缺实验记录。2026-12-01 查 Crossref 为 289 引，按经典研究纳入。书目按 DOI 去重，期刊、耶鲁作者组保存的期刊 PDF 和 arXiv 作者稿归入同一文献编号。正式在线发表日期为 2020-02-24。[Crossref 记录](https://api.crossref.org/works/10.1364/OE.385440) · [作者组存档的期刊 PDF](https://millergroup.yale.edu/sites/default/files/files/2020_2-Chung.pdf)

## 原作与配置

正文 §§3–4 采用含材料色散的 TiO₂、Meep FDTD、二维截面和 TM 入射。主文三种代表设计在 450–700 nm 选 20 个目标波长，用 120 点检查频响。Fig. 3e、4e、5e、7e 各列出 450、474、500、531、565、604、648、700 nm 的归一化焦斑剖面。二维结构用横向全宽，三维圆孔另记直径。[正文 pp.6–10](https://millergroup.yale.edu/sites/default/files/files/2020_2-Chung.pdf#page=6)

| 设计或评估条件 | 可逐项核对的输出 | 原文 |
| --- | --- | --- |
| 二维常截面，宽 12.5 μm、厚 250 nm，NA 0.1 | 正文焦距 60 μm，示意图写 62.0 μm，两者作为同一设计的出处差异保存，数值栏留空。作者称各波长焦位偏差在以轴向强度半高全宽定义的焦深内。带内效率均值／最低／最高为 65%／43%／78%。 | [§4.1、Fig. 3a–e](https://millergroup.yale.edu/sites/default/files/files/2020_2-Chung.pdf#page=8) |
| 相同横向尺寸与厚度，NA 0.9 | 目标焦距 3.0 μm，带内效率 23%／13%／32%。作者在 450 nm 明确报告轴向主峰 3.0 μm 和副峰 1.9 μm，并联系蓝端效率较低解释副峰。未给两峰功率比。 | [Fig. 4a–e](https://millergroup.yale.edu/sites/default/files/files/2020_2-Chung.pdf#page=9) · [§4.2 续段](https://millergroup.yale.edu/sites/default/files/files/2020_2-Chung.pdf#page=10) |
| 二维自由形，宽 12.5 μm、厚 500 nm | NA 0.9 的带内平均效率为 41%。NA 0.99 时目标焦距 0.9 μm，平均／最低效率为 27%／23%。正文 §4.3 对焦距曲线写 Fig. 4b，本配置及图注在 Fig. 5。 | [§§4.2–4.3、Fig. 5](https://millergroup.yale.edu/sites/default/files/files/2020_2-Chung.pdf#page=10) |
| 玻璃基底模型，宽 12.5 μm、厚 250 nm、NA 0.6 | 设计焦距 8.2 μm，带内效率 32%／19%／39%，入射功率在 n = 1.5 的基底内计算。作者指出 700 nm 焦斑偏离衍射极限。 | [§6.2、Fig. 7](https://millergroup.yale.edu/sites/default/files/files/2020_2-Chung.pdf#page=12) |
| 三维圆孔直径 7.5 μm，厚 250 nm，NA 0.25 | 450、650、850 nm 在共同 z = 15 μm 面观察。按三个离散谱点保存，850 nm 属近红外。文中未逐色列表给出最佳焦位。 | [§6.8、Fig. 14](https://millergroup.yale.edu/sites/default/files/files/2020_2-Chung.pdf#page=17) |
| 另一个十点优化的 NA 0.99 设计 | 在原十点统计时，平均／最低效率为 31%／20%。同一结构加密到三十点后为约 18%／1%。正文写 450–700 nm，Fig. 13a 横轴显示 400–700 nm，精确采样数组待补。 | [§6.7、Fig. 13a](https://millergroup.yale.edu/sites/default/files/files/2020_2-Chung.pdf#page=16) |
| 自由形 NA 0.6，空间网格收敛 | λ/20、λ/40、λ/80 三种网格的平均效率分别为 63.4%、63.0%、63.3%，对应同一项收敛检查。 | [§6.10、Fig. 16](https://millergroup.yale.edu/sites/default/files/files/2020_2-Chung.pdf#page=18) |

Figs. 8–11 分列两类拓扑在 NA 0.1–0.9 的结构和效率曲线。§4.3 另提及同 NA 0.99 的常截面对照，未单列其尺寸和效率。§6.6 的宽度扫描用 λ 表示，作者概括不同尺寸的均值接近 40%，各尺寸的精确效率留空。全篇入库 25 组模型配置、64 条记录，包含同一模型的不同波长、网格和评估采样。[附录图组](https://millergroup.yale.edu/sites/default/files/files/2020_2-Chung.pdf#page=13)

## 用途和原始证据

论文用途表登记光束聚焦为数值设计，显微、可穿戴光学及集成光学为结论中的展望。应用需求表新增「在可见波段内同时控制焦位和焦区功率」，按几何、焦位、效率、光谱采样和网格收敛给出 18 条结果或条件。每项回链到产生该结果的配置和 PDF 页码。作者没有给这些终端系统的验收阈值。[结论](https://millergroup.yale.edu/sites/default/files/files/2020_2-Chung.pdf#page=11) · [应用需求表](https://selinlee.github.io/lens-evidence-atlas/requirements-beam.html#visible-focus-inverse-design)

作者定义的效率以首个电场极小值围定的焦区功率为分子，总入射功率为分母，计入反射损失。Fig. 4b 的光谱统计量不能落实为某波长的功率。主、副峰间距也不能用于填写跨波长色差。逐色 FWHM 和焦距曲线保留原图，待取得作者数表后再填精确值。[效率定义与图注](https://millergroup.yale.edu/sites/default/files/files/2020_2-Chung.pdf#page=8)

2026-12-01 检查作者组出版列表、期刊访问页、作者稿、DataCite 的相关 DOI 和 Zenodo 的原作 DOI。期刊访问页返回验证页面，耶鲁副本取得 21 页正式排版，SHA-256 为 `dbf6fa1e3d0889a2efa08f31d804c237e31a504533afc4d0634032518126fc16`。DataCite 一条匹配为同文预印本，Zenodo 精确 DOI 查询零匹配，Figshare 查询返回 HTTP 403。已读材料中缺少可标定的 PSF 场数组、逐谱点效率／焦位原表及 MTF 数值，本批没有从图取数或重算 MTF。[作者组](https://millergroup.yale.edu/publications) · [作者稿](https://arxiv.org/abs/1905.09213) · [DataCite](https://api.datacite.org/dois?query=relatedIdentifiers.relatedIdentifier%3A%2210.1364%2FOE.385440%22)

下一篇沿原作参考 4 复核 Avayu 等的三层 RGB 实物。2026-12-01 重新取得主文 7 页与补件 10 页，文件校验值与既有档案相同。优先将实际成像、三色焦宽、效率分母和缺失的精确焦位接到应用任务。[原作](https://www.nature.com/articles/ncomms14992) · [既有核查](AVAYU_2017_REVIEW_2026-11-15.md)
