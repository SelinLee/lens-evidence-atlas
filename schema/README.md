# 数据契约

`entity.schema.json` 是编辑器可用的基本结构契约。跨文件引用、排序依据、同条件比较、最佳声明限制由 `scripts/catalog.mjs` 的语义校验实现，并由反例测试覆盖。运行 `npm run validate` 与 `npm test`；JSON Schema本身不证明科学结论。

本轮核验基准的每个 `parameters[]` 必须有 `evidence: {source_id, location}`，且来源属于该记录。`corpus_best` 需有唯一的 `cohort_record_ids`、`comparison_keys` 与 `comparison_protocol`；候选必须同应用，并有完整一致的 `comparison_conditions`。这些字段只承载审核协议，不自动生成数值排行榜。

本库最优的 `comparison_keys` 还必须包含指标的全部 `required_conditions`，填写 `as_of`、`checked_on`、`selected_record_id`、`comparison_parameter_name`。每个候选对应参数需有匹配 `metric_id` 与定位来源；展示值必须等于选中记录参数值。上述检查不自动证明候选数值的科学可比性或最大/最小关系。

可选的参数 `metric_id` 一旦提供，必须指向本记录所属应用已列出的有效指标；即使不是 `corpus_best` 的候选也要校验。

## 设备与文献器件矩阵

`data/devices.json`的domains可扩展，并可声明name/category/row_unit；新文献器件沿用统一散点/表格/引用模板。研究行用evidence_type=study、study_id、measurement_scope，同一器件不同谱点用specimen_id关联，不计为独立研究。 超透镜证据底稿可用 `comparison_exclusion` 记录具体排除理由。带该字段的行保留逐值出处，从比较的样本选择、散点、数据表和 CSV 中排除。 超透镜比较必须逐行标注 `achromatic_type`，取值为 `continuous`（连续校正波段）或 `discrete`（至少三个设计波长共焦）。分类依据为配置及原作校正范围。同一实物的单波长测量可以随其配置归类。归档行只填写排除理由。

数值指标的可选 `axis_bounds` 指定散点图自动留白的下限 `min` 和上限 `max`。例如器件口径的下限为 0，百分比聚焦效率的范围为 0–100。上下限仅约束留白，原始数值始终计入坐标范围。带符号畸变、位移与 dB 信噪比按实际范围展示。

研究每格必须有source、location、note、basis；basis区分reported_configuration、measured、model、derived_from_measurement、reconstruction、unresolved（原文待消歧）。实测PSF计算、模拟MTF与实验重建PSNR不能都标为measured。`value=null`配display可保留原文界限、冲突或曲线入口，不参加坐标绘制。均值可保存statistic=mean及uncertainty={type:SD,value,n}，原文±与样本量须保留；SD不是CI。语义校验由scripts/devices.mjs执行，不替代科学复核。

由同一测量行的作者透过率和透过功率归一聚焦效率换算口径内入射功率归一效率时，`efficiency_at_lambda_pct` 使用 `basis: derived_from_measurement`、`calculation_origin: atlas`、`statistic: product_of_measured_power_ratios`、`denominator: incident_through_aperture`、`approximate: true`。保留 `input_metrics`、`input_values_pct`、`rounding_decimals` 及公式，需绑定同一实测波长和效率协议；原有两项作者比值保留原分母。

同一格可用sourceIds列多个原始来源，必须包含主source且各ID有效；统一界面须将这些ID全部映射并显示，不能只保留首项。efficiency_at_lambda_pct须有efficiency_lambda_nm及efficiency_protocol；efficiency_band_mean_pct须有工作波段、statistic=band_mean及协议。两类百分数都不能混成单元转换效率、最大效率或不明分母的统一排名。approximate=true的坐标保留“约”字。

作者只对测试谱点报告平均效率时，可在`efficiency_band_mean_pct`保留`sampling: measured_wavelength_subset`、`sample_wavelengths_nm`、`sample_unit: wavelength`和作者计算归属；`display`/`note`必须明确“谱点平均，非连续全谱积分”。工作波段仍是设计/声明范围，不自动成为平均积分区间；`replicates_per_wavelength`属于效率协议，与波长数、物理样本数、跨波长均值误差分开。没有原始逐点值时不反推均值或误差棒，不把每λ的n/CI复制给汇总均值。

手机MTF50的frequency_status区分author_scale_unverified（原表输出、标尺未核）与author_stated_unit（原文单位明确、方法仍可能缺失）。前者只允许在mtf50_app_reported/mtf50_imatest_reported，frequency_unit=author_scale，不能流入sfr或mtf50_cpp。后者的mtf50_cpp须明确frequency_unit=cycles/pixel；均须mtf_protocol保存边界。原表数字本身可追溯不代表已校准物理频率；多个软件处理同组图像不算独立研究。

原文方向明确的实测PSF宽度可用`fwhm_x_um`/`fwhm_y_um`，与未区分方向的`fwhm_um`分开；有限数值须为正、保留测量波长及`basis: measured`。XR对角FOV用`dfov`，不借给水平/垂直/方向未明列。原型SLM频率、CGH帧数与系统刷新率/延迟不互填；RGB离散测量不填写连续带宽。

XR 域可使用 `wavelength_nm`、`diameter_um`、`design_focal_um`、`na`、`fwhm_x_um`、`psf_protocol`、`mtf_curve` 保存独立目镜光学表征，而非整机显示性能。对于作者由裸目镜实测PSF计算的线频曲线（`mtf_kind: measured_eyepiece_psf_curve`），要求 `derived_from_measurement`、authors、`bare_eyepiece_optical_psf`、cycles/mm、正常入射、自己的逐色焦面、对应波长实测x向半高全宽及未知归一化/方向/原始数据明确记录；不转填整机CPD、截止频率或指定频率MTF。只列名义焦距的器件不记为轴扫实测。三色离散共轭补偿显示系统可以作为XR研究，不能凭此将裸镜归消色差矩阵；同文裸镜和完整系统分配置。

