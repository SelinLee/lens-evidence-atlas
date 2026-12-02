# McClung 2020 · 可见光双层透镜的模拟焦距色散

McClung、Mansouree 和 Arbabi 在 *Light: Science & Applications* 9, 93（2020-05-27）提出通过两层相位面均衡不同光线的光学群程。由 Hu 2023 的参考文献 33 追到此文。2026-12-03 按 DOI 查得 Crossref 56 引、OpenAlex 63 引，符合经典原作门槛。此前仅查 Europe PMC 得到 23 引。按 DOI、题名和作者核对现有器件库；用户指定参考目录的文件名中未匹配到此文。主文和正式补件使用同一研究编号 `mcclung2020`。[期刊原作](https://doi.org/10.1038/s41377-020-0335-7) · [Crossref](https://api.crossref.org/works/10.1038/s41377-020-0335-7) · [OpenAlex](https://openalex.org/W3032080094)

## 两种模型的焦位证据

两种设计均使用外径 600 μm、内径 300 μm 的环形入瞳，名义焦距为出射面后 1 mm。原文把两种设计的结果列为模拟。实制与实测结果在 Figs. 4–5，测试对象为偏折器。其制备工艺、效率与实验数据归属于偏折器。[主文 pp.3–6，Figs. 3–5](https://pmc-oa-opendata.s3.amazonaws.com/PMC7253474.1/PMC7253474.1.pdf#page=4)

| 模型 | 层间距 | 焦距色散与焦斑 |
| --- | --- | --- |
| 扭转双层镜 | 500 μm，n=1.46 | Fig. 3c 给 520–580 nm 的模拟 Δf 曲线。Fig. S2a 的轴向及横向强度图依次为 520、530、540、550、560、570、580 nm。图中 z 轴标出 1 mm 设计面，未给逐波长峰位数表。 |
| 径向双层复消色差镜 | 1 mm，n=1.46 | 作者报告 450–650 nm 内模拟焦距变化 **<5 μm**。Fig. S3d 在 Δf=0 的同一设计面给出 450、500、550、600、650 nm 的横向强度图，并列轴向分布。有效 NA 随波长增加，只有中心 550 nm 明示 0.21。同一面另有 550 nm、0.1° 入射的非对称焦斑。 |

Fig. 3g 的 494.1 和 604.5 nm 为焦距曲线满足 df/dλ=0 的两个驻点。补件 p.15 将径向模型定义为三波长同焦设计，但缺三处等焦波长和对应焦位的原始数表。五幅焦斑图有各自的模拟波长；共同评价面 Δf=0 不能给出每个波长的最佳焦距。补件 p.16 对同环孔、550 nm 匹配有效 NA 的单层对照报告约 500 μm 的带内焦距变化，该对照的名义焦距为 1.4 mm。该文另有焦距 1 mm 的单层环孔和圆孔对照，三种对照分别建档。[补件 Figs. S1–S3](https://pmc-oa-opendata.s3.amazonaws.com/PMC7253474.1/41377_2020_335_MOESM1_ESM.pdf#page=3) · [作者给出的上界与对照，p.16](https://pmc-oa-opendata.s3.amazonaws.com/PMC7253474.1/41377_2020_335_MOESM1_ESM.pdf#page=16)

## 数据入口和用途

独立无头 Google Chrome 取得期刊正式 PDF（9 页）和补件 `41377_2020_335_MOESM1_ESM.pdf`（17 页），并核对 Fig. 3 原图、Figs. S2–S3 的行标与坐标轴、补件 pp.15–16 的文字。主文 SHA-256 为 `e8433b395e681eb854aa96368fd567ae7f9b5f8d4396db9475e3145d5b3a8c8a`，补件为 `3b70b67599e44f2642d66e97a19eaa79e8f5de689c87999755aac6b86d63d955`。两份 PDF 均无嵌入附件。p.8 Data availability 说明主要数据在原文和补件中，额外数据可合理请求通讯作者。PMC 文件清单给出正式 PDF、XML、图像与同一份补件。按关联 DOI 查 DataCite 为 0 条。两种透镜缺实测焦位、原始 PSF、MTF、逐色 FWHM、Strehl 和聚焦效率。小于 5 μm 保留上界符号，散点数值留空。[PMC 文件清单](https://pmc-oa-opendata.s3.amazonaws.com/PMC7253474.1/PMC7253474.1.json) · [Data availability](https://pmc-oa-opendata.s3.amazonaws.com/PMC7253474.1/PMC7253474.1.pdf#page=8) · [DataCite 关联查询](https://api.datacite.org/dois?query=relatedIdentifiers.relatedIdentifier%3A%2210.1038%2Fs41377-020-0335-7%22)

应用表把这篇归为光束聚焦设计／模拟。透射可见光任务的 11 项结果关联带内焦距变化上界、550 nm 有效 NA、两种模型的场图波长及参考面、斜入射条件与两个色散驻点。系统容许焦差、视场验收范围和实物性能仍待验证。
