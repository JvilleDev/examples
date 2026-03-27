<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import { Check, ChevronsUpDown } from 'lucide-vue-next'
import { countries } from '~/utils/countries'
import { cn } from '~/lib/utils'

interface Props {
  modelValue: string
  placeholder?: string
  required?: boolean
  class?: string
}

const props = defineProps<Props>()
const emit = defineEmits(['update:modelValue'])

const selectedCountry = ref(countries[0]) // Default to Colombia
const phoneNumber = ref('')
const open = ref(false)

// Initialize from modelValue if present
watch(() => props.modelValue, (newVal) => {
  if (newVal && !phoneNumber.value) {
    // Try to match dial code
    const matchingCountry = countries.find(c => newVal.startsWith(c.dial))
    if (matchingCountry) {
      selectedCountry.value = matchingCountry
      phoneNumber.value = newVal.replace(matchingCountry.dial, '').trim()
    } else {
      phoneNumber.value = newVal
    }
  }
}, { immediate: true })

// Emit updates
const fullNumber = computed(() => {
  if (!phoneNumber.value) return ''
  return `${selectedCountry.value.dial} ${phoneNumber.value}`.trim()
})

watch(fullNumber, (newVal) => {
  emit('update:modelValue', newVal)
})

const handleSelect = (country: typeof countries[0]) => {
  selectedCountry.value = country
  open.value = false
}
</script>

<template>
  <div :class="cn('flex gap-2', props.class)">
    <Popover v-model:open="open">
      <PopoverTrigger as-child>
        <Button
          variant="outline"
          role="combobox"
          :aria-expanded="open"
          class="w-[110px] h-12 justify-between bg-background/50 border-border/50 rounded-xl px-3"
        >
          <span class="flex items-center gap-2">
            <span class="text-xl">{{ selectedCountry.flag }}</span>
            <span class="text-xs font-semibold">{{ selectedCountry.dial }}</span>
          </span>
          <ChevronsUpDown class="ml-1 h-3 w-3 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent class="w-[200px] p-0 rounded-xl border-border/50 shadow-2xl overflow-hidden">
        <Command>
          <CommandInput placeholder="Buscar país..." class="h-9" />
          <CommandEmpty>No se encontró el país.</CommandEmpty>
          <CommandList class="max-h-[250px] overflow-y-auto">
            <CommandGroup>
              <CommandItem
                v-for="country in countries"
                :key="country.code"
                :value="country.name"
                @select="() => handleSelect(country)"
                class="flex items-center justify-between py-3 cursor-pointer"
              >
                <div class="flex items-center gap-3">
                  <span class="text-xl">{{ country.flag }}</span>
                  <div class="flex flex-col">
                    <span class="text-sm font-medium">{{ country.name }}</span>
                    <span class="text-xs text-muted-foreground">{{ country.dial }}</span>
                  </div>
                </div>
                <Check
                  v-if="selectedCountry.code === country.code"
                  class="h-4 w-4 text-primary"
                />
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>

    <Input
      type="tel"
      v-model="phoneNumber"
      :placeholder="props.placeholder || '300 123 4567'"
      :required="props.required"
      class="flex-1 h-12 bg-background/50 border-border/50 rounded-xl focus-visible:ring-primary"
    />
  </div>
</template>
