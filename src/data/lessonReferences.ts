import { PRIMARY_SOURCES } from "./primarySources";

interface LessonReference {
  label: string;
  href: string;
}

const labourLeave = {
  label: "7578 sayılı Kanun, 4857 m.74 ve Ek m.2 değişikliği",
  href: PRIMARY_SOURCES.familyLeave.href,
};

const spirometry = {
  label: "ERS/ATS, solunum fonksiyon testlerini yorumlama standardı",
  href: PRIMARY_SOURCES.spirometry.href,
};

const adultAsthma = {
  label: "GINA 2026, erişkinde astım tanısı",
  href: "https://ginasthma.org/wp-content/uploads/2026/05/GINA-2026-Strategy-Report-WMS.pdf",
};

const hepatitisB = {
  label: "CDC, sağlık çalışanlarında mesleki hepatit B teması",
  href: PRIMARY_SOURCES.hbv.href,
};

const hepatitisC = {
  label: "CDC, sağlık çalışanlarında hepatit C teması ve test izlemi",
  href: "https://www.cdc.gov/hepatitis-c/hcp/infection-control/",
};

const firstAid = {
  label: "Avrupa Resüsitasyon Konseyi, 2025 ilkyardım kılavuzu",
  href: PRIMARY_SOURCES.firstAid.href,
};

const miningAmendments = {
  label: "33316 sayılı Resmî Gazete, maden ve işin durdurulması değişiklikleri, s. 1–3",
  href: PRIMARY_SOURCES.miningRevision.href,
};

const act = { label: "6331 sayılı Kanun, kapsam, korunma ve gözetim hükümleri", href: PRIMARY_SOURCES.act.href };

const riskReg = { label: "İş Sağlığı ve Güvenliği Risk Değerlendirmesi Yönetmeliği, m.6–12", href: PRIMARY_SOURCES.risk.href };

const physician = { label: "İşyeri Hekimi ve Diğer Sağlık Personeli Yönetmeliği, m.9 ve m.12", href: PRIMARY_SOURCES.physicianRules.href };

const ilo171 = { label: "ILO R171, sağlık gözetimi, rehabilitasyon ve işe dönüş", href: PRIMARY_SOURCES.ilo171.href };

const employment = { label: "4857 sayılı İş Kanunu, çalışma ve dinlenme süreleri", href: PRIMARY_SOURCES.labour.href };

const insurance = { label: "5510 sayılı Kanun, m.13–14, iş kazası ve meslek hastalığı", href: PRIMARY_SOURCES.insurance.href };

const sgkStats = { label: "SGK, iş kazası ve meslek hastalığı istatistik yıllıkları", href: "https://www.sgk.gov.tr/istatistik/yillik/fcd5e59b-6af9-4d90-a451-ee7500eb1cb4" };

const medicalGuide = { label: "ÇSGB, Meslek Hastalıkları ve İş ile İlgili Hastalıklar Tanı Rehberi", href: "https://www.csgb.gov.tr/Media/pyyn4ixy/meslek-hastal%C4%B1klar%C4%B1-ve-i%C5%9F-ile-ilgili-hastal%C4%B1klar-tan%C4%B1-rehberi.pdf" };

const asbestosNci = { label: "ABD Ulusal Kanser Enstitüsü, asbest ve kanser riski", href: PRIMARY_SOURCES.asbestos.href };

const oncology = { label: "Sağlık Bakanlığı, kemoterapi hizmetlerinde güvenli ilaç hazırlama", href: PRIMARY_SOURCES.occupationalOncology.href };

const dust = { label: "Tozla Mücadele Yönetmeliği, m.11–12 ve m.16", href: PRIMARY_SOURCES.dust.href };

const chemReg = { label: "Kimyasal Maddelerle Çalışmalarda Sağlık ve Güvenlik Önlemleri, 2023 değişikliği", href: PRIMARY_SOURCES.chemicalAmendment.href };

const epi = { label: "CDC, saha epidemiyolojisinde risk, karşılaştırma ve yorum", href: PRIMARY_SOURCES.epi.href };

const mental = { label: "DSÖ, işyerinde ruh sağlığı ve örgütsel müdahaleler", href: "https://www.who.int/publications/i/item/9789240053052" };

const promotion = { label: "CDC, işyerinde sağlığı geliştirme programının planlanması ve değerlendirilmesi", href: PRIMARY_SOURCES.promotion.href };

