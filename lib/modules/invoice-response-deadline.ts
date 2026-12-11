import type { CalendarDate } from "../types";
import STATUTORY_DEADLINES from "./statutory-deadlines";
import { formatDay, parseDay } from "../helpers/calendar-day.helper";

/**
 * The last day to answer (kabul or red) a TICARIFATURA invoice received on a day: eight days after
 * it (`STATUTORY_DEADLINES`, "invoice-response"; GİB's e-Fatura integration guide V1.10, section
 * 3.2: "faturayı aldıktan sonra sekiz gün içerisinde … sekiz gün sonra dönülmesi
 * engellenmelidir"). The day of receipt is not counted (Law 213 article 18 (1) counts a period in
 * days the same way), and the guide moves the period off no day off. Throws a TypeError for anything
 * but a `YYYY-MM-DD` day.
 */
const invoiceResponseDeadline = (receivedOn: CalendarDate): CalendarDate => {
  const rule = STATUTORY_DEADLINES.find(
    (row) => row.code === "invoice-response"
  ) as { days: number };
  return formatDay(parseDay(receivedOn, "invoiceResponseDeadline") + rule.days);
};

export default invoiceResponseDeadline;
