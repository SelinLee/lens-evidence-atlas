# Chen 2023 三波长六偏振的中波红外轴向消色差

Jin Chen、Feilong Yu 等，*Light: Science & Applications* 12, 105，DOI `10.1038/s41377-023-01140-3`，2023-05-04 正式上线。2026-11-29 查 Crossref 为 115 次、OpenAlex 为 128 次，按经典原始研究纳入。沿 Jiuxu Wang 等 2026 的偏振波长复用研究追到这篇前作，按 DOI、题名及样片与既有记录去重。[正式主文](https://pmc-oa-opendata.s3.amazonaws.com/PMC10160079.1/PMC10160079.1.pdf#page=6) · [Crossref](https://api.crossref.org/works/10.1038/s41377-023-01140-3) · [OpenAlex](https://api.openalex.org/works/W4372335637)

## 400 μm 实物

主文 p.3 Fig. 1d 与式 (3) 给六个横向位置共用一个设计轴向焦距 `f`。三个离散设计波长各有一对正交偏振，焦点排在六边形的六个顶点。横向间隔用于复用通道，横向残余色差仍无实测数值。p.8 Methods 与 Fig. 3a 确认圆镜直径 400 μm、柱高 6 μm、双面抛光硅片厚 500 μm。Fig. 1c 的元胞和超元胞周期为 1.55、3.1 μm。实制器件的数值 NA 和设计焦距尚未核到。补件 Note 6 的 100 μm FDTD 示例使用相同 NA，Fig. S11 的 400 μm 焦距属于另一只 200 × 200 μm 模型。[设计公式及 Fig. 1d](https://pmc-oa-opendata.s3.amazonaws.com/PMC10160079.1/PMC10160079.1.pdf#page=3) · [正式补件](https://pmc-oa-opendata.s3.amazonaws.com/PMC10160079.1/41377_2023_1140_MOESM1_ESM.docx)

Fig. 3b 实拍三波长及六偏振的焦面图，Fig. 3c 给六条径向实测强度剖面，峰值归一到 1。下表宽度采用图上原印字。补件 Note 5 和 Fig. S6 给出黑体、窄带选光、偏振器和液晶延迟器。4 mm 非球面和 25 mm 透镜用于放大焦斑，约 80 K 中波红外相机采集。滤片实际带宽、物方采样、轴扫定位与重复不确定度仍缺。

| 通道 | 测量波长（μm）及偏振 | Fig. 3c 径向 FWHM（μm） | p.4 作者聚焦效率 |
| ---: | --- | ---: | ---: |
| 1 | 3.0，x 线偏振 | 8.04 | 36% |
| 2 | 3.6，左旋椭圆偏振 | 9.44 | 58.4% |
| 3 | 4.5，左旋圆偏振 | 12.43 | 74.68% |
| 4 | 3.0，y 线偏振 | 7.32 | 36.47% |
| 5 | 3.6，右旋椭圆偏振 | 9.52 | 53.34% |
| 6 | 4.5，右旋圆偏振 | 12.32 | 留空，76.78% 原印字的偏振归属待核 |

p.4 实验段第一组六项效率依 Fig. 3b 顺序列出。第 3 项为 74.68% 左旋圆偏振，第 6 项 76.78% 也印左旋。Fig. 3b 第 6 通道和补件 Fig. S7a 为右旋。第 6 项原印字保留在备注中，数值轴留空。所录五项是作者报告的原协议值，积分范围、功率分母和重复测量未说明。Fig. 2c 的效率定义用于设计优化指标。[效率正文 p.4](https://pmc-oa-opendata.s3.amazonaws.com/PMC10160079.1/PMC10160079.1.pdf#page=4) · [图 Fig. 3b–c](https://pmc-oa-opendata.s3.amazonaws.com/PMC10160079.1/PMC10160079.1.pdf#page=6)

补件 Fig. S8 的三色轴向图是 FDTD。Fig. S9 是实测焦面 `I(x,y)` 的立体图，纵轴为归一化强度，实物带标尺的三维轴扫待补。主文 Fig. 3f–g 五波长十通道图归到另一模型，正文 p.4 末和补件 Fig. S10 均标模拟。Fig. 5 的 1 mm 样片归独立成像实验，S14a 列三谱点焦斑，换滤片前后是否保持同一像距、物距和焦位仍待核。两项均可从全文记录访问，主比较加入 400 μm 实物。Fig. 4 涡旋样片具有空心光斑，宽度与主镜 Fig. 3c 的径向 FWHM 各有定义。

PMC 主文 11 页，SHA-256 为 `1025f3eae63294b35c03f97a930577a6ce20060b098f15d35c0ae39944ec8249`。补件 DOCX 为 3930938 字节，SHA-256 为 `30d296fcf94918208fb50e63f336493b37e03138de97840246b7dc70bc0220ef`。压缩包载有 15 张 JPEG 图，无嵌入数据对象。PMC 文件清单另有三段视频及主文图版。DataCite 精确 DOI 请求连接重置。逐波长最佳焦位、轴向极差、原始 PSF、Strehl、MTF 及效率协议仍待补。[PMC 对象清单](https://pmc-oa-opendata.s3.amazonaws.com/?list-type=2&prefix=PMC10160079.1%2F) · [DataCite 查询](https://api.datacite.org/dois?query=relatedIdentifiers.relatedIdentifier%3A%2210.1038%2Fs41377-023-01140-3%22)

## 相关研究的筛选

Jiuxu Wang 等 2026，DOI `10.1038/s41377-026-02233-5`，正式版 Fig. 3b 报五个波长与各自偏振的实测全息图评价面，目标为 700 μm。Methods 给 600 × 600 μm 非局域硅超表面。主文和 SI Notes 6–10 的实验目标为预设矢量全息图投射，色差约束写进光学设计。属于有实测的消色差全息器件，物体成像或点聚焦的独立透镜证据未定位。留作相邻研究。五个焦位为柱图，逐点数表待补。主文 p.11 声明原始数据可向通讯作者合理请求。PMC 清单仅有文章、图版和补件，DataCite 精确关系 0 项。[正式版 Fig. 3](https://pmc-oa-opendata.s3.amazonaws.com/PMC12982823.1/PMC12982823.1.pdf#page=6) · [正式补件](https://pmc-oa-opendata.s3.amazonaws.com/PMC12982823.1/41377_2026_2233_MOESM1_ESM.pdf)

Zhao 等 2026 的折超混合镜 DOI `10.1364/PRJ.609697` 于 2026-09-30 正式上线，*Photonics Research* 为 2025 年 3 月中科院物理与天体物理大类一区。作者登记的摘要写一折射镜与两超表面联用，报告 8–12 μm、50° 视场、入瞳到传感器 14.12 mm 的光路，以及物距 20 cm 的 USAF 分辨结果 2 lp/mm。原刊直连和 PDF 跳转到验证码，实际焦面、各波长光学校正及分辨读数的图像处理待核。保留候选。[作者摘要及发表登记](https://api.crossref.org/works/10.1364/PRJ.609697) · [原刊卷期](https://opg.optica.org/prj/issue.cfm?issue=10&volume=14) · [2025 版分区](https://www.ablesci.com/journal/detail?id=DMAGeD)

## 2026-11-30 补件视频及公开数据复查

PMC `PMC10160079.1` 的 JATS `supplementary-material` 将三段视频分别归为焦斑、涡旋和偏振成像，三件均实际下载并抽查间隔帧。[PMC JATS 原件](https://pmc-oa-opendata.s3.amazonaws.com/PMC10160079.1/PMC10160079.1.xml)

| 作者视频与文件 | 取件规格 | 本次可核的条件 |
| --- | --- | --- |
| Movie 1，`41377_2023_1140_MOESM2_ESM.mp4` | 21.28 s，640×556，8,923,993 字节 | 3／3.6／4.5 μm 与偏振叠字、热点位置随通道轮换。抽查画面未标 z 坐标、物方采样、线性强度或原始轴扫参数。[文件](https://pmc-oa-opendata.s3.amazonaws.com/PMC10160079.1/41377_2023_1140_MOESM2_ESM.mp4) |
| Movie 2，`41377_2023_1140_MOESM3_ESM.mp4` | 20.96 s，640×556，3,470,056 字节 | 波长、偏振及拓扑荷叠字，对应独立涡旋样片。[文件](https://pmc-oa-opendata.s3.amazonaws.com/PMC10160079.1/41377_2023_1140_MOESM3_ESM.mp4) |
| Movie 3，`41377_2023_1140_MOESM4_ESM.mp4` | 7.05 s，1600×1200，15,891,142 字节 | 熊猫和竹子偏振图样，显示映射范围随画面调整，未标各通道最佳像面、共用面或原始采集标定。[文件](https://pmc-oa-opendata.s3.amazonaws.com/PMC10160079.1/41377_2023_1140_MOESM4_ESM.mp4) |

按表中顺序，SHA-256 依次为 `bc27d271298e305e06fc6ff1662cf25b9987337667b98955e6c5b67b3ee0c939`、`1a0870d45784a951e75891d39a67a1b5afc4c37b0d48bb2887a0f249175313b3`、`1e2ebff1fc181b9bfe8bc08d104be6813d91ac3a17b3da176aa9489cb34a5c56`。DataCite 精确关联 DOI 与精确题名本轮成功返回，各为零项。新增焦斑视频出处，逐通道轴位、残余焦差、原始 PSF、Strehl、MTF 和未定归属的第六项效率留待原作者记录。[DataCite 关联 DOI](https://api.datacite.org/dois?query=relatedIdentifiers.relatedIdentifier%3A%2210.1038%2Fs41377-023-01140-3%22)
