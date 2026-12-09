import { BOOKING } from "../content/podcast.js";

export const RECORDING_OPTIONS = [
  {
    value: "in_person",
    label: "In person",
    detail: "Sit down with us in Galway. Best for the video and your clips.",
    badge: "Recommended",
  },
  {
    value: "digital",
    label: "Video call",
    detail: "Can’t get to Galway? Join from anywhere.",
    badge: "",
  },
] as const;
export type RecordingFormat = (typeof RECORDING_OPTIONS)[number]["value"];
export const TIME_OPTIONS = [
  { value: "morning", label: "Morning", detail: "9am – 12pm" },
  { value: "afternoon", label: "Afternoon", detail: "12pm – 5pm" },
  { value: "evening", label: "Evening", detail: "5pm – 8pm" },
  { value: "any", label: "Any time", detail: "We’ll work around you" },
] as const;
export type TimeOfDay = (typeof TIME_OPTIONS)[number]["value"];
export type PodcastEnquiry = {
  format: RecordingFormat | "";
  preferredDate: string;
  backupDate: string;
  timeOfDay: TimeOfDay | "";
  name: string;
  phone: string;
  email: string;
  business: string;
  website: string;
  idea: string;
  availability: string;
  consent: boolean;
};
export const EMPTY_ENQUIRY: PodcastEnquiry = {
  format: "in_person",
  preferredDate: "",
  backupDate: "",
  timeOfDay: "any",
  name: "",
  phone: "",
  email: "",
  business: "",
  website: "",
  idea: "",
  availability: "",
  consent: false,
};
const DAY = 24 * 60 * 60 * 1000;
/** Today as YYYY-MM-DD in Irish time, so the date picker and server agree. */
export function todayInDublin(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Dublin",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}
export function latestBookableDate(now = new Date()) {
  return new Date(Date.parse(`${todayInDublin(now)}T00:00:00Z`) + 180 * DAY)
    .toISOString()
    .slice(0, 10);
}
function dateProblem(value: string, now: Date) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return "Pick a date from the calendar.";
  const parsed = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== value)
    return "Pick a date from the calendar.";
  if (value < todayInDublin(now)) return "Pick a date from today onwards.";
  if (value > latestBookableDate(now)) return "Pick a date in the next six months.";
  return "";
}
/** Accepts Irish numbers like 089 123 4567 and international ones like +44 7700 900123. */
export function normalisePhone(raw: string) {
  const compact = raw.replace(/[\s().-]/g, "");
  if (/^00\d+$/.test(compact)) return `+${compact.slice(2)}`;
  if (/^0\d{8,10}$/.test(compact)) return `+353${compact.slice(1)}`;
  if (/^\+\d{8,15}$/.test(compact)) return compact;
  return "";
}
export function formatBookingDate(value: string) {
  if (!value) return "";
  const date = new Date(`${value}T12:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-IE", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(date);
}
export const timeLabel = (value: string) =>
  TIME_OPTIONS.find((option) => option.value === value)?.label || "Not chosen";
export type EnquiryErrors = Partial<Record<keyof PodcastEnquiry, string>>;
const hasControlCharacter = (text: string) =>
  Array.from(text).some((char) => char.charCodeAt(0) < 32);
export function validateEnquiry(
  input: unknown,
  now = new Date(),
): {
  data: PodcastEnquiry;
  errors: EnquiryErrors;
  valid: boolean;
} {
  const source =
    input && typeof input === "object"
      ? (input as Record<string, unknown>)
      : {};
  const text = (key: string) =>
    typeof source[key] === "string" ? (source[key] as string).trim() : "";
  const data: PodcastEnquiry = {
    format: text("format") as PodcastEnquiry["format"],
    preferredDate: text("preferredDate"),
    backupDate: text("backupDate"),
    timeOfDay: text("timeOfDay") as PodcastEnquiry["timeOfDay"],
    name: text("name"),
    phone: text("phone"),
    email: text("email"),
    business: text("business"),
    website: text("website"),
    idea: text("idea"),
    availability: text("availability"),
    consent: source.consent === true,
  };
  const errors: EnquiryErrors = {};
  if (!["digital", "in_person"].includes(data.format))
    errors.format = "Choose digital or in person.";
  const preferredProblem = dateProblem(data.preferredDate, now);
  if (preferredProblem) errors.preferredDate = preferredProblem;
  if (data.backupDate) {
    const backupProblem = dateProblem(data.backupDate, now);
    if (backupProblem) errors.backupDate = backupProblem;
    else if (data.backupDate === data.preferredDate)
      errors.backupDate = "Pick a different backup date, or leave it blank.";
  }
  if (!TIME_OPTIONS.some((option) => option.value === data.timeOfDay))
    errors.timeOfDay = "Choose a time of day.";
  if (
    data.name.length < 2 ||
    data.name.length > 80 ||
    hasControlCharacter(data.name)
  )
    errors.name = "Enter your name (2–80 characters).";
  const phone = normalisePhone(data.phone);
  if (!phone)
    errors.phone = "Enter a phone number we can call, like 089 123 4567.";
  else data.phone = phone;
  if (
    data.email.length > 254 ||
    !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(data.email)
  )
    errors.email = "Enter an email address we can reply to.";
  if (data.business.length > 120 || hasControlCharacter(data.business))
    errors.business = "Keep the business or project name under 120 characters.";
  if (data.website) {
    try {
      const url = new URL(
        /^[a-z][a-z\d+.-]*:/i.test(data.website)
          ? data.website
          : `https://${data.website}`,
      );
      if (
        !["http:", "https:"].includes(url.protocol) ||
        !url.hostname.includes(".") ||
        url.username ||
        url.password ||
        data.website.length > 300
      )
        throw new Error("invalid");
      data.website = url.href;
    } catch {
      errors.website =
        "Enter a website such as example.com, or leave it blank.";
    }
  }
  if (
    data.idea.length < 12 ||
    data.idea.length > 1500 ||
    data.idea.includes("\0")
  )
    errors.idea =
      "Tell us a little about your episode idea (12–1,500 characters).";
  if (data.availability.length > 200 || data.availability.includes("\0"))
    errors.availability = "Keep this under 200 characters.";
  if (!data.consent)
    errors.consent = "Please agree that we can contact you about your enquiry.";
  return { data, errors, valid: Object.keys(errors).length === 0 };
}
export const recordingLabel = (format: string) =>
  format === "in_person"
    ? "In person — Galway"
    : format === "digital"
      ? "Digital — video call"
      : "Not chosen";
