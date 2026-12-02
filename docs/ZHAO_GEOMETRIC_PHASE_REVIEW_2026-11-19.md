# Zhao 2015 金膜孔阵列的离散多谱点聚焦

Zeyu Zhao 等，*Scientific Reports* 5, 15781，2015-10-27 正式上线。DOI 10.1038/srep15781。沿同类可见光双谱点实制器件及几何相位综述追溯，按题名和 DOI 查重。2026-11-19 查 Crossref 114 次、OpenAlex API 122 次。纳入依据为三个谱点的定标轴向图、固定面剖面，以及另一只实物的偏振与焦斑形状对照。[正式版](https://pmc-oa-opendata.s3.amazonaws.com/PMC4621515.1/PMC4621515.1.pdf) · [Crossref](https://api.crossref.org/works/10.1038/srep15781) · [OpenAlex API](https://api.openalex.org/works/W1873395016)

## 三谱点实物

论文 pp5–6 给出圆形区域半径 10 μm 和设计焦距 9 μm。按空气中圆孔轴上几何，计算得到直径 20 μm，NA=R/√(R²+f²)≈0.743。NA 为本库依据原文几何计算。Fig. 4b–d 左右分别为模拟和实测，波长 532、632.8、785 nm，白虚线为 9 μm。Fig. 5 在同一面比较 x 向归一化强度和 FWHM。作者指出，有限孔径使预设焦斑处的强度可能偏离轴向最大值。逐波长最佳焦位、轴向焦移、FWHM 和 Strehl 均无原始数表。785 nm 超出项目可见光筛选上界，完整视图仍显示。[主文 pp5–6](https://pmc-oa-opendata.s3.amazonaws.com/PMC4621515.1/PMC4621515.1.pdf#page=5) · [Fig. 4 原图](https://media.springernature.com/full/springer-static/image/art%3A10.1038%2Fsrep15781/MediaObjects/41598_2015_Article_BFsrep15781_Fig4_HTML.jpg)

p8 Methods 报正入射，100× 物镜与筒镜及 1600×1200 像元相机。用四分之一波片与偏振器取交叉分量。金膜顶面定义为 z=0，轴扫步进 0.5 μm。原文通过各帧中心线堆叠 x–z 图。相机物方像素标尺未报告，名义倍率不足以据此复算 MTF。[主文 p8](https://pmc-oa-opendata.s3.amazonaws.com/PMC4621515.1/PMC4621515.1.pdf#page=8)

## STED 实物

另制器件的圆形区域半径 10 μm、设计焦距 10 μm，几何 NA≈0.707。Methods 报石英基底、3 nm Ge 粘附层与 120 nm 金膜。Fig. 3a 对应的椭圆孔长短轴为 180／90 nm，六角晶格中心间隔 250 nm。

左圆偏振的 405 nm 在 10 μm 截面展示实心斑，532 nm 的圆偏振测量在同一截面展示环斑，Fig. 3c 未注明入射旋向。Fig. 3c 的坐标与图注支持 x–y 截面，正文写 x–z。532 nm 线偏振的 ±10 μm 双环来自 Fig. 3e，正文指向 Fig. 3d。Fig. 3d 实际为两色 y=0 的剖面。该实验核验焦斑形状，STED 系统成像分辨率待证。Fig. 2 的 405 nm、14 μm 附加环斑为矢量衍射模拟。[主文 pp3–5](https://pmc-oa-opendata.s3.amazonaws.com/PMC4621515.1/PMC4621515.1.pdf#page=3) · [Fig. 3 原图](https://media.springernature.com/full/springer-static/image/art%3A10.1038%2Fsrep15781/MediaObjects/41598_2015_Article_BFsrep15781_Fig3_HTML.jpg)

## 模拟和功率口径

Fig. 6 的 200 μm 放大模型采用 90 μm 设计焦距。半径、焦距同时乘十，空气几何 NA 不变。p7 正文报告三色的轴向最大强度均出现在预设位置，数据库保存作者报告的模拟峰位。Fig. 6 右列实标 d–f，图注只写 d–e。正文将三色模型峰强均描述为入射波的 50000 倍以上。若右列统一使用顶部 ×10⁴ 倍率，785 nm 的 f 图低于该界限，保留这一图文差异。理想单色 632.8 nm 光学比较给 2.2×10⁵ 峰强倍数及衍射效率超过 25% 的推论。正文未定义该推论的焦圈、功率分母或实测条件，实物效率字段留空。[主文 p7](https://pmc-oa-opendata.s3.amazonaws.com/PMC4621515.1/PMC4621515.1.pdf#page=7)

## 原始材料边界

独立无头 Chrome 取得 PMC 开放档正式版和材料清单。PDF 为 9 页、1109578 字节，MD5 `c1dad26d1bd0d3ebf97dd0acd0742970` 与清单一致，SHA256 `73aab8da3fd316d4da6685caafe9eb43098af40bc15a3d50dcec66db7944bed1`。视觉复核 Figs. 2–6，并用 Springer 的 Fig. 3／4 原图复核标注。PDF 内嵌文件为出版 XMP 元数据。PMC 清单为正式版、文字、6 张论文图与 5 张公式图。DataCite 的精确 DOI 关联检索为零，本次未核到可重建的原始 PSF、标定、逐色数表或 MTF。新增 18 条、6 个配置，其中两只是实物。[PMC 材料清单](https://pmc-oa-opendata.s3.amazonaws.com/PMC4621515.1/PMC4621515.1.json) · [DataCite](https://api.datacite.org/dois?query=relatedIdentifiers.relatedIdentifier%3A%2210.1038%2Fsrep15781%22)

## 2026-12-02 · 可见光与近红外三波长聚焦任务

| 配置 | 逐色证据 | 应用表的归属 |
| --- | --- | --- |
| 20 μm 实物，设计 f=9 μm | Fig. 4b–d 右列为 532、632.8、785 nm 轴扫。Fig. 5a 在同一 z=9 μm 比较 x 向剖面，横轴 −1 至 +1 μm，纵轴归一化强度 0 至 1。p.8 定义金膜顶面为零点，z 扫步长 0.5 μm。 | 元件验证。查过的材料没有逐色最佳焦位或 FWHM 数据表，无法量化轴向残差及其对焦宽的影响。 |
| 20 μm 模型，设计 f=9 μm | Fig. 4b–d 左列与 Fig. 5b 对应实际设计的传播和固定面横向剖面。 | 模拟。模型曲线有独立出处。 |
| 200 μm 模型，设计 f=90 μm | Fig. 6d–f 在 x=y=0 沿轴取值。p.7 正文称三色最大值均在 90 μm。 | 放大口径时保持几何 NA，90 μm 只登记到模型。 |
| 另一只 20 μm 实物，设计 f=10 μm | Fig. 3b–d 给出 405 nm 实心斑和 532 nm 环斑及中心截线。 | STED 用途的元件表征留在双色样片底稿。荧光样品成像、耗尽曲线和实测系统分辨率待证。 |

本轮沿 Yuan 原作参考 15 回查。Crossref 报 114 引，OpenAlex 报 125 引（2026-12-02）。三色实物可追至 Fig. 4a 的 SEM。常焦距成像和多波长超分辨成像来自 p.6 的应用展望。复用了已有三波长任务，新增 14 条性能或实验条件，链接到 10 条可比较记录。同文另有 7 条双色 STED 记录及 1 条单色理想模型，保留在底稿。[主文 pp.5–8](https://pmc-oa-opendata.s3.amazonaws.com/PMC4621515.1/PMC4621515.1.pdf#page=5) · [Fig. 5 原图](https://pmc-oa-opendata.s3.amazonaws.com/PMC4621515.1/srep15781-f5.jpg) · [Fig. 6 原图](https://pmc-oa-opendata.s3.amazonaws.com/PMC4621515.1/srep15781-f6.jpg)

PMC 版本目录共 15 个文件，含 6 幅图和 5 幅公式图，余下为文章 PDF、XML、TXT 和 JSON。DataCite 正式 DOI 关联检索和 Zenodo DOI 短语检索均为零。仍缺原始二维 PSF、物方像素尺度、数值 MTF 及有积分边界和功率分母的实测聚焦效率。[PMC 完整目录](https://pmc-oa-opendata.s3.amazonaws.com/?list-type=2&prefix=PMC4621515.1%2F) · [DataCite](https://api.datacite.org/dois?query=relatedIdentifiers.relatedIdentifier%3A%2210.1038%2Fsrep15781%22) · [Zenodo](https://zenodo.org/api/records?q=%2210.1038%2Fsrep15781%22&size=10)
