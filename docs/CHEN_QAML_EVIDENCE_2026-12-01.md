# Chen 2023 的相位延迟补偿与多色成像模拟

Qikai Chen、Yubin Gao、Sijie Pian 和 Yaoguang Ma，*Physical Review Letters* 131, 193801，2023-11-07 在线发表。沿 Zhang 2025 的参考文献 19 找到该文。2026-12-01 查 Crossref 的 `message.is-referenced-by-count` 为 52，适用经典原作例外。作者摘要明确对有限高度单元实施相位延迟色散补偿，并以整片透镜模拟验证。[期刊摘要](https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.131.193801) · [共同作者的论文页面](https://hzzg0727.github.io/publication/2023-11-07) · [Crossref](https://api.crossref.org/works/10.1103/PhysRevLett.131.193801)

## 模型和实际验证范围

设计口径 2 mm，NA 0.55，评估范围 400–1500 nm。相位延迟经周期延拓，使多条等角频率间隔谱线得到相位补偿。课题组还讨论各设计频率附近有限的子带。下图 b、c 可见线间的焦位偏离与效率下降，缺少满足给定容差的连续带宽。库中按一个离散设计模型登记。成像、焦场和效率均为作者模拟。遥感及医学检测是用途展望。[课题组署名与方法](https://www.najing.cn/News_detail/41.html) · [同文可读版](https://www.surisetech.com/tu-po-dai-kuan-he-chi-cun-xian-zhi-de-gao-xing/)

| 课题组供稿的图号 | 直接可核内容 | 数值边界 |
| --- | --- | --- |
| 5a | 纵向场横轴 Z、纵轴 X，均为 μm。8 行 × 3 列的波长标签按行依次为 400、413、427；442、458、476；495、515、537；561、587、616；648、683、723；767、817、873；939、1015、1104；1211、1340、1500 nm。 | 保留图印波长；原始场阵列、各色峰位及相对同一参考面的残差待补。 |
| 5b、c | b 为焦距（mm），c 为聚焦效率。横轴刻度约为 400–1600，两幅图的波长轴却印作 λ(μm)；c 的无量纲效率轴还带有单位误植。 | 对照摘要与 a 的 nm 标签，保留图轴原貌。逐色焦距与效率无原表。供稿正文只就设计频率报告平均效率 65% 以上，未明确焦圈、分母和平均权重。 |
| 5e | 三幅模拟校徽分别对应 Solar、LED、Comb。下排曲线给出空间频率（mm⁻¹）与 MTF，在 500 mm⁻¹ 的竖虚线处明确印有 0.67、0.64、0.70。黑线为衍射极限参照。 | 三个原图标注各自挂到其照明配置。场点、弧矢／切向、评价像面、光谱离散权重及归一化算法待核。左图放大框的 1.1 μm 为图案标注，未作仪器分辨率或验收门槛。 |

可读版性能图是 1667 × 1109 PNG，SHA256 为 `bf64effababb6c87f36c9db9a025a7e785a065b4d05ae3d92282bcd0fd5dd275`。与另一公开版 Fig. 3 的 865 × 576 JPEG 对照，波长和 MTF 标注相符，后者 SHA256 为 `b6ee41bdf3569a7b4b8122b05815a13b66568eb7833911b7b140c495570f7cac`。上述 Fig. 5 指课题组供稿版本，原刊排版的图号仍待核。本批直接核对可读原图，没有对散点或曲线作数字化估读。[课题组图版](https://www.surisetech.com/wp-content/uploads/2024/03/tu-po-dai-kuan-he-chi-cun-xian-zhi-de-gao-xing-12.png) · [另一公开图版](https://imagepphcloud.thepaper.cn/pph/image/281/373/980.jpg)

## 版本和资料缺口

原刊页与补件入口本机出现访问校验，公开期刊页面可读摘要；补件下载入口未取得正文。OpenAlex 列出 DOI 与 PubMed，没有列出全文 PDF。共同作者主页载有摘要，站点的三个示例 PDF 与此文无关。作者另有专利 CN116953923A，实施例 1 的 Fig. 9 和说明书写有 1.51 mm 的设计焦距，谱点列表包含 475、494、514 nm；课题组论文图版对应的标签为 476、495、515 nm。建库时逐项保留论文图版的标签，专利焦距与谱表未转录到此论文。模拟最佳焦位、效率原表、PSF 与整条 MTF 数组仍待公开数据。[APS 补件入口](https://journals.aps.org/prl/supplemental/10.1103/PhysRevLett.131.193801) · [OpenAlex](https://openalex.org/W4388456234) · [专利说明书原件](https://patentimages.storage.googleapis.com/00/bc/65/45a0b7247fcd39/CN116953923A.pdf)

逐篇用途表列出两项模拟与两项展望。应用需求表中的聚焦任务按图版展开 24 条谱线，设计谱线的效率范围挂在汇总行；相机成像任务在相同空间频率下并列三种光谱，没有给应用设置最低 MTF。[聚焦任务](https://selinlee.github.io/lens-evidence-atlas/requirements-beam.html#comb-line-focus-axial) · [照明与 MTF](https://selinlee.github.io/lens-evidence-atlas/requirements-camera.html#visible-swir-target-illumination-mtf)