export function enquiryMessage(data: PodcastEnquiry) {
  return [
    "VANO Podcast — guest episode enquiry",
    "",
    `Recording: ${recordingLabel(data.format)}`,
    `First choice: ${formatBookingDate(data.preferredDate)} (${data.preferredDate}), ${timeLabel(data.timeOfDay)}`,
    ...(data.backupDate
      ? [`Backup: ${formatBookingDate(data.backupDate)} (${data.backupDate})`]
      : []),
    "",
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Reply email: ${data.email}`,
    ...(data.business ? [`Business / project: ${data.business}`] : []),
    ...(data.website ? [`Website: ${data.website}`] : []),
    "",
    "Episode idea:",
    data.idea,
    ...(data.availability ? ["", `Location / notes: ${data.availability}`] : []),
    "",
    ...(data.consent ? ["I agree to be contacted about this enquiry."] : []),
    "Next step: call the guest to confirm the time. This is not a confirmed booking until we agree it.",
  ].join("\n");
}
/** Short booking summary for a host WhatsApp message. */
export function enquirySms(data: PodcastEnquiry) {
  const when = `${formatBookingDate(data.preferredDate)} ${timeLabel(data.timeOfDay).toLowerCase()}`;
  const backup = data.backupDate
    ? `, or ${formatBookingDate(data.backupDate)}`
    : "";
  const idea = data.idea.length > 70 ? `${data.idea.slice(0, 67)}…` : data.idea;
  return `VANO Podcast booking: ${data.name} (${data.format === "in_person" ? "in person" : "video call"}) wants ${when}${backup}. Call ${data.phone} to confirm. "${idea}"`;
}
export function enquiryWhatsAppUrl(data: PodcastEnquiry) {
  return `https://wa.me/${BOOKING.whatsapp}?text=${encodeURIComponent(enquiryMessage(data))}`;
}
