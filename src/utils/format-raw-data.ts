export const formatRawData = (data: FormData) => {
  const formData = {}
  for (const [key, value] of data.entries()) {
    const numValue = value ? Number(value) : undefined
    const processedValue = Number.isSafeInteger(numValue) ? numValue : value

    if (formData[key]) {
      formData[key] = Array.isArray(formData[key]) ? [...formData[key], processedValue] : [formData[key], processedValue]
    } else {
      formData[key] = processedValue
    }
  }
  return formData
}
