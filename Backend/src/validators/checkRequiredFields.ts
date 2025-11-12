export default function checkRequiredFields(
  data: Record<string, any>,
  requiredFields: string[] = []
): string | null {
  for (const field of requiredFields) {
    const value = data[field];
    if (value === undefined || value === null || value === "") {
      return `${field} is required`;
    }
  }
  return null;
}
