# Dai 2021 五波长全息超分辨聚焦镜

Xuemei Dai、Fengliang Dong、Kun Zhang 等，《Holographic Super-Resolution Metalens for Achromatic Sub-Wavelength Focusing》，*ACS Photonics* 8(8), 2294–2303，2021-07-21 上线。2026-11-22 查询 Crossref 54 次、OpenAlex 57 次。凭正式摘要及第一完成单位的同一制备器件五波长消色差实验入选。论文、院系课题组发布、补件登记和引用信息归同一个 DOI 10.1021/acsphotonics.1c00411。[原刊](https://pubs.acs.org/doi/10.1021/acsphotonics.1c00411) · [重庆大学课题组发布](https://coe.cqu.edu.cn/info/1011/4550.htm) · [Crossref](https://api.crossref.org/works/10.1021/acsphotonics.1c00411) · [OpenAlex](https://api.openalex.org/works/W3185079854)

## 实物和实测

研究以波前工程和全息合成为同一超分辨透镜补偿多波长色差。原刊摘要列出五个离散波长 **520、555、632.8、660、690 nm**。重庆大学公开发布的结果段明确这五个波长均做了实验，报告样片 **NA 0.95** 及 **0.40–0.47λ** 的跨波长焦斑尺寸。精确 NA 的来源是第一完成单位的报告，NA 的几何或反演定义待正式 PDF。焦斑范围在说明列中保留，原文未核，无法确定是 FWHM、哪一方向、哪一测量面或哪一波长对应两端。[正式摘要](https://pubs.acs.org/doi/10.1021/acsphotonics.1c00411) · [课题组结果段](https://coe.cqu.edu.cn/info/1011/4550.htm)

校方把 **510–590 nm、620–700 nm** 两段连续带宽归为理论仿真。表格按实物汇总一条、实际波长五条录入，同组所有波长通过可见光筛选。口径、设计焦距、逐色最佳焦位、定量残余轴差、逐色宽度、Strehl、效率和 MTF 待全文与原始图表。没有从 NA 反推口径，或从焦斑尺寸的范围为单独波长选取宽度。

## 来源核验与缺口

ACS 出版页面的摘要和补件目录可由索引读到。院系首发日期为 2021-07-22，索引正文有器件与实测结果段。独立无头 Chrome 访问院系页面返回 412 后 400，未能取从属图。期刊主文与补件 `ph1c00411_si_001.pdf` 返回 403。补件注册记录可达，出版商目录列各类调制模拟、单波长样片的聚焦和消色差镜实验装置。OpenAlex 未列公开全文；DataCite 精确 DOI 关联上轮返回零项，当前未确认存在公开的原始数组。第一作者重庆大学学位论文《消色差超分辨聚焦超构透镜研究》有书目线索，暂未取得全文。[补件登记](https://api.crossref.org/works/10.1021/acsphotonics.1c00411.s001) · [作者合作方发表目录](https://people.ucas.ac.cn/~fldong?language=en) · [学位论文书目线索](https://patents.google.com/patent/CN120610424A/zh#backward-citations)

## 2026-11-29 五波长复刊实验

周毅、梁高峰、温中泉、张智海、尚正国和陈刚是原研究共同作者。其《光学超分辨平面超构透镜研究进展》§3.1.1、图 3d 图注和参考文献 [47] 同时指向 Dai 的 ACS Photonics 原作。实际取得并渲染《光电工程》19 页 PDF，在第 4–5 页核正文与图，在参考文献核论文身份。PDF SHA-256 为 `83ef5dcb597f37e043ccb7eb8e939f676a71c04de6ff33b28437db84314a93d3`，独立图文件 `gdgc-48-12-210399-1-3.jpg` SHA-256 为 `7d0680b1ea250632dfcd7cb84cf373991afa210c935dacfd63d9b088216b3885`。Crossref 和 OpenAlex 当天分报 54 和 56 次。[团队正文 p.4](https://www.oejournal.org/fileOEJ/journal/article/gdgc/2021/12/gdgc-48-12-210399-1.pdf#page=4) · [团队正文 p.5](https://www.oejournal.org/fileOEJ/journal/article/gdgc/2021/12/gdgc-48-12-210399-1.pdf#page=5) · [图 3](https://www.oejournal.org/fileOEJ/journal/article/gdgc/2021/12/gdgc-48-12-210399-1-3.jpg) · [Crossref](https://api.crossref.org/works/10.1021/acsphotonics.1c00411) · [OpenAlex](https://api.openalex.org/works/W3185079854)

设计先用粒子群优化生成各波长共焦的复振幅透射函数，再加权全息合成，并将振幅二值化以便制备。团队正文将半径 42.7 μm、焦距 12.7 μm、NA 0.96 归给合成前设计。该句的设计数目写为六，前面列五个波长。样片 NA 0.95 仍采用第一完成单位 2021-07-22 报告。图 3d 的单元示意注明 a-Si 与 SiO₂，同子图有样片 SEM。样片有效口径、设计焦距的参考面和 0.95 的测定依据待 ACS 主文。[团队正文 p.4](https://www.oejournal.org/fileOEJ/journal/article/gdgc/2021/12/gdgc-48-12-210399-1.pdf#page=4) · [课题组实物说明](https://coe.cqu.edu.cn/info/1011/4550.htm)

图 3d 的五列依次为 520、555、632.8、660、690 nm。上排实测轴向强度采用波长归一化坐标，轴刻度 16–25，白虚线在 20；多个亮区跨过参考线。中排为焦面强度，底排蓝线 Iₓ、红线 Iᵧ，横轴是波长归一化横向距离，纵轴为强度（a.u.）。在库中记录原图和列号。轴向参考波长、物理零点、实际采集平面和最佳焦位判据仍需原刊方法。焦位与峰峰残差数值留空。[团队图 3d](https://www.oejournal.org/fileOEJ/journal/article/gdgc/2021/12/gdgc-48-12-210399-1-3.jpg)

| 波长（nm） | 同团队 §3.1.1 按顺序复述的实测横向尺寸 | 图 3d |
| --- | --- | --- |
| 520 | 0.458λ | 第 1 列 |
| 555 | 0.419λ | 第 2 列 |
| 632.8 | 0.408λ | 第 3 列 |
| 660 | 0.43λ | 第 4 列 |
| 690 | 0.477λ | 第 5 列 |

这五个原印系数随来源表格显示。ACS 原刊的 FWHM 判定、方向合成和 λ 的定义待核，微米值留空。共同作者的 2022 年另一研究在引文 [49] 回顾该五色实验时列了六个系数，其中 0.458λ 重复。按能与复刊图五列核对的 2021 年同团队正文记录，保留此差异。Liu 2025 图 5b 的 SR 右轴明写旁瓣比（sidelobe ratio）；该图图注标为理论预测。Dai 实测 Strehl、效率和 MTF 仍待证据。[团队正文 p.5](https://www.oejournal.org/fileOEJ/journal/article/gdgc/2021/12/gdgc-48-12-210399-1.pdf#page=5) · [Zhang 2022 §I 引文 [49]](https://doi.org/10.1103/PhysRevApplied.18.024043) · [Liu 2025 图 5](https://www.mdpi.com/2072-666X/16/6/660#fig_body_display_micromachines-16-00660-f005)

ACS 补件 DOI 的 Figshare 记录为 15031687 v1。文件清单给 `ph1c00411_si_001.pdf`（文件 28908712，632836 字节，预览登记 6 页，记录 MD5 `1dfb793766e407b0a9d5359132323a71`）。独立无头 Chrome 访问 OAI、清单和组件 Crossref 均为 200，ACS PDF、Figshare 下载和预览返回 403。已找到第一作者代雪梅的学位论文题名，全文尚未取得。公开复刊图提供可视证据；PSF 像素矩阵与物理采样、逐波长轴向峰值、MTF、Strehl、效率积分窗和入射功率分母仍待原件或作者所存原始数据。[OAI 登记](https://api.figshare.com/v2/oai?verb=GetRecord&metadataPrefix=oai_dc&identifier=oai%3Afigshare.com%3Aarticle%2F15031687) · [文件清单](https://widgets.figshare.com/public/articles/15031687/versions/1/files) · [文件入口](https://ndownloader.figstatic.com/files/28908712) · [学位论文书目线索](https://patents.google.com/patent/CN120610424A/zh#backward-citations) · [ACS 原刊](https://pubs.acs.org/doi/10.1021/acsphotonics.1c00411)
