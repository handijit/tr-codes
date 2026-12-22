/**
 * The version of the tables, `YYYY.MM` (and `.N` for a second release in a month). A program
 * writes it into its sync package manifest; a receiver with older tables waits (data contract:
 * reference tables are never synced, every node has its own copy).
 */
const CODES_VERSION = "2026.12.3";

export default CODES_VERSION;