export const LESSON_REFERENCES: Partial<Record<string, readonly LessonReference[]>> = {
  "M01-T05": [
    PRIMARY_SOURCES.equipmentNotice2025,
    PRIMARY_SOURCES.sgkPrim2026,
    { label: "7538 sayılı Kanun, ÇASMER ve 6331 değişiklikleri", href: PRIMARY_SOURCES.serviceAmendment.href },
    { label: "Çalışanların İSG Eğitimleri Yönetmeliği, 2 Nisan 2026", href: PRIMARY_SOURCES.training.href },
    labourLeave,
    miningAmendments,
  ],
  "M02-T06": [
    PRIMARY_SOURCES.service,
    { label: "İş Kanununa İlişkin Fazla Çalışma ve Fazla Sürelerle Çalışma Yönetmeliği, m.5", href: "https://www.csgb.gov.tr/Media/gekgpqcm/i%C5%9F-kanununa-ili%C5%9Fkin-fazla-%C3%A7al%C4%B1%C5%9Fma-ve-fazla-s%C3%BCrelerle-%C3%A7al%C4%B1%C5%9Fma-y%C3%B6netmeli%C4%9Fi.pdf" },
    physician,
    { label: "İSG Genel Müdürlüğü, görevlendirme ve çalışma süreleri", href: "https://www.csgb.gov.tr/tr/sikca-sorulan-sorular/is-sagligi-ve-guvenligi-genel-mudurlugu/" },
  ],
  "M02-T09": [
    ilo171,
    { label: "6331 sayılı Kanun m.15, sağlık gözetimi", href: PRIMARY_SOURCES.act.href },
    { label: "İSG Genel Müdürlüğü, sağlık gözetimi ve işyeri hekimi uygulamaları", href: "https://www.csgb.gov.tr/tr/sikca-sorulan-sorular/is-sagligi-ve-guvenligi-genel-mudurlugu/" },
  ],
  "M02-T09B": [
    PRIMARY_SOURCES.acoem,
    PRIMARY_SOURCES.spirometryQuality,
    PRIMARY_SOURCES.mobileTests,
    spirometry,
    adultAsthma,
    { label: "GOLD 2026, KOAH tanı ölçütleri", href: "https://goldcopd.org/2026-gold-report-and-pocket-guide/" },
  ],
  "M03-T11": [
    PRIMARY_SOURCES.severance,
    PRIMARY_SOURCES.collectiveLaw,
    PRIMARY_SOURCES.strikeDecision,
    PRIMARY_SOURCES.wageCommission,
    employment,
    labourLeave,
  ],
  "M03-T12": [
    PRIMARY_SOURCES.ssiDailyEarnings,
    PRIMARY_SOURCES.insuranceConsolidated,
    PRIMARY_SOURCES.sgkPrim2026,
    PRIMARY_SOURCES.sgkDeathBenefit,
    PRIMARY_SOURCES.sgkSurvivorsPension,
    PRIMARY_SOURCES.sgkNursingBenefit,
    { label: "5510 sayılı Kanun m.17–22, ödenek ve gelirler", href: PRIMARY_SOURCES.insurance.href },
    { label: "7036 sayılı Kanun m.3, dava şartı arabuluculuk", href: PRIMARY_SOURCES.labourCourts.href },
    { label: "6098 sayılı Kanun m.146, genel zamanaşımı", href: PRIMARY_SOURCES.obligations.href },
  ],
  "M03-T13": [
    PRIMARY_SOURCES.iloConference,
    ilo171,
    { label: "ILO NORMLEX, Türkiye'nin onayladığı sözleşmeler", href: PRIMARY_SOURCES.ratifications.href },
    { label: "ILO NORMLEX, Türkiye'nin onaylamadığı sözleşmeler", href: PRIMARY_SOURCES.nonRatifications.href },
  ],
  "M04-T17B": [
    PRIMARY_SOURCES.akiKdigo,
    PRIMARY_SOURCES.ckdKdigo,
    PRIMARY_SOURCES.workingHoursWho,
    PRIMARY_SOURCES.cardiac,
    PRIMARY_SOURCES.hypertension,
    PRIMARY_SOURCES.standingRisk,
    PRIMARY_SOURCES.cytotoxicPregnancy,
    PRIMARY_SOURCES.palladium,
    PRIMARY_SOURCES.dbcp,
    { label: "EHA ve EuroBloodNet, methemoglobinemide tanı ve tedavi uzlaşısı", href: PRIMARY_SOURCES.methemoglobin.href },
    oncology,
    { label: "CDC, gebelikte radyasyon maruziyetinin klinik değerlendirmesi", href: "https://www.cdc.gov/radiation-emergencies/hcp/clinical-guidance/pregnancy.html" },
  ],
  "M05-T18": [
    PRIMARY_SOURCES.dustCeramics,
    PRIMARY_SOURCES.dustDefinitions,
    dust,
    { label: "Tozla Mücadele ile İlgili Uygulamalara İlişkin Tebliğ, m.9", href: PRIMARY_SOURCES.dustReaders.href },
    { label: "ILO, 2022 pnömokonyoz radyografi sınıflaması", href: PRIMARY_SOURCES.radiographGuide.href },
  ],
  "M05-T21": [
    PRIMARY_SOURCES.bronchialChallenge,
    PRIMARY_SOURCES.hpCare,
    PRIMARY_SOURCES.hp,
    PRIMARY_SOURCES.odts,
    PRIMARY_SOURCES.annex,
    { label: "NIOSH, işle ilişkili astımda seri PEF ve iş öyküsü", href: PRIMARY_SOURCES.asthma.href },
    spirometry,
    adultAsthma,
    { label: "ATS, berilyum duyarlanması ve kronik berilyum hastalığı", href: PRIMARY_SOURCES.beryllium.href },
  ],
  "M06-T23": [
    PRIMARY_SOURCES.workplaceLeadPregnancy,
    PRIMARY_SOURCES.pregnancyAnnex,
    { label: "DSÖ, kurşun maruziyetinin klinik yönetimi", href: PRIMARY_SOURCES.lead.href },
    { label: "DSÖ, şelasyon tedavisi önerileri", href: PRIMARY_SOURCES.chelation.href },
  ],
  "M06-T25C": [
    PRIMARY_SOURCES.lunate,
    PRIMARY_SOURCES.tetanus,
    PRIMARY_SOURCES.phosphine,
    oncology,
    hepatitisB, hepatitisC,
  ],
  "M07-T26": [
    PRIMARY_SOURCES.solventSampling,
    PRIMARY_SOURCES.carcinogenAnnex,
    PRIMARY_SOURCES.annex,
    { label: "NIOSH, kimyasal maruziyet ve işitme kaybı", href: PRIMARY_SOURCES.ototoxicants.href },
    { label: "NIOSH, toluenin biyolojik izlemi ve idrar belirteçleri", href: PRIMARY_SOURCES.tolueneBiomonitoring.href },
  ],
  "M07-T28": [
    PRIMARY_SOURCES.solventSampling,
    { label: "CDC, karbon monoksit zehirlenmesinde klinik rehber", href: PRIMARY_SOURCES.co.href },
    { label: "NIOSH, karbon dioksit ve maruziyet etkileri", href: "https://www.cdc.gov/niosh/npg/npgd0103.html" },
  ],
  "M07-T29": [
    PRIMARY_SOURCES.pesticideSurveillance,
    PRIMARY_SOURCES.phosphine,
    { label: "EPA, pestisit zehirlenmelerinin tanınması ve yönetimi", href: PRIMARY_SOURCES.pesticides.href },
  ],
  "M08-T30": [
    PRIMARY_SOURCES.hearingFit,
    PRIMARY_SOURCES.noiseChemicals,
    PRIMARY_SOURCES.ppeWork,
    PRIMARY_SOURCES.acoem,
    PRIMARY_SOURCES.hearing,
    PRIMARY_SOURCES.annex,
    { label: "ÇSGB, Tekstil Sektöründe İş Sağlığı Gözetimi Rehberi, odyometri ve dinlenme", href: PRIMARY_SOURCES.audiometryRest.href },
    { label: "Gürültü ile İlgili Risklerden Korunma Yönetmeliği", href: PRIMARY_SOURCES.noiseRegulation.href },
  ],
  "M08-T32": [
    PRIMARY_SOURCES.coldInjury,
    PRIMARY_SOURCES.redCrossAid,
    PRIMARY_SOURCES.lux,
    PRIMARY_SOURCES.thermal,
    PRIMARY_SOURCES.heatIllness,
    { label: "NIOSH, işyerinde sıcak ortam ve ısı stresi", href: PRIMARY_SOURCES.heat.href },
  ],
  "M08-T33": [
    PRIMARY_SOURCES.radiology2025,
    PRIMARY_SOURCES.nuclearMedicine2025,
    PRIMARY_SOURCES.nuclearMed,
    PRIMARY_SOURCES.radiology,
    PRIMARY_SOURCES.radiation,
    { label: "CDC, akut radyasyon sendromunun klinik değerlendirmesi", href: PRIMARY_SOURCES.radiationSyndrome.href },
  ],
  "M09-T34": [
    PRIMARY_SOURCES.bio,
    { label: "Sağlık Bakanlığı, 2015/18 bildirim genelgesi ve formları", href: "https://samsunism.saglik.gov.tr/TR-189765/bulasici-hastaliklar-ihbar-ve-bildirim-sistemi.html" },
    { label: "DSÖ, güncel Uluslararası Sağlık Tüzüğü, Ek 2", href: PRIMARY_SOURCES.internationalHealth.href },
    { label: "AB 2020/739, SARS-CoV-2 risk sınıflaması", href: "https://eur-lex.europa.eu/legal-content/en/TXT/?uri=CELEX%3A32020L0739" },
  ],
  "M09-T35": [
    PRIMARY_SOURCES.hcv,
    PRIMARY_SOURCES.tb,
    hepatitisB,
    hepatitisC,
    { label: "CDC, mesleki HBV temasından sonra aşı ve immünoglobulin", href: "https://www.cdc.gov/mmwr/preview/mmwrhtml/rr6210a1.htm" },
    { label: "CDC, kızamık temas sonrası immünoglobulin ve aşı", href: "https://www.cdc.gov/measles/downloads/measles-immune-globulin-post-exposure-prophylaxis.pdf" },
    { label: "CDC, suçiçeği temas sonrası aşılama", href: "https://www.cdc.gov/chickenpox/hcp/vaccine-considerations/index.html#cdc_vaccine_provider_2-post-exposure-vaccination" },
    { label: "CDC, suçiçeği temas sonrası VariZIG", href: "https://www.cdc.gov/mmwr/preview/mmwrhtml/mm6228a4.htm" },
    { label: "CDC, hepatit B taraması ve seroloji yorumu", href: PRIMARY_SOURCES.hepatitisSerology.href },
    { label: "ABD Halk Sağlığı Servisi, 2025 mesleki HIV profilaksisi kılavuzu", href: PRIMARY_SOURCES.hivRegulation.href },
  ],
  "M09-T36B": [
    PRIMARY_SOURCES.foodSample,
    PRIMARY_SOURCES.foodDiagnosis,
    PRIMARY_SOURCES.hospitalQuality,
    PRIMARY_SOURCES.zeroWasteColors,
    PRIMARY_SOURCES.ketemScreening,
    PRIMARY_SOURCES.vaccination,
    { label: "Tıbbi Atıkların Kontrolü Yönetmeliği, m.10 ve m.12", href: PRIMARY_SOURCES.medicalWaste.href },
    { label: "CDC, yara türüne ve aşı öyküsüne göre tetanoz profilaksisi", href: "https://www.cdc.gov/tetanus/hcp/clinical-guidance/index.html" },
  ],
  "M10-T37": [
    { label: "McAtamney ve Corlett, RULA puan ve eylem düzeyleri", href: "https://doi.org/10.1016/0003-6870(93)90080-S" },
    { label: "Hignett ve McAtamney, REBA risk ve eylem düzeyleri", href: "https://doi.org/10.1016/S0003-6870(99)00039-3" },
    { label: "Karhu, Kansi ve Kuorinka, OWAS eylem sınıfları", href: "https://pubmed.ncbi.nlm.nih.gov/15677243/" },
    PRIMARY_SOURCES.mskGuide,
    PRIMARY_SOURCES.percentiles,
    PRIMARY_SOURCES.humanDesign,
    PRIMARY_SOURCES.deQuervain,
    PRIMARY_SOURCES.carpalTunnel,
    PRIMARY_SOURCES.muscular,
    { label: "NIOSH, gözden geçirilmiş kaldırma denklemi ve uygulama koşulları", href: PRIMARY_SOURCES.lifting.href },
    { label: "Ekranlı Araçlarla Çalışmalar Yönetmeliği, m.9 ve Ek-1", href: PRIMARY_SOURCES.displayRules.href },
    { label: "OSHA, çalışma istasyonunda monitör yerleşimi", href: "https://www.osha.gov/etools/computer-workstations/components/monitors" },
  ],
  "M10-T39": [
    PRIMARY_SOURCES.youngWorkerRules,
    PRIMARY_SOURCES.pregnancyAnnex,
    PRIMARY_SOURCES.nightPosts,
    PRIMARY_SOURCES.pregnant,
    labourLeave,
  ],
  "M10-T40": [
    PRIMARY_SOURCES.tuber,
    PRIMARY_SOURCES.whoFood,
    PRIMARY_SOURCES.labour,
    PRIMARY_SOURCES.shelteredWork,
    PRIMARY_SOURCES.diabetesDiagnosis,
    PRIMARY_SOURCES.hypertension,
    PRIMARY_SOURCES.metabolic,
    { label: "DSÖ, güvenli gıda için beş temel ilke", href: "https://www.who.int/publications/i/item/9789241594639" },
    { label: "ILO, tarımda sağlık ve güvenlik, Türkçe metin", href: "https://www.csgb.gov.tr/Media/pwebpaxx/tar%C4%B1mda-guevenlik-ve-sa%C4%9Fl%C4%B1k-1.pdf" },
    { label: "IARC, gece vardiyası çalışmasının kanserojenlik değerlendirmesi", href: PRIMARY_SOURCES.nightCancer.href },
    { label: "FAO/DSÖ/UNU, bazal harcama ve fiziksel aktivite düzeyi", href: PRIMARY_SOURCES.foodEnergy.href },
    { label: "Tarım ve Orman Bakanlığı, toplu tüketim yerleri için hijyen kılavuzu", href: PRIMARY_SOURCES.catering.href },
  ],
  "M11-T42": [
    PRIMARY_SOURCES.screening,
    PRIMARY_SOURCES.personTime,
    epi,
    { label: "ILO, mesleki yaralanma istatistikleri ve gösterge tanımları", href: PRIMARY_SOURCES.injuryStatistics.href },
    { label: "ÇSGB, kaza inceleme teknik rehberi, bölüm 4.1", href: PRIMARY_SOURCES.accident.href },
  ],
  "M11-T43": [
    PRIMARY_SOURCES.ottawa,
    promotion,
    { label: "Halk Sağlığı Genel Müdürlüğü, aile hekimliği tarama ve takip kılavuzu", href: "https://hsgm.saglik.gov.tr/depo/birimler/aile-hekimligi-uygulama-ve-gelistirme-db/Dokumanlar/Yonerge/Ek_Hastalik_Yonetim_Platformu_HYP_Tarama_ve_Takip_Kilavuzu_1.pdf" },
    { label: "Subramony ve arkadaşları, Dale konisine eklenen hatırlama yüzdelerinin kaynak incelemesi", href: "https://eric.ed.gov/?id=EJ1057220" },
  ],
  "M12-T45": [
    PRIMARY_SOURCES.aedRules,
    PRIMARY_SOURCES.miningEmergency,
    PRIMARY_SOURCES.fireBuilding,
    { label: "İşyerlerinde Acil Durumlar Hakkında Yönetmelik, m.11 ve Ek 3", href: PRIMARY_SOURCES.emergency.href },
    { label: "İlkyardım Yönetmeliği değişikliği, 27 Aralık 2025", href: PRIMARY_SOURCES.firstAidRules.href },
    { label: "Avrupa Resüsitasyon Konseyi, 2025 erişkin temel yaşam desteği", href: PRIMARY_SOURCES.resuscitation.href },
  ],
  "M12-T47": [
    PRIMARY_SOURCES.equipmentNotice2025,
    PRIMARY_SOURCES.ghs,
    PRIMARY_SOURCES.voltage,
    PRIMARY_SOURCES.electricShock,
    PRIMARY_SOURCES.acetylene,
    { label: "OSHA 1910.146, izinle girilen kapalı alanlar", href: PRIMARY_SOURCES.confined.href },
  ],
  "M12-T47B": [
    PRIMARY_SOURCES.demolitionCutoff,
    PRIMARY_SOURCES.examCutoff,
    PRIMARY_SOURCES.miningEmergency,
    PRIMARY_SOURCES.bekraDrills,
    PRIMARY_SOURCES.equipmentNotice2025,
    PRIMARY_SOURCES.equipmentAnnex,
    PRIMARY_SOURCES.pressureEquipment,
    PRIMARY_SOURCES.pressureEquipmentDirective,
    PRIMARY_SOURCES.simplePressureDirective,
    PRIMARY_SOURCES.liftInspection,
    PRIMARY_SOURCES.majorAccidents,
    PRIMARY_SOURCES.fishing,
    miningAmendments,
    { label: "İş Ekipmanları Yönetmeliği değişikliği, 23 Aralık 2025", href: PRIMARY_SOURCES.equipmentUpdate.href },
  ],
  "M12-T47C": [
    PRIMARY_SOURCES.childLifeSupport,
    PRIMARY_SOURCES.injuryFirstAid,
    PRIMARY_SOURCES.firstAidOriginal,
    PRIMARY_SOURCES.coldInjury,
    firstAid,
    { label: "AHA ve Amerikan Kızılhaçı, 2024 ilkyardım kılavuzu", href: PRIMARY_SOURCES.redCrossAid.href },
    { label: "Amerikan Oftalmoloji Akademisi, kimyasal göz yaralanmaları", href: PRIMARY_SOURCES.ocularBurn.href },
  ],
  "M01-T01": [
    PRIMARY_SOURCES.employerScope,
    PRIMARY_SOURCES.class2026,
    PRIMARY_SOURCES.safetyServiceSupport,
    act,
    riskReg,
  ],
  "M01-T02": [
    PRIMARY_SOURCES.maslowOriginal,
    PRIMARY_SOURCES.fleming,
    { label: "ILO-OSH 2001, İSG yönetim sistemlerinin planlanması ve gözden geçirilmesi", href: "https://www.ilo.org/sites/default/files/wcmsp5/groups/public/%40dgreports/%40dcomm/%40publ/documents/publication/wcms_publ_9221116344_en.pdf" },
    { label: "NIOSH, tehlikelerin kontrolünde öncelik sırası", href: PRIMARY_SOURCES.hierarchy.href },
    act,
    { label: "OSHA, kaza maliyetlerinin tahmini ve modelin varsayımları", href: "https://www.osha.gov/safetypays/estimator-text" },
  ],
  "M01-T03": [
    act,
    miningAmendments,
  ],
  "M01-T04": [
    PRIMARY_SOURCES.boardGuide,
    PRIMARY_SOURCES.workerRep,
    { label: "İş Sağlığı ve Güvenliği Kurulları Hakkında Yönetmelik", href: PRIMARY_SOURCES.workplaceBoard.href },
    act,
  ],
  "M02-T07": [
    PRIMARY_SOURCES.doctorPrescriptions,
    { label: "ICOH, iş sağlığı profesyonelleri için uluslararası etik kurallar", href: PRIMARY_SOURCES.ethics.href },
    physician,
    act,
  ],
  "M02-T08": [
    PRIMARY_SOURCES.serviceChange,
    PRIMARY_SOURCES.physicianRules,
    { label: "İş Sağlığı ve Güvenliği Hizmetleri Yönetmeliği", href: PRIMARY_SOURCES.service.href },
  ],
  "M03-T10": [
    PRIMARY_SOURCES.labourConsolidated,
    PRIMARY_SOURCES.act,
    PRIMARY_SOURCES.remoteWork,
    PRIMARY_SOURCES.prepWork,
    PRIMARY_SOURCES.nightPosts,
    employment,
  ],
  "M03-T10B": [
    { label: "Günde azami yedi buçuk saat veya daha az çalışılması gereken işler, m.4–7", href: PRIMARY_SOURCES.restrictedHours.href },
  ],
  "M03-T13B": [
    PRIMARY_SOURCES.collectiveLaw,
    PRIMARY_SOURCES.factoryHistory,
    PRIMARY_SOURCES.pottArchive,
    { label: "Anayasa Mahkemesi, Türkiye Cumhuriyeti Anayasası, m.50, 88, 90, 93, 101, 118, 124 ve 161", href: PRIMARY_SOURCES.constitution.href },
    { label: "DSÖ ve ILO, işle ilişkili hastalık ve yaralanma yükü tahminleri", href: "https://www.who.int/news/item/17-09-2021-who-ilo-almost-2-million-people-die-from-work-related-causes-each-year" },
    sgkStats,
  ],
  "M04-T14": [
    PRIMARY_SOURCES.annex,
    { label: "SGK, meslek hastalığının tespiti ve bildirilmesi", href: PRIMARY_SOURCES.occupationalClaim.href },
    insurance,
    medicalGuide,
  ],
  "M04-T15": [
    PRIMARY_SOURCES.iloDiseases,
    PRIMARY_SOURCES.annex,
    { label: "Çalışma Gücü ve Meslekte Kazanma Gücü Kaybı Oranı Tespit İşlemleri Yönetmeliği", href: PRIMARY_SOURCES.workCapacity.href },
  ],
  "M04-T16": [
    PRIMARY_SOURCES.iarcAniline,
    PRIMARY_SOURCES.iarcTalc,
    PRIMARY_SOURCES.iarcCobalt,
    PRIMARY_SOURCES.euCmr,
    PRIMARY_SOURCES.ketemScreening,
    PRIMARY_SOURCES.carcinogenAnnex,
    PRIMARY_SOURCES.gasolineIarc,
    PRIMARY_SOURCES.firefighterIarc,
    PRIMARY_SOURCES.cancerSitesIarc,
    PRIMARY_SOURCES.iarcPreamble,
    PRIMARY_SOURCES.talc,
    PRIMARY_SOURCES.iarc,
    { label: "IARC, etkenlerin kanserojenlik sınıfları", href: "https://monographs.iarc.who.int/agents-classified-by-the-iarc" },
    asbestosNci,
  ],
  "M04-T17": [
    PRIMARY_SOURCES.pcbSkin,
    PRIMARY_SOURCES.patch,
    PRIMARY_SOURCES.annex,
    { label: "NIOSH, mesleki deri maruziyeti ve dermatit", href: PRIMARY_SOURCES.dermatitis.href },
    medicalGuide,
  ],
  "M05-T19": [
    PRIMARY_SOURCES.talc,
    PRIMARY_SOURCES.annex,
    { label: "NIOSH, silika maruziyetinde belirtiler ve tıbbi izlem", href: PRIMARY_SOURCES.silica.href },
    dust,
  ],
  "M05-T20": [
    PRIMARY_SOURCES.asbestosTraining,
    PRIMARY_SOURCES.asbestosPractical,
    { label: "Asbestle Çalışmalarda Sağlık ve Güvenlik Önlemleri Hakkında Yönetmelik", href: PRIMARY_SOURCES.asbestosRules.href },
    asbestosNci,
  ],
  "M06-T22": [
    PRIMARY_SOURCES.chemicalAnnexCurrent,
    PRIMARY_SOURCES.euChemicalLimits,
    PRIMARY_SOURCES.chemicalRules,
    PRIMARY_SOURCES.carcinogenList,
    { label: "NIOSH, yaşam veya sağlık için ani tehlike (IDLH) değerlerinin dayanağı", href: "https://www.cdc.gov/niosh/docs/2014-100/pdfs/2014-100.pdf" },
    { label: "ACGIH, biyolojik maruziyet indekslerinin kullanımı", href: PRIMARY_SOURCES.biomonitoring.href },
    chemReg,
    medicalGuide,
  ],
  "M06-T24": [
    PRIMARY_SOURCES.mercuryBei,
    PRIMARY_SOURCES.cadmiumBei,
    PRIMARY_SOURCES.cancerSitesIarc,
    PRIMARY_SOURCES.cadmium,
    { label: "ATSDR, kadmiyumun sağlık etkileri ve biyolojik izlem", href: "https://www.atsdr.cdc.gov/ToxProfiles/tp5.pdf" },
    medicalGuide,
  ],
  "M06-T25": [
    PRIMARY_SOURCES.arsenic,
    { label: "ATSDR, arsin maruziyetinin tıbbi yönetimi", href: PRIMARY_SOURCES.arsine.href },
    { label: "ATSDR, arsenik maruziyetinin klinik değerlendirmesi", href: "https://www.atsdr.cdc.gov/environmental-medicine/media/pdfs/2025/06/Clinician-Overview-Arsenic-508.pdf" },
  ],
  "M06-T25B": [
    PRIMARY_SOURCES.liverWork,
    medicalGuide,
    ilo171,
  ],
  "M07-T27": [
    PRIMARY_SOURCES.tceBiomonitoring,
    PRIMARY_SOURCES.chemicalAnnexCurrent,
    medicalGuide,
    chemReg,
  ],
  "M08-T31": [
    PRIMARY_SOURCES.lunate,
    { label: "Titreşimle İlgili Risklerden Korunma Yönetmeliği ve A(8) hesabı", href: PRIMARY_SOURCES.vibrationRegulation.href },
  ],
  "M08-T33B": [
    PRIMARY_SOURCES.hygieneChange,
    PRIMARY_SOURCES.labAuthorization,
    { label: "İş Hijyeni Ölçüm, Test ve Analizleri Hakkında Yönetmelik", href: PRIMARY_SOURCES.hygieneLab.href },
  ],
  "M09-T36": [
    PRIMARY_SOURCES.whoRabies,
    PRIMARY_SOURCES.annex,
    PRIMARY_SOURCES.qFever,
    PRIMARY_SOURCES.hepatitisBasics,
    PRIMARY_SOURCES.histoplasmosis,
    PRIMARY_SOURCES.brucella,
    PRIMARY_SOURCES.tularemia,
    { label: "Sağlık Bakanlığı, Kuduz Profilaksi Rehberi, temas kategorileri ve Tablo 3–4", href: PRIMARY_SOURCES.rabies.href },
    { label: "CDC, Lyme hastalığının belirti ve bulguları", href: "https://www.cdc.gov/lyme/signs-symptoms/index.html" },
  ],
  "M09-T36C": [
    PRIMARY_SOURCES.waterStandards,
    PRIMARY_SOURCES.drinkingWater,
    PRIMARY_SOURCES.waterReport,
    { label: "CDC, gıda kaynaklı hastalıklarda belirtiler ve başlangıç zamanları", href: PRIMARY_SOURCES.foodSymptoms.href },
    { label: "CDC, gıda kaynaklı salgınlarda etkenin doğrulanması", href: PRIMARY_SOURCES.foodDiagnosis.href },
    { label: "Tarım ve Orman Bakanlığı, Resmî Numune Alma Prosedürü", href: PRIMARY_SOURCES.foodSample.href },
    epi,
  ],
  "M10-T38": [
    mental,
    { label: "2025/3 sayılı Genelge, İş Yerlerinde Psikolojik Tacizin Önlenmesi", href: PRIMARY_SOURCES.harassment.href },
  ],
  "M10-T40B": [
    mental,
    promotion,
  ],
  "M11-T41": [
    epi,
    sgkStats,
  ],
  "M11-T42B": [
    PRIMARY_SOURCES.mortalityMeasures,
    PRIMARY_SOURCES.percentiles,
    { label: "DSÖ, ICD-10, perinatal dönemin tanımı ve istatistik ölçütleri", href: "https://cdn.who.int/media/docs/default-source/classification/icd/cause-of-death/icd10volume2_en_2016.pdf" },
    { label: "Amerikan İstatistik Derneği, p değerinin yorumu", href: "https://www.amstat.org/asa/files/pdfs/p-valuestatement.pdf" },
    { label: "DSÖ, anne ölüm oranının tanımı ve paydası", href: "https://platform.who.int/data/maternal-newborn-child-adolescent-ageing/indicator-explorer-new/MCA/maternal-mortality-ratio-%28per-100-000-live-births%29" },
    { label: "DSÖ, perinatal ölüm göstergesinin karşılaştırılabilir tanımı", href: "https://www.who.int/data/gho/indicator-metadata-registry/imr-details/perinatal-mortality-rate" },
  ],
  "M12-T44": [
    PRIMARY_SOURCES.fmeaGuide,
    riskReg,
    act,
  ],
  "M12-T46": [
    PRIMARY_SOURCES.signsAnnex,
    PRIMARY_SOURCES.ppeConformity,
    PRIMARY_SOURCES.bekraDrills,
    PRIMARY_SOURCES.equipmentAnnex,
    PRIMARY_SOURCES.machineSafetyUse,
    PRIMARY_SOURCES.ppeWork,
    { label: "Sağlık ve Güvenlik İşaretleri Yönetmeliği, Ek 2 levhaları ve Ek 5 şeritleri", href: PRIMARY_SOURCES.signs.href },
    { label: "İşyeri Bina ve Eklentileri Yönetmeliği, Ek 1, bent 44–51", href: PRIMARY_SOURCES.building.href },
  ],
};
