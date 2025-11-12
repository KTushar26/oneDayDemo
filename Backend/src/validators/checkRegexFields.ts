export default function checkRegexFields(
  data: Record<string, any>,
  regexRules: Record<string, RegExp>
): string | null {
  for (const field in regexRules) {
    let value;
    
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      value = data[parent]?.[child];
    } else {
      value = data[field];
    }

    if (value !== undefined && value !== null && value !== '') {
      if (!regexRules[field].test(value)) {
        return `${field} is invalid`;
      }
    }
  }
  return null;
}
