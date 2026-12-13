export function formatDateRange(startDate: string, endDate: string): string {
  const formatDate = (value: string) => {
    if (value === "Present") return "Sekarang";
    const [year, month] = value.split("-");
    if (!month) return year;
    const label = new Intl.DateTimeFormat("id-ID", {
      month: "short",
      timeZone: "UTC",
    }).format(new Date(Date.UTC(Number(year), Number(month) - 1, 1)));
    return `${label} ${year}`;
  };

  return `${formatDate(startDate)} – ${formatDate(endDate)}`;
}
