# Lee 等的三色 VR 目镜

2026-12-03 核查。Optica 于 2026-11-20 在线发表该研究。2025 年 3 月升级版中科院分区为物理与天体物理大类一区。按近期一区且有可见光实物测量收录。作者稿 p.4 Table 1 的 This work 行把工作方式列为离散 RGB 消色差，p.7 明确三波长逆向设计共用一个目标焦面，并报告沿光轴实测到每种颜色的多个焦点。全文与期刊 DOI 共用文献编号 `lee2026vrvisor`。[正式 DOI](https://doi.org/10.1364/OPTICA.613697) · [在线出版日期](https://api.crossref.org/works/10.1364/OPTICA.613697) · [作者稿](https://arxiv.org/abs/2607.03565) · [分区](https://topj.lib.whu.edu.cn/show.asp?cat=sci&id=12563) · [分区表版本](https://www.ais.cn/journal/database/9754)

## 轴向焦场与目标焦面 MTF

- 同一只熔石英基底单层 SiN 目镜，口径 10 mm，NA 0.25，名义焦距 20 mm，f/2。Table 1 的约 30° 视场未说明方向。对照用普通平凸镜为 10 mm、20 mm，菲涅耳镜为 25 mm 焦距且光阑限制孔径至 12.5 mm。[Table 1](https://arxiv.org/pdf/2607.03565#page=4) · [Methods](https://arxiv.org/pdf/2607.03565#page=14)
- Fig. 2a、b 在 474、521、617 nm 给出目标焦面二维 PSF 与 x 向截线。扫描使用 2.4 μm 像素间距的相机沿 z 平移。p.7 对补图 S2 的描述证实有次焦点，主文没有逐色主峰 z、主次峰间距、扫描零点与步长。固定面焦斑和名义焦距分别记录。[实验结果](https://arxiv.org/pdf/2607.03565#page=7) · [Fig. 2](https://arxiv.org/pdf/2607.03565#page=9)
- Fig. 2c 为径向平均 MTF，空间频率横轴 0–200 lp/mm，纵轴 MTF 0–1。正文称相对同口径折射镜的优势频段在绿光约 70–130 lp/mm，蓝、红光约 10–200 lp/mm。录为作者的比较描述。Methods 依次对实测 PSF 扣除边界暗像素中位数、裁切、施加 Tukey 窗、补零、二维 FFT 并作径向平均。未取到原始数组、精确窗参、补零尺寸或归一化约定，各频点 MTF、FWHM、Strehl、聚焦效率均留空。[Fig. 2c](https://arxiv.org/pdf/2607.03565#page=9) · [MTF 处理](https://arxiv.org/pdf/2607.03565#page=14)

## 显示实拍与采集光路

- Fig. 3 将 5 mm 模型眼光阑与 25 mm 焦距的眼模型透镜配合使用。宽谱 OLED 白点和字符有色模糊；分别换用三片带通滤光片，中心／FWHM 为 473/3、520/10、620/10 nm，再将三次采集合成。作者观察到点阵对比度改善，仍有背景雾。滤片参数、激光测点分别记录。未报告逐色调焦操作、横向色移和逐场角数表。[滤片规格](https://arxiv.org/pdf/2607.03565#page=8) · [Fig. 3](https://arxiv.org/pdf/2607.03565#page=10)
- Fig. 4a、b 的 1 mm 和 7 mm 模型眼光阑对应可分辨的错位副像和弥散的背景雾。Fig. 4c 换用 200 mm 管镜采集，副像可见程度降低。光阑、管镜与目镜属于不同元件。缺少次焦点能量比例、重影位移和 VR 可接受阈值。[Fig. 4](https://arxiv.org/pdf/2607.03565#page=11) · [光路](https://arxiv.org/pdf/2607.03565#page=14)

期刊入口本次返回人机核验页，以上图号、页码和实验步骤均据 17 页作者稿 v1，PDF SHA-256 为 `469546aef271f2a27e9c732f56f7a3d6783a82c7961b3537bca75c0453d1b9d1`。p.15 说明数据可向作者索取。DataCite 按正式 DOI 关联查询无数据集命中，按题名仅返回 arXiv 记录。Crossref 关联查询无单独结果，Optica Figshare 接口本次返回 403。仍待正式补件 S2、轴向标定、相机 PSF 及 MTF 数表。[数据声明](https://arxiv.org/pdf/2607.03565#page=15) · [DataCite 关联查询](https://api.datacite.org/dois?query=relatedIdentifiers.relatedIdentifier%3A%2210.1364%2FOPTICA.613697%22)
