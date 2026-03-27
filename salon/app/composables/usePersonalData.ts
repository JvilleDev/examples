import { ref, onMounted } from 'vue'

export const usePersonalData = () => {
  const name = ref('Johann')
  const phoneNumber = ref('573024040893')
  const isLoading = ref(true)

  const fetchData = async () => {
    try {
      const response = await fetch('https://db.jville.dev/items/personal_data')
      const result = await response.json()
      if (result.data) {
        // Assuming we take the first item
        const data = Array.isArray(result.data) ? result.data[0] : result.data
        if (data.name) name.value = data.name
        if (data.phone_number) phoneNumber.value = data.phone_number
      }
    } catch (error) {
      console.error('Error fetching personal data:', error)
    } finally {
      isLoading.value = false
    }
  }

  onMounted(() => {
    fetchData()
  })

  const generateWhatsappUrl = (customMessage: string = '') => {
    const greeting = `¡Hola, ${name.value}! Estoy probando la web demo del salón de belleza.`
    const optionalSection = customMessage ? `\n=== MENSAJE OPCIONAL ===\n${customMessage}` : ''
    const fullMessage = encodeURIComponent(`${greeting}${optionalSection}`)
    return `https://wa.me/${phoneNumber.value}?text=${fullMessage}`
  }

  return {
    name,
    phoneNumber,
    isLoading,
    generateWhatsappUrl
  }
}
