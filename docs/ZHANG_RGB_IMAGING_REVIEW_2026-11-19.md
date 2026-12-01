# Zhang 2025 的 410 μm RGB 超透镜

Pengshuai Zhang 等，*Laser & Photonics Reviews* 19(18)，e00460，DOI 10.1002/lpor.202500460。出版者与 Crossref 都登记正式在线日 2025-06-13。入选依据为近三年的可见光 RGB 消色差实物和数字成像实验，2025 年 3 月中科院升级版公开存档为物理与天体物理大类一区。按正式 DOI、题名及指定本地文献目录去重。期刊封面 DOI 10.1002/lpor.70358 指向同一研究，归入同一文献号。[正式文章条目](https://onlinelibrary.wiley.com/doi/10.1002/lpor.202500460) · [Crossref](https://api.crossref.org/works/10.1002/lpor.202500460) · [2025 年分区存档](https://www.ifabiao.com/sci/18638880/93.html) · [封面条目](https://onlinelibrary.wiley.com/doi/10.1002/lpor.70358)

## 作者报告与测量边界

出版社登记的 `message.abstract` 第 4 句报告实制 RGB 超透镜口径 410 μm 和数字成像系统分辨率 0.775 μm。第 5 句接着描述用神经网络恢复缓解空间复用带来的模糊。期刊卷期目录也以进一步增强描述这一步。口径按作者报告的实物配置录入。0.775 μm 保留在有来源的说明，待定位测量图、标靶、判据、像方标尺和处理阶段后再决定能否进入数值轴。[作者摘要](https://api.crossref.org/works/10.1002/lpor.202500460) · [期刊卷期目录](https://onlinelibrary.wiley.com/toc/18638899/2025/19/18)

当前读到的是摘要、期刊条目与补件清单。摘要给出离散 RGB 设计及成像演示，逐色波长、设计焦距、NA、最佳焦位、轴向及横向残余焦差、PSF/FWHM、MTF、Strehl 与聚焦效率仍待正文和补件。已收入一个实物配置和一条汇总记录。可见光筛选依据已明确的 RGB 用途，实际光谱字段留空。[作者摘要](https://api.crossref.org/works/10.1002/lpor.202500460)

## 查过的材料

- 2026-11-19 独立无头 Chrome 读取 Crossref，`message.DOI` 与文章一致，`message.abstract` 含原刊作者摘要。用出版社公开索引核对摘要、Data Availability Statement 和补件清单。作者声明数据可向通讯作者合理请求。期刊 PDF、ePDF、Advanced 品牌同站全文入口与 `lpor70101-sup-0001-SuppMat.docx` 返回 403。[作者发布条目与补件清单](https://onlinelibrary.wiley.com/doi/abs/10.1002/lpor.202500460) · [Crossref 作者摘要](https://api.crossref.org/works/10.1002/lpor.202500460)
- OpenAlex 返回一条 DOI 出版版位置，无独立 PDF。DataCite 的精确关联 DOI 查询返回零。梁浩文的 ORCID 条目指向同一 DOI，中山大学页面为机构题录。本批仍缺可读全文、补件和可归属的原始光学记录。[OpenAlex](https://api.openalex.org/works/https://doi.org/10.1002/lpor.202500460) · [DataCite](https://api.datacite.org/dois?query=relatedIdentifiers.relatedIdentifier%3A%2210.1002%2Flpor.202500460%22) · [中山大学作者页](https://phys.sysu.edu.cn/teacher/LiangHaowen)

## 2026-11-29 · Wiley 公开图注与分色实测

读到 Wiley 的正式出版预览第 1 页和 Figs. 1–5 图注。引言末段描述空间复用，以二聚体纳米天线组成超光栅元胞。Fig. 1c–d 对应器件的分色区域和实制显微图。实物口径沿用正式摘要的 410 μm。作者将设计描述为偏振不敏感，Fig. 2 的实测条件为 x 线偏振。其他偏振和场点仍待原文。[Wiley 出版预览](https://www.researchgate.net/publication/392659815_RGB_Achromatic_Metalens_for_Neural_Network-Enhanced_High_Resolution_Digital_Imaging)

| 实测波长 | 图号 | 表征位置 |
| --- | --- | --- |
| 488 nm | Fig. 2c | 第 2 列实验二维 PSF，第 3–4 列 x／y MTF 的实验虚线 |
| 550 nm | Fig. 2b | 第 2 列实验二维 PSF，第 3–4 列 x／y MTF 的实验虚线 |
| 633 nm | Fig. 2a | 第 2 列实验二维 PSF，第 3–4 列 x／y MTF 的实验虚线 |

第 1 列是模拟 PSF。第 3–4 列实线是模拟 MTF。图版显示 PSF 坐标为 X、Y（μm），MTF 频率轴 0–2000 lp/mm，纵轴 0–1。仅对图版有印字的轴做核对，波长、实测与模拟归属以 Wiley 图注为依据。`x/y` 沿图中坐标，尚无与弧矢／切向或视场的对应说明。补件、原始二维 PSF、样品面像素标尺、逐色轴峰、FWHM、逐频数表、FFT、窗函数与归一化条件待核。Wiley 数据声明指向合理请求，未向作者发出请求。[正式 Fig. 2 图注](https://www.researchgate.net/figure/Focusing-performance-of-the-RGB-achromatic-metalens-on-the-focal-plane-at-wavelengths-of_fig2_392659815) · [核轴所用图版转载](https://i-blog.csdnimg.cn/direct/084bf228b7f547f3a0cb53bdbbf6a56b.jpeg) · [Wiley 数据说明](https://onlinelibrary.wiley.com/doi/abs/10.1002/lpor.202500460)

Fig. 3a–c 以 633、550、488 nm 显示投影标靶、实测采集图与对比度增强图。图注明确为 USAF 1951 第 9 组第 3 元、单线宽 0.775 μm。按组元关系计算的半节距约 0.7751 μm，与原图舍入值相符。该值登记在同镜成像系统的标靶列。现有图注未给原始采集图的定量对比度阈值和场点，也未指定作者所报分辨率对应哪一列的判别结果。Fig. 5 是后续神经网络恢复。Fig. 3 的 2 μm 图像比例尺仅用于该标靶图，Fig. 2 的 PSF 采样仍待原件。[正式 Fig. 3 图注](https://www.researchgate.net/figure/Imaging-resolution-characterization-of-the-RGB-achromatic-metalens-at-wavelengths-of-a_fig3_392659815) · [核面板所用图版转载](https://i-blog.csdnimg.cn/direct/044c8c228f604ae7abb56588816f0fe6.jpeg)

独立无头 Chrome 对 ResearchGate 出版预览、图注页、原图文件和 Wiley 正文返回 403。图注与首面正文通过公开索引读取。两份转载图版可直达，Fig. 2 为 148536 字节，SHA-256 `b62db9ab2240ed83fb9a180a3b69d60fb0c168a297742ebbf2b9c949aef88f87`。Fig. 3 为 90484 字节，SHA-256 `37c7aa331cc3856962ee7b3a25a791a83cb344cd589aa79e7d5a01611b4dbbb9`。两份均是图版 JPEG。全文、补件、0.97 NA 与三色效率的原始文段及校准条件仍待获得。[正式主文入口](https://doi.org/10.1002/lpor.202500460)

## 2026-11-30 · 分色图像与处理阶段

Fig. 1b 插图标明晶体硅二聚体及蓝宝石基底。Fig. 1c 的假彩 SEM 和 Fig. 1d 实制镜片照片支持器件归属。Fig. 1b 曲线是纳米天线在 45° 线偏振、正入射时的偏折效率模拟。全镜聚焦效率仍待原文。[Fig. 1 原刊图注](https://www.researchgate.net/figure/Characteristics-of-the-RGB-achromatic-metalens-and-nano-antennas-a-Schematic-diagram_fig1_392659815) · [图版转载](https://i-blog.csdnimg.cn/direct/bc11f22e3bf44f21ab18525b6a93b738.jpeg)

Fig. 3a/b/c 为 633/550/488 nm。每行保留第 2 列采集和第 3 列对比度增强两个条件，以及图注的 2 μm 标尺。第 1 列为投影参考靶纹。论文报告的 0.775 μm 单线宽仍只登记一条三色汇总，作者图注未说明定量判读所用列、场点或对比阈值。[Fig. 3 原刊图注](https://www.researchgate.net/figure/Imaging-resolution-characterization-of-the-RGB-achromatic-metalens-at-wavelengths-of-a_fig3_392659815)

Fig. 4 展示将彩色参考图分成三路，经超透镜取得单色图像后运行恢复网络。图内 `MS SSIM L1 loss` 标注训练目标。Fig. 5a 图版为红、绿、蓝、RGB 四行，第 2 列为透镜采集，第 3 列为恢复图，每个恢复面板有 5 μm 比例尺。Fig. 5 的具体中心波长、RGB 行的采集或合成时序、共同像面、PSNR/SSIM 和探测器数组仍待正文。Fig. 5b 是近眼显示的概念示意，实测视场留空。[Fig. 4 原刊图注](https://www.researchgate.net/figure/Schematic-of-the-neural-network-trained-for-metalens-image-recovery-Chromatic-ground_fig4_392659815) · [Fig. 5 原刊图注](https://www.researchgate.net/figure/a-Captured-monochromatic-images-and-the-corresponding-restored-chromatic-result-From_fig5_392659815) · [Fig. 4 图版](https://i-blog.csdnimg.cn/direct/d7317e04228f4647843d3ebb56a4672c.jpeg) · [Fig. 5 图版](https://i-blog.csdnimg.cn/direct/1f922bd4d85841f18b02ff31f39f6a4d.jpeg)

本次仍只取得原刊首面与图注，Wiley 的正式 PDF 和 5.5 MB 补件直连返回 403。Europe PMC 精确 DOI 检索无记录。未取得 NA 原文、设计焦距、原始轴向 PSF、采样标定、逐频 MTF 表、逐谱点聚焦效率及其焦圈和分母。[Wiley 补件与数据可用性](https://onlinelibrary.wiley.com/doi/abs/10.1002/lpor.202500460) · [Europe PMC 精确 DOI](https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI%3A10.1002%2Flpor.202500460&format=json)

## 2026-12-01 · 应用表中的三种测试

图注核对到 Fig. 3a/b/c 的投影参考、采集及对比度增强。图版每组左图为竖纹、右图为横纹。0.775 μm 是 G9E3 的标称单线宽，在应用表以三色共用的一项记录关联同组标靶。六项逐色结果保留采集或增强阶段。原图未列两个方向的对比度、分色极限或达到定量判据的处理列。[Fig. 3 原刊图注](https://www.researchgate.net/figure/Imaging-resolution-characterization-of-the-RGB-achromatic-metalens-at-wavelengths-of-a_fig3_392659815) · [图版](https://i-blog.csdnimg.cn/direct/044c8c228f604ae7abb56588816f0fe6.jpeg)

Fig. 2 的三条应用记录分别指向 633、550、488 nm 的实物记录，每条均有 x、y 两向实验 MTF 曲线。Fig. 5a 的笑脸另列采集和恢复两组，每组含红、绿、蓝、RGB 四行。Fig. 5b 是头显概念。公开证据尚缺可复算的 PSF、指定频率的 MTF、逐波长最佳焦位、恢复测试分数及实测头显视场。[Fig. 2 原刊图注](https://www.researchgate.net/figure/Focusing-performance-of-the-RGB-achromatic-metalens-on-the-focal-plane-at-wavelengths-of_fig2_392659815) · [Fig. 5 原刊图注](https://www.researchgate.net/figure/a-Captured-monochromatic-images-and-the-corresponding-restored-chromatic-result-From_fig5_392659815)

独立无头 Google Chrome 本次取得 Figs. 1–5 的转载 JPEG，分别为 188374、148536、90484、65939、103037 字节。逐列检查 Figs. 2–5 的面板，以公开索引中的原刊图注核实归属。Crossref 原刊摘要可读，Wiley PDF 和补件三种入口均返回 403。DataCite 关联 DOI 和 Zenodo 精确 DOI 检索各返回零条。作者的数据声明为按合理请求提供。[Wiley 补件与数据声明](https://onlinelibrary.wiley.com/doi/abs/10.1002/lpor.202500460)
