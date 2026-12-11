import type { Scenario } from "../types";
import { freezeRows } from "../helpers/freeze-rows.helper";

// Section 2.2 "Senaryo (ProfileID)" of GİB's "UBL-TR Kod Listeleri" V1.43 (Temmuz 2026), in the
// UBL-TR guides archive https://ebelge.gib.gov.tr/dosyalar/kilavuzlar/UBLTR_1.2.1_Kilavuzlar.zip
// (KOD LİSTELERİ/UBL-TR Kod Listeleri - V 1.43.pdf, pages 19–20): "Senaryo Adı" is the code,
// "Açıklama" the description, word for word and in GİB's order. The list dates no scenario.

const invoice = (code: string, description: string): Scenario => ({
  code,
  description,
  document: "invoice",
  validFrom: null,
  validTo: null,
});

const despatch = (code: string, description: string): Scenario => ({
  code,
  description,
  document: "despatch",
  validFrom: null,
  validTo: null,
});

/**
 * GİB's scenarios (`ProfileID`): the invoice processes (TEMELFATURA, TICARIFATURA, EARSIVFATURA …)
 * and the three despatch advice processes, whose description names "irsaliye" (TEMELIRSALIYE,
 * HKSIRSALIYE, IDISIRSALIYE). Which scenarios GİB's validation accepts in a document is the
 * e-Fatura package's schematron (`ProfileIDType`), read by the e-document connector.
 */
const SCENARIOS: readonly Scenario[] = /* @__PURE__ */ freezeRows([
  invoice("TEMELFATURA", "Temel Fatura sürecini belirtir."),
  invoice("TICARIFATURA", "Ticari Fatura sürecini belirtir."),
  invoice("YOLCUBERABERFATURA", "Yolcu Beraber Eşya Fatura sürecini belirtir."),
  invoice("EARSIVFATURA", "e-Arşiv Fatura sürecini belirtir."),
  invoice("IHRACAT", "İhracat Fatura sürecini belirtir."),
  invoice("OZELFATURA", "Özel Fatura sürecini belirtir."),
  invoice("KAMU", "Kamu Fatura sürecini belirtir."),
  invoice("HKS", "Hal Kayıt Sistemi Fatura sürecini belirtir."),
  invoice("STDKODFATURA", "Standart Kod Fatura sürecini belirtir."),
  despatch("TEMELIRSALIYE", "İrsaliye sürecini belirtir."),
  despatch("HKSIRSALIYE", "Hal Kayıt Sistemi İrsaliye sürecini belirtir."),
  invoice("ENERJI", "Elektrikli Araçlar için düzenlenecek faturayı belirtir."),
  invoice(
    "ILAC_TIBBICIHAZ",
    "İlaç ve Tıbbi Cihaz için düzenlenecek faturayı belirtir."
  ),
  invoice(
    "YATIRIMTESVIK",
    "Yatırım Teşvik için düzenlenecek faturayı belirtir."
  ),
  invoice(
    "IDIS",
    "İnşaat Demiri İzleme Sistemleri için düzenlenecek faturayı belirtir."
  ),
  despatch(
    "IDISIRSALIYE",
    "İnşaat Demiri İzleme Sistemleri için düzenlenecek irsaliye sürecini belirtir."
  ),
]);

export default SCENARIOS;
