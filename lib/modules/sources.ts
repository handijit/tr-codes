import type { Source } from "../types";
import { freezeRows } from "../helpers/freeze-rows.helper";

const RETRIEVED = "2026-11-12";
// The sources of the scenarios and the statutory deadlines (0.4.2).
const RETRIEVED_DEADLINES = "2026-11-14";
// The sources of the statutory limits (1.2.0) and of the accommodation tax (1.5.0).
const RETRIEVED_LIMITS = "2026-12-22";
const EDEFTER = "https://edefter.gov.tr/dosyalar/tebligler/";

/**
 * Every document a table of this package is read from: what, which version, where, and when it
 * was read. A table is never filled from anywhere else.
 */
const SOURCES: readonly Source[] = /* @__PURE__ */ freezeRows([
  {
    id: "gib-ubltr-code-lists",
    title:
      "UBL-TR Kod Listeleri (UBLTR_1.2.1_Kilavuzlar.zip, KOD LİSTELERİ/UBL-TR Kod Listeleri - V 1.43.pdf)",
    publisher: "Gelir İdaresi Başkanlığı",
    version: "1.43",
    published: "2026-07-27",
    url: "https://ebelge.gib.gov.tr/dosyalar/kilavuzlar/UBLTR_1.2.1_Kilavuzlar.zip",
    retrieved: RETRIEVED,
  },
  {
    id: "gib-ubltr-schematron",
    title:
      "e-Fatura Paketi (e-FaturaPaketi (29).zip, schematron/UBL-TR_Codelist.xml: CountryCodeList, PaymentMeansCodeTypeList, TaxType, WithholdingTaxTypeWithPercent)",
    publisher: "Gelir İdaresi Başkanlığı",
    version:
      "Schematron History.txt 20260701, UBL-TR_Codelist.xml of 2026-08-21",
    published: null,
    url: "https://ebelge.gib.gov.tr/dosyalar/kilavuzlar/e-FaturaPaketi%20(29).zip",
    retrieved: RETRIEVED,
  },
  {
    id: "gib-accommodation-tax-notice",
    title:
      "Konaklama Vergisi Duyurusu: the tax type code 0059 of the accommodation tax on e-Fatura and e-Arşiv invoices",
    publisher: "Gelir İdaresi Başkanlığı",
    version: "Notice of 2022-12-28",
    published: "2022-12-28",
    url: "https://ebelge.gib.gov.tr/dosyalar/Konaklama_Vergisi_Duyurusu_28_12.pdf",
    retrieved: RETRIEVED_LIMITS,
  },
  {
    id: "un-m49",
    title:
      'Standard country or area codes for statistical use (M49): Overview, "Country or Area" and "ISO-alpha2 Code" (English)',
    publisher: "United Nations Statistics Division",
    version: "Live list, 248 countries or areas",
    published: null,
    url: "https://unstats.un.org/unsd/methodology/m49/overview/",
    retrieved: RETRIEVED,
  },
  {
    id: "iso-4217",
    title: "ISO 4217 Current currency & funds code list (List One)",
    publisher: "SIX Financial Information AG, ISO 4217 Maintenance Agency",
    version: "Published 2026-09-17",
    published: "2026-09-17",
    url: "https://www.six-group.com/dam/download/financial-information/data-center/iso-currrency/lists/list-one.xml",
    retrieved: RETRIEVED,
  },
  {
    id: "tcmb-indicative-rates",
    title:
      "Türkiye Cumhuriyet Merkez Bankası Gösterge Niteliğindeki Döviz Kurları (today.xml)",
    publisher: "Türkiye Cumhuriyet Merkez Bankası",
    version: "Bülten 2026/212",
    published: "2026-11-11",
    url: "https://www.tcmb.gov.tr/kurlar/today.xml",
    retrieved: RETRIEVED,
  },
  {
    id: "icisleri-districts",
    title:
      "Türkiye Mülki İdare Bölümleri Envanteri: İlçeler Genel Listesi (Ilce_Listesi.xls)",
    publisher: "T.C. İçişleri Bakanlığı, İller İdaresi Genel Müdürlüğü",
    version: "Live inventory, 922 districts",
    published: null,
    url: "https://www.e-icisleri.gov.tr/Anasayfa/MulkiIdariBolumleri.aspx",
    retrieved: RETRIEVED,
  },
  {
    id: "icisleri-district-selector",
    title:
      "Türkiye Mülki İdare Bölümleri Envanteri: Listeler, İl ve İlçe seçimi (the districts of each province, the central district MERKEZ of the 51 provinces without a metropolitan municipality included)",
    publisher: "T.C. İçişleri Bakanlığı, İller İdaresi Genel Müdürlüğü",
    version: "Live inventory, 973 districts",
    published: null,
    url: "https://www.e-icisleri.gov.tr/Anasayfa/MulkiIdariBolumleri.aspx",
    retrieved: RETRIEVED,
  },
  {
    id: "icisleri-metropolitan",
    title:
      "Türkiye Mülki İdare Bölümleri Envanteri: Genel Belediye Listesi, büyükşehir belediyeleri (Belediye_Listesi.xls)",
    publisher: "T.C. İçişleri Bakanlığı, İller İdaresi Genel Müdürlüğü",
    version: "Live inventory, 30 metropolitan municipalities",
    published: null,
    url: "https://www.e-icisleri.gov.tr/Anasayfa/MulkiIdariBolumleri.aspx",
    retrieved: RETRIEVED,
  },
  {
    id: "law-5083",
    title:
      '5083 sayılı Türkiye Cumhuriyeti Devletinin Para Birimi Hakkında Kanun (madde 1 and its footnote: the "Yeni" of Yeni Türk Lirası removed from 2009-01-01 by Council of Ministers decision 2007/11963)',
    publisher: "T.C. Cumhurbaşkanlığı Mevzuat Bilgi Sistemi",
    version: "Consolidated text",
    published: "2004-01-31",
    url: "https://www.mevzuat.gov.tr/mevzuatmetin/1.5.5083.pdf",
    retrieved: RETRIEVED,
  },
  {
    id: "law-2429",
    title: "2429 sayılı Ulusal Bayram ve Genel Tatiller Hakkında Kanun",
    publisher: "T.C. Cumhurbaşkanlığı Mevzuat Bilgi Sistemi",
    version:
      "Consolidated text, last amended by Law 6752 (in force 2016-10-29)",
    published: "1981-03-19",
    url: "https://www.mevzuat.gov.tr/mevzuatmetin/1.5.2429.pdf",
    retrieved: RETRIEVED,
  },
  {
    id: "diyanet-religious-days",
    title:
      "1900-2035 Dini Günler: Ramazan Bayramı 1. gün (1 Şevval), Kurban Bayramı 1. gün (10 Zilhicce)",
    publisher: "T.C. Diyanet İşleri Başkanlığı",
    version: "1981-2035",
    published: null,
    url: "https://vakithesaplama.diyanet.gov.tr/dini_gunler.php",
    retrieved: RETRIEVED,
  },
  {
    id: "diyanet-hijri-method",
    title:
      "Hicri Takvim Farkı: hicri aybaşının hilalin dünyanın herhangi bir yerinde görülebilirliğine göre hesaplanması",
    publisher: "T.C. Diyanet İşleri Başkanlığı",
    version: "Sıkça Sorulanlar, Soru 1",
    published: null,
    url: "https://vakithesaplama.diyanet.gov.tr/hicri_farki.php",
    retrieved: RETRIEVED,
  },
  {
    id: "diyanet-official-holidays",
    title:
      "2022-2035 Yılı Resmi Tatil Günleri (the package's computed calendar is tested against them)",
    publisher: "T.C. Diyanet İşleri Başkanlığı",
    version: "2022-2035",
    published: null,
    url: "https://vakithesaplama.diyanet.gov.tr/resmitatiller.php?yil=2022",
    retrieved: RETRIEVED,
  },
  {
    id: "gib-efatura-integration-guide",
    title:
      "e-Fatura Uygulaması (Entegrasyon Kılavuzu), section 3.2 Posta Kutusu: the application response within eight days of receipt",
    publisher: "Gelir İdaresi Başkanlığı",
    version: "1.10 (Haziran 2018; the eight days added in 1.6, 01.12.2014)",
    published: null,
    url: "https://ebelge.gib.gov.tr/dosyalar/kilavuzlar/e-FaturaUygulamasiEntegrasyonKilavuzu-v1.10.pdf",
    retrieved: RETRIEVED_DEADLINES,
  },
  {
    id: "edefter-communique-3",
    title:
      "Elektronik Defter Genel Tebliği (Sıra No: 1)'nde Değişiklik Yapılmasına Dair Genel Tebliğ (Sıra No: 3), paragraph 4.3.4",
    publisher: "Gelir İdaresi Başkanlığı",
    version: "Resmî Gazete 30923",
    published: "2019-10-19",
    url: `${EDEFTER}ELEKTRONIK_DEFTER_GENEL_TEBLIGI_(SIRA%20NO_%201)NDE_DEGISIKLIK_YAPILMASINA_sira_3.pdf`,
    retrieved: RETRIEVED_DEADLINES,
  },
  {
    id: "edefter-communique-4",
    title:
      "Elektronik Defter Genel Tebliği (Sıra No: 1)'nde Değişiklik Yapılmasına Dair Tebliğ (Sıra No: 4), articles 4 and 10",
    publisher: "Gelir İdaresi Başkanlığı",
    version: "Resmî Gazete 32552",
    published: "2024-05-21",
    url: `${EDEFTER}ELEKTRONIK_DEFTER_GENEL_TEBLIGI_(SIRA%20NO_%201)'NDE_DEGISILIK_YAPILMASINA_sira_4.pdf`,
    retrieved: RETRIEVED_DEADLINES,
  },
  {
    id: "edefter-communique-5",
    title:
      "Elektronik Defter Genel Tebliği (Sıra No: 1)'nde Değişiklik Yapılmasına Dair Tebliğ (Sıra No: 5), articles 3, 4 and 7",
    publisher: "Gelir İdaresi Başkanlığı",
    version: "Resmî Gazete 32716",
    published: "2024-11-08",
    url: `${EDEFTER}ELEKTRONIK_DEFTER_GENEL_TEBLIGI_(SIRA%20NO_%201)'NDE_DEGISIKLIK_YAPILMASINA_sira_5.pdf`,
    retrieved: RETRIEVED_DEADLINES,
  },
  {
    id: "edefter-communique-6",
    title:
      "Elektronik Defter Genel Tebliği (Sıra No: 1)'nde Değişiklik Yapılmasına Dair Tebliğ (Sıra No: 6), articles 6 and 9",
    publisher: "Gelir İdaresi Başkanlığı",
    version: "Resmî Gazete 32769",
    published: "2024-12-31",
    url: `${EDEFTER}ELEKTRONIK_DEFTER_GENEL_TEBLIGI_(SIRA%20NO_%201)'NDE_DEGISIKLIK_YAPILMASINA_sira_6.pdf`,
    retrieved: RETRIEVED_DEADLINES,
  },
  {
    id: "edefter-communique-1",
    title:
      "Elektronik Defter Genel Tebliği (Sıra No: 1), consolidated text with footnotes (paragraph 4.3.4 and its table, as amended up to Sıra No: 6)",
    publisher: "Gelir İdaresi Başkanlığı",
    version: "Güncel hâli, up to Sıra No: 6",
    published: null,
    url: `${EDEFTER}ELEKTRONIK_DEFTER_GENEL_TEBLIGI_(SIRA%20NO_1)_GUNCEL_HAL%C4%B0%20.pdf`,
    retrieved: RETRIEVED_DEADLINES,
  },
  {
    id: "law-193",
    title:
      "193 sayılı Gelir Vergisi Kanunu (article 92: the annual return in March of the next year; article 120 bis: the provisional return in the second month after the quarter)",
    publisher: "T.C. Cumhurbaşkanlığı Mevzuat Bilgi Sistemi",
    version: "Consolidated text, footnotes up to Law 7566 (4/12/2025)",
    published: "1961-01-06",
    url: "https://www.mevzuat.gov.tr/mevzuatmetin/1.4.193.pdf",
    retrieved: RETRIEVED_DEADLINES,
  },
  {
    id: "law-5520",
    title:
      "5520 sayılı Kurumlar Vergisi Kanunu (article 14 (3): the return in the fourth month after the fiscal year closes; article 32 (2): provisional tax on Law 193's terms)",
    publisher: "T.C. Cumhurbaşkanlığı Mevzuat Bilgi Sistemi",
    version: "Consolidated text",
    published: "2006-06-21",
    url: "https://www.mevzuat.gov.tr/mevzuatmetin/1.5.5520.pdf",
    retrieved: RETRIEVED_DEADLINES,
  },
  {
    id: "law-213",
    title:
      "213 sayılı Vergi Usul Kanunu (article 18: a period in days leaves out its first day; a last day on an official holiday moves to the next business day; article 231/5: an invoice is issued within seven days)",
    publisher: "T.C. Cumhurbaşkanlığı Mevzuat Bilgi Sistemi",
    version: "Consolidated text",
    published: "1961-01-10",
    url: "https://www.mevzuat.gov.tr/mevzuatmetin/1.4.213.pdf",
    retrieved: RETRIEVED_DEADLINES,
  },
  {
    id: "gib-vuk-circular-202",
    title:
      'Vergi Usul Kanunu Sirküleri/202 (VUK-202/2026-8): "15 Haziran 2026 (14 Haziran 2026 tarihinin resmi tatile rastlaması nedeniyle)", a berat deadline on a Sunday moved to the Monday',
    publisher: "Gelir İdaresi Başkanlığı",
    version: "VUK-202/2026-8",
    published: "2026-06-08",
    url: "https://edefter.gov.tr/dosyalar/duyurular/e-Defter_Beratlari_Uzatma_Sirkuleri-8.6.2026-VUK_202_Say%C4%B1l%C4%B1_Sirkuler.pdf",
    retrieved: RETRIEVED_DEADLINES,
  },
  {
    id: "vuk-communique-588",
    title:
      "Vergi Usul Kanunu Genel Tebliği (Sıra No: 588) (Resmî Gazete 33124, 5th repeated issue: article 232's limit for 2026), read with the consolidated text of Law 213",
    publisher: "Hazine ve Maliye Bakanlığı (Gelir İdaresi Başkanlığı)",
    version: "Sıra No: 588",
    published: "2025-12-31",
    url: "https://www.resmigazete.gov.tr/eskiler/2025/12/20251231M5-31.pdf",
    retrieved: RETRIEVED_LIMITS,
  },
  {
    id: "vuk-communique-509",
    title:
      "Vergi Usul Kanunu Genel Tebliği (Sıra No: 509), sections IV.1.4, IV.1.5 and IV.2.4.3 (amended by Sıra No: 535, 573 and 589)",
    publisher: "Hazine ve Maliye Bakanlığı (Gelir İdaresi Başkanlığı)",
    version: "Consolidated text of 2026, checked against Sıra No: 598",
    published: "2019-10-19",
    url: "https://cdn.gib.gov.tr/api/gibportal-file/file/getFile?objectKey=MEVZUAT_TEBLIGLER%2FUNIVERSAL%2F2026%2FMEVZUAT_TEBLIGLER_2026_VukTeb509_Guncel.pdf",
    retrieved: RETRIEVED_LIMITS,
  },
  {
    id: "law-6102",
    title:
      "6102 sayılı Türk Ticaret Kanunu (article 796: the periods a cheque is presented in; article 1534: in force on 1/7/2012)",
    publisher: "T.C. Cumhurbaşkanlığı Mevzuat Bilgi Sistemi",
    version: "Consolidated text",
    published: "2011-02-14",
    url: "https://www.mevzuat.gov.tr/MevzuatMetin/1.5.6102.pdf",
    retrieved: RETRIEVED_LIMITS,
  },
  {
    id: "tcmb-communique-2026-4",
    title:
      "Çek Defterlerinin Baskı Şekline ve Bankaların Hamile Ödemekle Yükümlü Olduğu Miktarın Belirlenmesine İlişkin Tebliğ (Sayı: 2010/2)'de Değişiklik Yapılmasına Dair Tebliğ (Sayı: 2026/4)",
    publisher: "Türkiye Cumhuriyet Merkez Bankası",
    version: "Sayı: 2026/4",
    published: "2026-01-29",
    url: "https://www.resmigazete.gov.tr/eskiler/2026/01/20260129-5.htm",
    retrieved: RETRIEVED_LIMITS,
  },
]);

export default SOURCES;
