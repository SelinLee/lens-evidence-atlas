# 2026-11-30 折超混合镜的实测消色差筛查

先按现库 DOI、待办及原著索引去重。复核 Zhao 2026 的正文入口和 65 条引文，沿第 54 条追到一项近期可见光 AR 研究。本轮两项均保留候选，逐谱点光学校正依据须由正式图表或作者原始实验材料核实。

| 候选及来源 | 纳入理由与当前证据 | 后续核验 |
| --- | --- | --- |
| Zhao 等，*Photonics Research*，2026-09-30，DOI `10.1364/PRJ.609697` | 期刊 2025 年 3 月中科院物理与天体物理大类一区。正式摘要给一折射镜、两超表面、8–12 μm，50° 视场和 14.12 mm 入瞳到传感器间距，报告物距 0.2 m 的 USAF 分辨力 2 lp/mm。题名明确消色差并使用波前重建。[正式题录与作者摘要](https://api.crossref.org/works/10.1364/PRJ.609697) · [分区](https://www.ablesci.com/journal/detail?id=DMAGeD) | Optica 原刊摘要页和 `viewmedia` 请求均落至验证码，中文合作入口拒绝正文。OpenAlex 为 closed，Europe PMC 精确 DOI 和 DataCite DOI 关联各 0，核公开 ORCID 记录未定位附件。需取得正式 p.4456 起实验与原始像，确认透镜光学校正、实测波长、固定评价面和处理阶段。与 2025 年另篇 `10.3788/IRLA20250393` 题名近似，作者、DOI 和系统参数分别核对。[原刊卷期](https://opg.optica.org/prj/issue.cfm?issue=10&volume=14) · [OpenAlex](https://api.openalex.org/works/W7202249614) |
| Qikai Chen 等，*ACS Photonics*，2024-09-06，DOI `10.1021/acsphotonics.4c00989` | Zhao 第 54 条引文，期刊 2025 年 3 月中科院物理与天体物理大类一区。作者摘要给 3.2 mm 入瞳、整组长度 <7.7 mm、30° 范围内畸变 <2%，并说明计算增强。正式补件目录列 Fig. S1 折射非球面与超表面的相反色散，S3 理想 MTF 和畸变，S4–S5 PSF 和 MTF，S10 滤片对照消色差实验，S11 实拍与 PSF 模拟比较，S14 计算增强。[原刊](https://pubs.acs.org/doi/10.1021/acsphotonics.4c00989) · [分区](https://topj.lib.whu.edu.cn/show.asp?cat=sci&id=13654) | 已核补件 DOI `.s001` 隶属同论文。Figshare `26954985` v1，文件 `49048413`，`ph4c00989_si_001.pdf`，11 页、1,883,377 字节，登记 MD5 `c45493a5baa6667823c6279e4fc62c53`。文件登记可读，正式正文、下载、预览和缩略图请求均为 403，Zenodo DOI 搜索 0，OpenAlex 为 closed。优先取 S10 实验图，核滤片中心和带宽、同面比较、波长间焦位和处理前是否光学校正，厘清 S4–S5 的方向、场点和证据性质。[补件 DOI 登记](https://api.crossref.org/works/10.1021/acsphotonics.4c00989.s001) · [Figshare 文件登记](https://widgets.figshare.com/public/articles/26954985/versions/1/files) |

另核 Zhao 引文附近的 Huang 2025 `10.1109/JLT.2024.3519381` 有 5 mm 红外实拍，200 μm 条目属于仿真。2025 年 3 月中科院工程技术大类二区，2026-11-30 Crossref 与 OpenAlex 均 19 次。Chen 2026 `10.1002/nap2.70228` 与 Zhao 有合著关系，核到的可见光 4.584 mm 口径及相对焦移小于 0.3% 来自模拟。两者留在检索记录。[Huang Crossref](https://api.crossref.org/works/10.1109/JLT.2024.3519381) · [Huang 分区](https://www.ais.cn/journal/database/4727) · [Chen 原刊 PDF](https://onlinelibrary.wiley.com/doi/pdfdirect/10.1002/nap2.70228)

## 作者目录与新近可见光检索复查

Qikai Chen 2024。第一作者 ORCID 的正式条目 171070862、通讯作者马耀光的浙江大学 Publications 条目均返回 200，逐项链接只指向 `10.1021/acsphotonics.4c00989`。截图式 Figshare 预览仍未取到正文。尝试正式 ACS 文章路径、旧版 SI PDF、Figshare 公集合下载返回 403，公开文件登记依旧可查。需取得 Fig. S10 实验图和滤片带宽、评价面及计算处理条件，再判断准入。[浙江大学作者目录](https://person.zju.edu.cn/en/myg) · [第一作者 ORCID 原条目](https://pub.orcid.org/v3.0/0009-0001-2630-2926/work/171070862) · [原刊补件目录](https://pubs.acs.org/doi/10.1021/acsphotonics.4c00989?goto=supporting-info)

| 新核线索 | 原始证据与当前处理 |
| --- | --- |
| Zhengyang Wang 2026，`10.3788/COL202624.013603` | 中国激光杂志社正式 PDF p.1 标 2025-11-28 在线，2026 年 1 月卷期，2025 年 3 月分区物理与天体物理大类二区。正式 pp.4–5 Fig. 5 明标 488／532／633 nm、50.25 × 50.25 μm、NA 0.7 的 FDTD 模拟。Fig. 6 的 92.602° 是同设计模拟结果。Appendix A 是工艺路线，本轮未见样片光学实测。2026-11-30 Crossref、OpenAlex 各 2 次。留检索。[原刊 PDF](https://www.researching.cn/ArticlePdf/m00005/2026/24/1/013603.pdf) · [2025 版大类分区](https://www.fabiao.com.cn/sci/16717694/) · [Crossref](https://api.crossref.org/works/10.3788/COL202624.013603) · [OpenAlex](https://api.openalex.org/works/https://doi.org/10.3788/COL202624.013603) |
| Chen 2023，`10.1103/PhysRevLett.131.193801` | 原刊 2023-11-07，2026-11-30 Crossref 52、OpenAlex 59 次。摘要明确 2 mm、NA 0.55、400–1500 nm 的演示是模拟，提供相位延迟扩展理论。暂存经典机理线索，样片和轴扫证据未核到。[APS 原作](https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.131.193801) · [Crossref](https://api.crossref.org/works/10.1103/PhysRevLett.131.193801) · [OpenAlex](https://api.openalex.org/works/https://doi.org/10.1103/PhysRevLett.131.193801) |
| RGB 波导集成，`10.1364/OE.589874` | 正式作者摘要将 32.53 μm 平均焦距和 2.78% 变化归为模拟。2026-11-30 两库各 1 次，尚无实测焦位或同面证据，保留为设计线索。[作者正式摘要](https://api.crossref.org/works/10.1364/OE.589874) · [OpenAlex](https://api.openalex.org/works/https://doi.org/10.1364/OE.589874) |