`rgb_radial_psf_fwhm_um` 保存白光相机 R/G/B 通道的实测径向 PSF 宽度。保留 `color_channel`、`direction: radial`、`spectral_sampling: rgb_camera_channel` 和带同一通道与评价面的 `psf_protocol`。通道中心未给时，`wavelength_nm.value` 留空。`restored_angular_resolution_lp_mrad` 保存作者由重建图读出的标靶角频率，使用 `basis: reconstruction`、`calculation_origin: authors` 和 `frequency_unit: lp/mrad`。标靶及重建步骤在同一行的协议里对应。原文折合像方 lp/mm 如有给出可保留在该格说明。

来源的可选字段 `publication_source` 指向同一来源目录内的主文 ID。补充材料、作者数据和更正仍各保留原链接和定位，页面按主文统一编号。`visible_light_use` 用于已有原始记录明确描述可见光用途、但没有独立数值波长字段的旧样本。波长筛选优先采用逐点测量，其次判断工作波段是否与 380–780 nm 交叠。

文献题录在 `data/bibliography.json` 中按小写 DOI 共用，无 DOI 的学位论文按机构永久链接收录。`authors`、`title`、`venue`、`short`、`year` 来自出版方登记或原始存档，`volume` 和 `locator` 保存卷号、完整页段或文章号。按 LSA 期刊文献格式，五位及以下作者全列，六位及以上写首位加 et al.。同刊同年的不同论文在图中加首页或文章号。会议、预印本和学位论文使用实际发表或存档信息。[LSA 作者指南，第 4 页](https://www.nature.com/documents/Guide_for_Authors_LSA_updated_in_2026-1-15.pdf)

研究格可附可选的 `data_availability` 核查元数据。`status: curves_only` 表示在所列范围内只核到曲线，`author_numeric_mtf`、`raw_psf`、`independently_recomputed_mtf` 为 `null`，不表示作者没有这些数据。实际波长/方向/单位与缺失的场点、归一化及采样尺度分别保留，`search_log` 指向有日期和覆盖边界的核查记录。可展示的结论仍写入该格 `note`/`location`，数据获取声明的主文加入 `sourceIds`；元数据不直接生成数值坐标。作者由实测PSF计算与本库复算不能混称。

`focus_variation_um`保存作者报告的跨波长非负焦距变化幅度，与逐波长`measured_focal_um`分开。须有`focus_variation_protocol`、实际`sample_wavelengths_nm`及`statistic`：`author_reported_band_variation`仅表示作者所称variation，不能自动改称已复核的峰峰值；`maximum_pairwise_difference`表示作者明确的谱点最大互差。当前两种均为`basis: derived_from_measurement`、`calculation_origin: authors`；本库从作者正文给出的实测焦距上下限计算宽度时，使用 `calculation_origin: atlas`、`statistic: range_width_from_reported_bounds` 和 `author_reported_focal_bounds_um`。此行保留原印字范围和计算式，逐波长焦距仍留空。用同配置已报告逐谱点位置计算跨度时，使用 `statistic: measured_axial_peak_span`（轴向峰）或 `measured_focal_position_span`（作者报告焦位）。以 `measurement_record_ids` 绑定各实际谱点，有限共轭时指定 `input_metric: measured_image_distance_um` 和 `formula: max(z) - min(z)`。参考、轴向采样和缺失定义写入协议，约值保留`approximate`与`display`。汇总行不同时填写数值型`wavelength_nm`，不由百分数倒推绝对焦距或任意分派到一个波长。

两谱点差值可以用 `statistic: paired_measured_axial_peak_difference` 保存。使用 `basis: derived_from_measurement`、`calculation_origin: atlas`、`formula: abs(f_2 - f_1)`、实际样本波长和同器件的两条 `measurement_record_ids`。原始行须为实测轴向强度峰位。不同照明带宽、偏振和测量不确定度写入协议。两点差值只描述这两个条件。 本库复算多谱点的实测峰峰焦差时，使用 `statistic: measured_axial_peak_span` 与 `formula: max(f) - min(f)`。按相同顺序提供实际波长与同器件的实测峰位记录。

可见光用途明确而仅有离散谱点汇总的研究器件可设`visible_light_use: true`，无需捏造连续工作波段或一个数值波长；实际单谱点波长已知时仍优先按其筛选。该规则同时适用于文献器件与旧记录。

`focus_error_um`/`focus_error_pct`保存作者定义未完全明确的focal length error汇总，须有`focus_error_protocol`、实际`sample_wavelengths_nm`、`statistic: author_reported_focal_error`、作者实测计算性质和`reference_wavelength_nm`（未知显式null）。作者明确报告单谱点相对设计焦距或设计焦面的误差幅值时，实测谱点行可用 `statistic: author_reported_single_wavelength_error`、单成员 `sample_wavelengths_nm`、`reference_kind` 和 `reference_plane_um`。名义焦距只有约值时注明其近似性，差值方向未报时保持未知。汇总及单点误差均不代替最大互差或绝对实测焦位。`thickness_um`表示完整堆叠厚度，和`height_nm`分开。

设备材料可用`catalog_source`复用目录材料ID，跨域同论文不产生重复主文或SI。完整校验/构建同时检查别名目标、DOI与主文/SI归属；页面模型也拒绝不匹配。`sample_set_id`区分同结构配置的样品队列/选定单镜；单格`sample_size`和`statistic`保留原文n与均值，未知误差不补SD。

`operation_efficiency_at_lambda_pct`和`operation_efficiency_band_mean_pct`保留作者Operation效率，必须有独立`operation_efficiency_protocol`，分别绑定实际波长或工作范围/带内统计；不能混入聚焦效率字段。`reported_error: {type: SD | SE | not_specified, value, sample_size: null | n}`允许作者报告±但未给n的情形，未知n显式null、误差非负。SE 支持作者明确报告的拟合标准误，采样数不明时保留 null。定义不明使用 not_specified。`display`保留原文±和约值，散点读数也显示该±。旧`uncertainty`的已知n/SD规则保持。

`focus_variation_pct`保存作者实测焦点的百分比variation，沿用`focus_variation_um`的实际谱点、协议、作者计算与汇总约束；另保留`denominator`和`reference_wavelength_nm`/`reference_focal_um`（未知显式null）。`denominator: not_defined`不允许解释成已知分母；不能由百分数倒算μm、把作者中心焦点复制为各波长精确焦距，或和RMS/最大互差直接混用。原作冲突参数使用null+display/note保存，不选择一个值打点。

`measured_focal_band_mean_um`仅保存作者明确给出的同器件跨实测波长平均焦距，须为正数、`basis: derived_from_measurement`、`calculation_origin: authors`、`statistic: author_reported_spectral_mean`，并有至少两个不同的实际`sample_wavelengths_nm`、`reference_plane`、`aggregation_note`及`psf_protocol`。若原文明确报告作者平均实测焦距和工作范围，但实际谱点清单未能核实，允许 `sample_wavelengths_nm: null`、`spectral_sample_scope: author_reported_range_only`，须有正值工作波段上下限；在说明中保留谱点缺口，不把端点当成已核的实际采样。未知参考原点、谱权重、重复数和不确定度须在说明中保留；汇总行不绑定一个数值波长，不将均值复制为逐波长`measured_focal_um`或设计焦距。DOF公共区与DOF误差条不是残余焦移或统计SD/CI，不据区间宽度生成色差数值。

`focal_spectral_sd_um`是作者跨实测波长的焦距光谱SD，非逐点±不确定度、重复样品SD或DOF。要求非负、`basis: derived_from_measurement`、`calculation_origin: authors`、`statistic: spectral_standard_deviation`、`sample_unit: wavelength`、至少两个实际谱点及`focus_variation_protocol`；只在无单值波长的汇总行填写。`ddof`为0/1或未知null，`measurement_repeat_count`为实际重复数或未知null；不把谱点数量充当实物重复n，不用通用`uncertainty`把它附到每个焦距。

`reported_focal_band_center_um` 保存作者只报告工作带内“焦距 ± 数值”、没有把中心定义为均值且没有解释误差的原文；要求 measured、author_reported_band_value_with_unspecified_error、reported_error.type=not_specified、sample_size=null、无单波长、有效工作范围、sample_wavelengths_nm=null、author_reported_range_only 及 psf_protocol。不把中心值当光谱均值或逐色实测，不把±当残余焦差或 SD。


`axial_focus_offset_um`是本库由作者实测f减去明确固定像面`reference_plane_um`算出的有符号焦差，`basis: derived_from_measurement`、`calculation_origin: atlas`，`formula: measured_focal_um - reference_plane_um`。要求本行实际波长/实测f、`reference_plane_description`、`psf_protocol`及精确来源位置；该固定面类型的`reference_wavelength_nm`显式null。验证数值与输入差一致，允许正、负和真实零；不默认选择设计f，不称作者原始焦移表或PSF/MTF复算。版本只核到作者稿的输入须在display/note保留版本，原作者量与本库计算分别标明。

有限共轭设计像距与实测聚焦位置使用 `design_image_distance_um`、`measured_image_distance_um`。两者均保留 `object_conjugate: finite` 和与 `psf_protocol.reference_plane` 相同的参考面。实测像距绑定实际谱点，近轴焦距各自保留。用这两种像距计算单波长的有符号残差时，在 `axial_focus_offset_um` 指定 `input_metric: measured_image_distance_um`，计算 `measured_image_distance_um - reference_plane_um`。`reference_plane_um` 默认须等于该行的设计像距。若原文以标称设计焦距作同一轴坐标中的固定参照，标 `reference_metric: design_focal_um` 并具体定位参考线。此时有限共轭设计像距仍按原文证据填写。

`diffraction_limited_reference_fwhm_um` 标记作者理想模型、相应实测或模拟波长及 `psf_protocol`。理想模型可为 Airy 参考或理想相位掩模传播，切线方向未知可记录为 `unspecified`。实物与等 NA 缩比模型的宽度使用对应字段。

`atlas_airy_reference_fwhm_um` 仅存本库依据原文公式计算的理想圆瞳参考。要求 `basis=model`、`calculation_origin=atlas`、`reference_model=circular_pupil_airy_fwhm`、`evaluation_plane=ideal_focus_at_each_wavelength`。以本行的 `wavelength_nm`、`na` 核对记录的 `input_wavelength_nm` 和 `input_na`，按 0.514 × λ(nm) ÷ (1000 × NA) 计算，以 `decimal_places` 指示小数位。保留原作公式、波长和孔径位置。实测共面 PSF 的 `fwhm_um` 需要独立测量依据，第一暗环、设计焦移和宽度变化不得由该值替代。

当同篇有多种制程而定量表征归属未明确时，可用`configuration_role: unassigned_measurement_set`保留该测量配置，`candidate_specimen_ids`列至少两个同study中存在且不同的候选结构配置。样本名和`measurement_scope`须明确待核且非额外独立实物；不能仅据共同几何/定性成像就将整组PSF/效率复制给每个候选。

`incident_power_uw`与`focused_power_uw`保存原表的μW光功率，须有实际波长、`basis: measured`、`quantity: optical_power`、`original_unit: μW`和`efficiency_protocol`，非负且保留原列头/数值精度。原列名写intensity但单位为μW时按功率量纲说明，不当W/m²；未知积分焦圈/功率计/校准继续注明。作者由功率比给出的效率可为`derived_from_measurement`/`calculation_origin: authors`，与模拟百分数分开；本库只做舍入一致性检查时不覆盖作者值或创建新测量。

当作者明确提供圆形口径的几何设计式及D/NA，而未印出数值设计f时，可在`design_focal_um`标`basis: model`、`calculation_origin: atlas`、`calculation_method: circular_aperture_na_relation`，保留`formula: diameter_um / (2 * tan(asin(na)))`、与本行一致的`inputs`、`rounding_increment_um: 0.01`和`approximate: true`。该方法要求D>0、0<NA<1，并核对0.01μm舍入结果；display明确本库按作者式计算，不能称作者原始实测、复制到`measured_focal_um`或默认与轴向z相减。其他历史设计计算仍按各自方法和证据保留。`value:null`的焦移界限可附`bound`及实际谱点，但不把界限3μm当精确数值打点；效率区间也不自动生成逐λ或均值。

`aoi_deg`是入射光相对光轴的测量角度，不是FOV；须有`angle_reference: incident_beam_to_optical_axis`、`azimuth_deg`（未知null）及`psf_protocol`说明光路/焦面。固定传感器面PSF不代表该波长最佳焦距，轴向扫描步长不替代横向物方标尺。不同光源/继像条件可在同一结构配置中分测量行，不虚增物理样品。

`simulated_incidence_deg` 为模型入射波矢到光轴的夹角大小（0–90°），用 `basis: model`，注明 `angle_reference: incident_wavevector_to_optical_axis`。模型的应用与散点保留模拟性质。

`simulated_back_focal_deviation_um` 为作者报告的多个模型谱点间后焦距偏差。保留 `calculation_origin: authors`、`statistic: author_reported_deviation`、`sample_wavelengths_nm`、轴向原点、峰位定义及适用场角；定义不详时保留原述和约值。逐色实测焦移、模拟有效焦距另用各自指标。

`system_contrast_protocol`区分作者称MTF contrast的USAF线对Michelson对比度与PSF-FFT/严格正弦MTF。`metric_kind: usaf_michelson_linepair_contrast`、`direction_aggregation`（horizontal/vertical/mean_of_horizontal_vertical）、`frequency_unit: lp/mm`、`field_point`（未知null）、实际谱点和`processing_stage`必须保留；captured标作者`derived_from_measurement`、deconvolved标`reconstruction`，不能互换或把横纵平均改成独立S/T。多谱点汇总不绑定一个数值波长。MTF低于0.01的阈值不是频率测量值，中心像素/传感器圆域总计数也不混入聚焦功率效率。

`simulated_focal_um`保存作者模拟轴向焦位，正值、`basis: model`、`calculation_origin: authors`和`psf_protocol`。轴向峰强度取焦用`position_definition: axial_intensity_maximum`及明确模型谱点（`wavelength_nm`也为`model`）。作者逐谱点报告轴扫焦位且峰值判据未给时，用 `author_reported_axial_scan`，保留模拟波长和轴扫参考。原表报告模型焦位但取焦细节和实际网格波长待核时，可用`author_reported_unspecified`及`model_wavelength_status: author_nominal_design_only`，`wavelength_nm.value`留空并保留`psf_protocol.nominal_design_wavelength_nm`。同一行的数值型模拟和实测焦位互斥。报告的模型焦位、设计f、实测焦位和本库复算各自溯源。

实测轴向最小横向FWHM取焦用`measured_focal_um`、`position_definition: minimum_transverse_fwhm`、`basis: derived_from_measurement`及作者计算，绑定实测谱点与`psf_protocol`。轴位、区间宽度和示例剖面采集面的来源分开。`cylindrical_aperture_width_um`保存柱面光学器件具有光焦度方向的横向尺度，圆形口径列按器件的原始定义填写。

`author_longest_focal_depth_um`保存作者以指定轴向强度阈值定义的最长焦深/位置，不是最佳焦点或轴向DOF宽度。要求正值、实际λ、`basis: derived_from_measurement`、作者计算、`statistic: author_longest_focal_depth`、`threshold_intensity_fraction`在(0,1]、`reference_origin`（未知null）及`psf_protocol`。不能把阈值位置差当残余焦移。

`depth_of_focus_um`保存作者按实测横向光束形状或其他明确判据给出的轴向区间宽度。记录实测λ、`dof_criterion`、作者实测计算和`psf_protocol`。`minimum_psf_fwhm_x_um`保存作者从近焦实测剖面中得到的最小x向半高全宽，记录`statistic`和`psf_protocol`。未知选面和光源继续留空。两者各自保留统计定义与采样范围。

`reported_axial_scan_focusing_efficiency_pct`保存作者在轴扫效率段报告的功率比，保留`statistic`、`denominator`、作者实测计算和与分母一致的`efficiency_protocol`。作者的轴向单位或参考面存疑时保留原轴和缺口。专项报告值与指定λ的单焦面效率、带均值及整套光路模型使用各自的字段。

`simulated_depth_of_focus_um`和`simulated_psf_fwhm_x_um`用于模型计算，标作者归属与`psf_protocol`，分别保留`dof_criterion`和x向的`statistic`。`simulated_focusing_efficiency_pct`保存作者模拟焦区对入射总功率的比值。`simulated_aperture_power_ratio_pct`保存同孔径面积内焦面与器件面积分之比，允许两种协议各以独立行保存。像面内焦区的强度积分占全像面积分的比例使用 `simulated_focal_fraction_of_image_plane_pct`，记录模型、焦区和像面分母。作者报告的带内平均透射效率使用 `simulated_mean_transmittance_pct`，注明波段或离散波长组、平均权重及缺失条件。百分数与`efficiency_protocol`的分母须一致。论文只称入射光能量时，保存 `incident_light_energy` 并记录具体计量光阑的缺口。

`simulated_fwhm_um` 保存作者模拟横向焦斑的 FWHM。作者直接给物理长度时使用 `basis: model` 和 `calculation_origin: authors`。作者用各色波长的倍数报告时，保留原始系数 `width_in_wavelengths`，按本行的模型波长乘系数并换算为 μm，标记 `calculation_origin: atlas` 并保留约值。方向或评价面原文未明时标 `direction: unspecified` 或 `evaluation_plane_um: null`。

`simulated_phase_strehl` 和 `simulated_psf_strehl` 保存作者的模拟 Strehl。前者从相位量化误差估算峰强衰减，后者将模拟与理想衍射剖面等积分归一后比较峰强。两者要求 0–1、`basis: model`、作者计算、模拟波长、理想模型和 `psf_protocol`。剖面的积分窗已知时保留，模型与实验各用对应指标。

`processed_psf_fwhm_um`与裸PSF宽度分列：正值、实际λ、`basis: reconstruction`、作者计算、`processing_stage: linear_intensity_subtraction`和非负系数；`psf_protocol`须绑定同系数与数值固定评价面。该行不能同时填写数值裸PSF FWHM。作者图内印字可录，负旁瓣/零点/归一化和未知拟合条件必须说明；不把处理后变窄当裸镜光学性能。

`image_snr_db`是作者图像SNR，和phone的snr、PSNR及ASNR不同字段。须`calculation_origin: authors`、`statistic: author_reported_image_snr`与`image_snr_protocol`的信号/噪声公式、`metric_kind: author_image_signal_background_ratio`、靶、ROI/噪声估计（未知null）。captured行用derived_from_measurement，linear_intensity_subtraction行用reconstruction并保留非负系数；单λ或明确白光照明与null波长必须绑定。作者只称背景fluctuation时不擅自补为SD/方差或把10log改成20log；重复数、曝光/增益、基线/通道配准与误差缺口写入协议。

作者报告了实验平均聚焦效率但未明确平均所用的频带时，在同一器件下单列汇总。数值使用 `efficiency_band_mean_pct`，注明 `averaging_band_status: unreported`、作者计算及实测来源。该行的波长与波段上下限留空，实验扫频和已确认的消色差带分别在协议或工作带记录中注明。

`reconstruction_depth_cm` 记录光场计算重聚焦的物方深度设置（cm）。边缘重建绑定 `lightfield_disparity_rendered_edge`、靶和实际物深。中央像素块重聚焦绑定 `lightfield_patch_refocusing`、对象、参考面与照明。装置图给出的目标至阵列距离使用 `object_distance_from_array_cm`，注明对象和阵列参考面。由实拍光场估算的物深使用 `estimated_scene_depth_cm`，注明 reconstruction、计算者、算法、对象、参考面及统计口径。各量独立溯源。测距误差需要同一目标同一时刻的独立真值。

`reconstructed_edge_peak_background_ratio` 是作者计算重建的无量纲最大边缘信号／背景比；要求 reconstruction、authors、author_reported_edge_peak_background_ratio、dimensionless、同一阶段/靶/深度/物深的 image_snr_protocol 和明确白光照明、未知单λ。不可混写为 dB SNR、PSNR、MTF 或裸镜测量。背景定义/ROI/曝光和重复数未知留空。


`efficiency_band_mean_pct`可保存作者明确写出的论文级未分派均值，用`aggregation_scope: publication_unassigned_devices`、作者由实测计算与`sampling`（未报告可写not_reported）。此时行须unassigned_measurement_set及有效器件候选，diameter_um/na/wavelength_nm均显式null，协议device_assignment=unassigned；不可将该均值复制到各口径或各λ。约值保留approximate/display；图示谱点与平均权重未知分别记录，不称已核连续谱积分。

`data_availability.status: no_mtf_in_checked_material`表示所列已读主文/SI只核到PSF/f/效率等图表，未报告MTF；与curves_only（已核MTF曲线）分开。无MTF轴就不填写频率单位/方向/数表；作者合理请求、搜索范围和原始PSF采样缺口继续保留。

`mtf_curve.mtf_kind: measured_psf_radial_average`用于作者由实测PSF计算的径向平均MTF。填写物方共轭、固定评价面、lp/mm及实际有独立MTF面板的谱点。某波长只有PSF面板时，`individual_curve_panel=false`，独立MTF面板列表为空。像方频率参考面、物方采样或零频归一化未知时分别留空。`reconstructed_slanted_edge`带重建性质和相机的RGB颜色通道。单值波长字段留空，通道中心有出处时另存为滤片配置。

`measured_psf_frequency_cross_section`保存作者按物理频率归一的实测PSF MTF横截面，要求实际波长、`frequency_unit: normalized_spatial_frequency`、归一基准`normalization_frequency_cycles_mm`和`psf_protocol`。方向和评价面待核时均留空。`simulated_psf_correlation_bandwidth_nm`单独保存作者以模拟PSF相关性定义的光谱带宽，要求`basis: model`、作者计算、参考波长、相关性阈限与比较条件。带宽或参考波长只在其自身字段呈现，实测谱点与实测工作带宽仍按实测证据保存。

`estimated_system_focal_efficiency_pct`、`estimated_detected_throughput_pct`和`spectrally_weighted_mtf_area_lpmm`保存作者完整光路的带内计算估计。须标明`basis: model`、作者计算与光路估算协议。面积保留空间频率积分的量纲 lp/mm。它们与逐λ实测效率、普通作者平均效率及MTF截止频率各用专用字段。图像PSNR、SSIM和LPIPS保留原采集或重建、参考图、配准与光度归一化及统计样本。

`signed_normalized_focal_error_pct` 保存作者根据同一实物波长扫描报告的单谱点有符号百分差。用实际照明波长、`basis: derived_from_measurement`、作者计算、`statistic: author_reported_signed_normalized_focal_error` 与原始列项名，关联 `focus_error_protocol` 和 `psf_protocol`。零值照录，参考波长和归一化分母未知时显式留空。工作簿的零点波长可在协议注明，绝对焦位、带内汇总和物理焦差各自使用对应字段。

`simulated_signed_normalized_focal_error_pct` 保存作者光学模型输出的单谱点有符号焦距百分差。建模波长、`psf_protocol`、`focus_error_protocol` 和数值格均用 `basis: model`。数值格标 `calculation_origin: authors`、原列名和与协议相同的 `reference_wavelength_nm`，未知参考面与归一化分母留空。模型的逐波长绝对轴位与百分差各用相应字段。

`optical_transmittance_pct`保存作者报告的总透射与入射参考值的百分比。口径内入射功率用 `incident_through_aperture`，作者明示为总入射光强积分时用 `incident_light_total_intensity` 并在协议中设置同一分母和实际已知的入射范围。`focusing_efficiency_transmitted_pct`保存焦区积分功率与总透过功率的百分比，分母为`transmitted_power`。两个字段均要求实测谱点、`basis: derived_from_measurement`、`calculation_origin: authors`及`efficiency_protocol`。焦区长度尺度和形状分别记录，半径或直径未明时保留缺口。

`polarization_isolation_ratio` 保存作者由实测焦区功率得到的无量纲偏振隔离比。保留 `unit: power_ratio`、作者计算、两个积分区域的定义及 `psf_protocol`。作者仅报告最大值时用 `statistic: author_reported_maximum`，在汇总行保存采样范围。具体波长、偏振和截向未给时留空。聚焦效率仍使用其入射或透射功率分母。

`resolved_test_line_width_um` 保存实拍标靶中作者辨认的对象侧线宽，附靶型、组/元素、采集通道、场点和对比阈值。共同阈值界限保留 `value=null`。

`imaging_object_distance_mm` 保存被摄物与指定光学参考位置的距离，标明被摄物及参考位置。`imaging_magnification_abs` 保存该实拍光路的横向放大率大小。成像图注中的物方与像方标尺可以复核倍率；传感器的有效采样尺度需独立标定。测焦用的照明针孔距离随该组焦位记录保存。

`axial_scan_step_um` 表示沿光轴采集相邻强度面的步长，注明扫描轴和采样装置。残余焦移的精度及逐色差值各自保留出处。空间交错子阵列有多个设计周期时，`lattice_period_nm` 应注明所属子阵列及设计色。

`lattice_period_nm` 记录纳米结构重复元胞的名义空间周期。样品独立测得的值、模型输入值和只给出论文总述的加工参数分别注明证据层级。波长字段需有照明或模拟谱点依据。

`test_pattern_frequency_lpmm` 保存作者注明的物方测试图案频率、靶型与组元，性质为测试配置。单色采集附本幅的波长，宽带采集附本幅的波段。原文独立报告的分辨限与条纹对比度使用各自字段。

`resolved_test_frequency_lpmm` 保存作者按物方条纹靶判读的最高可辨线对频率。附靶型、组元或其他定位、照明与处理阶段。仅报告固定组元的通过或未通过时，在条件中保留被测频率和判读结果，极限频率留空。MTF 截止和单色 MTF 曲线各用原有字段。

`simulated_axial_fwhm_um` 保存模型 z 向强度半高全宽。`simulated_relative_spherical_aberration_pct` 保存作者以名义像距为分母的比例原印字，附名义像距并与未归一化 z 宽度分列。两处印字换算有差异时保留原值及对读记录。

`system_slanted_edge_mtf` 保存作者由多色实拍斜边计算的无量纲MTF，和 `mtf_spatial_frequency_lpmm`、`mtf_curve` 的频率单位、处理阶段、方向及场点共同使用。全场平均和作者最大场点分开；数值角度未报告时写空。保留原始斜边、归一化、物像面频率和逐频表的缺口。

`spectral_mean_mtf10_cycles_mm` 保存作者以多波长实测 PSF 得到的平均 MTF 的 10% 阈值频率。使用 `basis: derived_from_measurement`、作者计算、离散光谱样本和 `threshold_fraction: 0.1`。须有固定评价面和 `mtf_curve.mtf_kind: from_measured_psf_spectral_mean`。正文的 cycles/mm 和曲线的 lp/mm 各保留原标。尚未取得方向、频率参考面、dB 换算与原始数据时逐项留空。

`diffraction_efficiency_mean_pct` 保存作者对波长与设备设定一并取平均的衍射效率。记录焦面和参照面各自的积分范围、功率分母及统计性质。计算来源为作者实测，统计用 `statistic: mean_across_wavelengths_and_settings`，平均值行的单波长留空。`aperture_width_um` 保存实物或模型孔径宽度，附形状、宽度定义及重叠光瞳的适用边界。圆孔直径继续使用 `diameter_um`。

`mirror_referenced_efficiency_max_pct` 保存作者报告的光谱扫描最大焦点强度比。用 `basis: derived_from_measurement`、作者计算和 `statistic: spectral_maximum`，在该格及 `efficiency_protocol` 同时记录 `denominator: metallic_mirror_reflected_intensity_same_pixel_size`。单波长留空，另保留峰值对应谱点及检测像素的可用性。普通入射功率归一效率有独立字段。

`reference_lens_efficiency_peak_pct` 保存作者报告的光谱最大焦区功率比。按实验方法记录样品交叉偏振、参考光路移除校正片并改用平行偏振器。聚焦效率格与 `efficiency_protocol` 使用同一分母 `uncorrected_refractive_lens_parallel_polarizers_power`。峰值归属单谱点待核时留空。偏振扫描的焦圈与分母随各自测量条件记录。

`secondary_axial_peak_um` 保存实测附加焦点的位置，和同一行的主焦位共用轴向参考面、实测波长和偏振条件。保留作者的约值、单位和峰位定义。两色各自落在同一标称面时，只有精确主焦测量才能量化残余焦移。

`simulated_geometric_rms_spot_radius_um` 保存由有效几何射线交点求得的 RMS 半径。标 `basis: model`、`statistic: rms_ray_intercept_radius`、作者输出或本库复算、模拟波长及 `evaluation_plane_um`。`psf_protocol` 保存几何追迹种类和同一评价面，并记录落点参考、采样网格和场点。半能量宽度、实测强度 PSF 和轴向焦距使用各自的字段。

作者只给出带内焦距变化及波长范围时，`focus_variation_um`、`focus_variation_pct` 可用 `spectral_sample_scope: author_reported_range_only`，逐点列表留空，须有同一行的上下波长和协议。不能用抽样曲线推定精确采样点并作为原始数据。

`effective_na_from_psf` 保存作者由焦斑推得的有效NA、公式与谱点，按原文保存汇总值。单波长的作者焦距误差用 `author_reported_single_wavelength_error` 与明确的设计面或设计焦距，波长须和行一致。界限用 `value=null` 保存。

`mtf_curve.mtf_kind: measured_psf_fft_normalized` 保存作者由实测PSF求得的、仅有归一化频率图的MTF。频率分母未核时保留 `normalization_frequency_cycles_mm: null`。未明确1D切线方向则填 `unspecified`，不生成绝对空间频率。模拟效率的分母未给时用 `author_denominator_unreported` 并附 `denominator_note`。

`reported_effective_focal_um` 和 `reported_effective_na` 保存作者在色散设计语境中报告的谱点有效值。注明波长、方法和设计参考，逐点实测焦位等待具有计量定位的证据。`author_reported_mtf_cutoff_lpmm` 保存作者直接声明的截止频率，保留阈值与频率标定缺口。由实测 PSF 派生的归一化 MTF 若缺少频率标定，曲线的 `normalization_frequency_cycles_mm` 仍留空。

`simulated_cpt_mean_pct` 保存跨带单元偏振转换模拟的作者均值。注明单元、波段、涂层、采样和分母，持续区分器件实测焦区效率。

`relative_fluorescence_collection_pct` 使用参考物镜收集到的荧光为分母，绑定 `efficiency_protocol` 中的物镜型号、NA、激发条件与积分范围。`fluorescence_collection_spectral_width_nm` 保存作者由测得荧光谱报告的带宽，未知谱宽判据和端点保留空值。两项属于宽谱采集，`wavelength_nm` 留空，并另存设计参考中心。

`system_lateral_psf_fwhm_um` 和 `system_axial_psf_fwhm_um` 保存作者从宽谱发光成像所求的 X／Z 半高全宽。`psf_protocol` 关联激发波长、收集滤光及扫描方式，`spectral_sampling` 使用 `broadband_emission`。逐波长字段留空，作者拟合依据与发光样品条件随表格保留。

`vortex_inner_fwhm_um` 保存实测环形光斑的内侧两个半高交点间距，绑定波长、偏振及同向 `psf_protocol`。`reverse_collection_efficiency_pct` 保存从样品侧送光后测得的收集功率比，绑定测量波长、镜后收集距离、参考物镜、功率分母及积分范围。环内半高宽度和反向收集功率比各用独立指标。

`imaging_feature_width_um` 保存有限尺寸样品在成像系统中的横截线宽度。`width_definition` 区分作者直报的 `fwhm` 与半高定义未明的 `author_fit_width`。记录拟合对象、截线方向、耗尽光条件和扫描步长。实测样品线宽和镜片焦斑 PSF 各有自己的测量记录。

实测数值在同文主文、补件或作者答复之间冲突时，可用 `alternative_reports` 保存至少两个不同原值及各自的 `source`、`location`、`basis` 和 `note`。主格用 `value: null`、`basis: unresolved`，`display` 保留原值和来源标签，引用列表绑定所有报告。散点仅纳入选定的数值格。

同文原作者专利中的实验可补充原刊材料，必须按原刊明确关联号及重复图证核实归属，来源标为作者专利并归同一 `publication_source`，不当作另篇期刊、正式补件或原始数表。若光学测量仅明确 NA、波长而未确认实物身份，不复制别的配置的口径或焦距；单设测量配置并说明身份待核。`mtf_kind: author_reported_directional_mtf_curve` 指正文称实测但算法未给的独立切向/弧矢曲线；用原物理频率单位和方向，未知计算、归一化及原数组留空，不创造截止频率或固定频率MTF点。若某一 FWHM 的对应波长存在原文冲突，保留图内印字及单位在 `display`/`original_value`，数值轴与波长数值保持空缺，清楚区分其他已确认谱点。

逐篇用途表的 `studies[study_id].needs[].source` 可填写同一研究下支持该用途的原始材料 ID，并在 `location` 给出具体位置。省略时沿用该论文主文。

应用需求数据可使用已有应用领域，或以同名 `category_id` 关联消色差论文用途分类。任务结果的 `study_id`、`record_id` 同时指向该来源所属论文的公开器件记录。可用 `record_domain` 指定该记录所在领域（如 `xr`），旧记录默认使用 `metalens`，原始补件和主文可共用一个文献编号。已有应用基准记录也可作为任务结果的目标。使用比较表中的具体记录和研究编号，并核对该记录与超透镜研究的主文归属。偏振子镜焦点强度消光比和串扰需注明波长、偏振对及实测或模型依据。整机 Stokes 平均相对误差需注明评价面、输入态和统计口径。

`simulated_secondary_axial_peak_um` 记录作者在同一模拟波长下另行辨认的轴向副焦点。该行同时记录模拟主焦点、波长和场分布方法，两个焦点使用同一位置坐标。跨波长轴向焦移另行取证。

`simulated_spectral_efficiency_mean_pct`、`simulated_spectral_efficiency_min_pct` 和 `simulated_spectral_efficiency_max_pct` 分别保存作者对一组模拟波长报告的聚焦效率均值、最小值、最大值。保留统计范围、可得的评估点数及积分区域和功率分母，逐波长行使用单点效率字段。

`broadband_focus_position_um` 记录宽谱照明下作者实测的整体焦点距指定参考面的轴向位置。填照明、宽谱条件、原始单位与取值方法，`psf_protocol.reference_plane` 与焦位的参考面相同。精确的单色峰位和色差需要分别取证。

`reported_chart_contrast` 保存作者在指定标靶频率报告的图像条纹对比度，关联同一行的 `resolved_test_frequency_lpmm`、靶型、展示图处理状态与数值取样阶段。如果作者只说明图像经盲去卷积，仍可将该图的可辨频率标为 `reconstruction`，并将独立对比度的取样阶段记为 `not_separately_reported`。单色衍射参照、原始图像的对比度及 MTF 各自需要相应依据。

图像校色的 `color_channel_ratio_factor` 记录作者对分子通道与参照通道强度比采用的无量纲调节系数。保留两个通道名、各自标称波长与处理阶段。宽带照片可有两项调节系数，拍摄波长、单色聚焦效率、配准误差及处理后色差保留各自的来源。

`simulated_max_focal_error_pct` 和 `simulated_max_focal_error_um` 记录作者模型在一组明确波长上相对于设计焦距的最大偏差。保留采样谱点、该镜的设计焦距和作者统计口径，百分数注明归一化分母。仅给严格长度上界时使用 `strict_upper_bound_um`、含不等式的 `display` 与空 `value`。逐谱点的有符号误差和实测焦移另行登记。

`spectral_focusing_channel_count` 记录给定配置为聚焦所设计的离散波长通道数。`focus_shift_ratio_to_control` 保留作者由实测比较所得的无量纲焦移比值、同文对照记录及两侧实际取样波长。作者报告的跨谱比值和逐波长绝对焦移分别存放。

`atlas_line_profile_fwhm_um` 单列本库从作者实测单剖面算出的宽度（μm），保留工作表与单元格、实测样点数、波长、方向、坐标标定、峰所在行、左右半高穿越相邻行与插值坐标。按已发表基线和样点峰值的一半做线性插值，宽度取两交点之差，保留四位小数。作者报告的 FWHM 留在其原有字段。

`fractional_wavelength_bandwidth_pct` 采用端点波长的算术中点作分母，记录原文的百分数与小数位数；同一记录保留工作波段的两个端点。逐通道照明自身的谱宽另存于 `illumination_bandwidth_nm`，残余焦差按焦位证据填写。

逐色最小几何 RMS 面保留固定参考面的模型全局坐标、偏移符号、有效射线数及最小化准则；同一模型的光轴参考和射线采样贯穿固定面与逐色面。峰峰差关联全部参与计算的波长及两个极值谱点。作者报告的 Airy 斑直径和理想衍射参照各用独立字段，保留取径定义与模型出处。

多色光学模拟的 MTF 单点使用 `simulated_polychromatic_mtf`，与同一行的空间频率、照明光谱及曲线说明关联。作者明确印出的标注可入数值列。原始数表、方向、像面或归一化方法未取得时，在对应条件中保留缺口。等角频率间隔的准消色差设计按离散谱线记录，其端点仅说明覆盖范围。

阵列安装工况可记录 `array_sensor_spacing_mm`（阵列与传感器间距）及 `subimage_extent_um`（作者标示的单个子图覆盖尺度）。视场和分辨线宽分别注明直接采集或重建阶段及光阑状态。图像 SNR 的背景噪声采用对应论文的定义。同一研究给出的传感器本底遮挡参照在协议中另存，实采帧的散点只连到其自身读数。

研究器件使用的标靶或附件可有独立的厂家规格。以 `basis: manufacturer_claim` 记录原厂材料实际印出的值。标靶物方频率保留型号、组元及论文确认该靶件的第二出处，进入 `test_pattern_frequency_lpmm`。实测可辨频率及 MTF 另需实验判据。应用结果的主出处仍指向该论文，选填 `supportingRefs` 可逐项附上独立原厂参数表或同篇其他图注，每个来源保留自己的位置。

`nominal_focus_setting_um` 用于可调光路的一档标称焦距。实测单谱点焦距和带内跨度存入各自的实测或复算字段。`object_plane_separation_mm` 描述两物平面沿轴向的间距，并在出处中保留两靶的布置和介质。物面间隔与切焦时间、像面偏移分别取证。

逐波长模拟焦位相对设计焦面的有符号差值使用 `simulated_focal_offset_from_design_um`。由本库取同一行作者的 `simulated_focal_um` 减去 `design_focal_um`，保留 `basis: model`、`calculation_origin: atlas`、`reference_focal_um`、算式及原始图文位置。

跨波长的模拟焦位极差可存入 `simulated_spectral_focus_span_um`。注明模型的焦位定义、波长列表、参与计算的记录，以及最大、最小值对应的记录。若按原表印字自行计算，使用 `basis: model` 和 `calculation_origin: atlas`。同一模型在指定开口的轴向强度分布位置分别用 `predicted_axial_intensity_position_um` 与 `simulated_axial_intensity_position_um` 保存公式预测与数值场计算，注明波长、开口和位置定义。实物与模型的照明直径均可用 `illuminated_aperture_diameter_um`，与图案尺寸分项列出。

`design_transverse_fwhm_lambda` 保存作者用相应波长倍数给出的横向焦斑 FWHM 设计目标，注明波长集合、设计面及判据出处。实测和模拟宽度用各自的字段；把波长倍数换算为 μm 时，保留原始系数、使用的波长、换算者及原文的误差口径。

模拟焦面横向位置使用 `simulated_focal_x_um`，以 μm 为单位保留有符号的 x 坐标、原点、观察面、模拟入射角和模型系列。`simulated_lateral_color_offset_um` 是同一器件、场点、模型系列和焦面中两个颜色的坐标差。保存参考谱点记录、参考波长及减法方向；原始横向位置和由其计算的色差分别可追溯。只有不同颜色分别调焦的结果时，固定面横向色差留空。

同一论文在不同应用中使用不同配置时，可在该 `needs[]` 条目指定同篇的 `record` 和 `metrics`。选择该用途后展示该配置及其实际读数；论文总览继续以文献级代表配置为主，并提供指向用途配置的链接。

`input_objective_abbe_um` 记录前置标靶投影物镜的理论分辨距离 λ/(2 NA)。须保留照明波长、输入物镜型号、物镜 NA 和计算者。波长用 nm 时除以 1000 得到 μm。该值用 `basis: model`，与接收端超透镜的设计 NA、焦斑宽度及实拍标靶的可辨线宽分列。

同一台架不同靶组的实拍按光源和靶组展开。作者合述的 RGB 可辨线宽用 `report_scope: shared_rgb_statement` 标明，`resolution_limit: false` 表示只验证了所给尺寸。组元按标尺和线宽推定时用 `target_element_origin: atlas` 并注明换算依据。混色实拍保留 `illumination.sample_wavelengths_nm`，没有独立判读时可辨线宽保持空值。

`psf_relay_objective_na` 是采集 PSF 的继像物镜 NA，与被测镜 `na` 分列。倍率和 NA 应与同一行 `psf_protocol` 的记录相符。`displayed_z_range_um` 仅表示图上纵向截面标注的坐标范围，不能取中点补焦距。`simulated_layer_offset_nm` 记录模拟中两层中心的横向距离，零为同心参考，禁止当作实测通道横向色差。按组给出的效率范围只在 `efficiency_protocol` 记录组员和原述，能对应到单镜及波长的效率才进入 `efficiency_at_lambda_pct`。
