<template>
  <div class="fixed top-16 w-72">
    <Listbox v-model="selectedValue" @update:modelValue="handleChange">
      <div class="relative mt-1">
        <ListboxButton
          class="relative w-full cursor-default rounded-lg bg-white py-2 pl-3 pr-10 text-left shadow-md focus:outline-none focus-visible:border-indigo-500 focus-visible:ring-2 focus-visible:ring-white/75 focus-visible:ring-offset-2 focus-visible:ring-offset-orange-300 sm:text-sm"
          :aria-label="ariaLabel"
        >
          <span class="block truncate">{{ selected.label }}</span>
          <span
            class="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2"
          >
            <ChevronUpDownIcon
              class="h-5 w-5 text-gray-400"
              aria-hidden="true"
            />
          </span>
        </ListboxButton>

        <transition
          leave-active-class="transition duration-100 ease-in"
          leave-from-class="opacity-100"
          leave-to-class="opacity-0"
        >
          <ListboxOptions
            class="absolute mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black/5 focus:outline-none sm:text-sm"
          >
            <ListboxOption
              v-slot="{ active, selected }"
              v-for="option in options"
              :key="option.value"
              :value="option"
              as="template"
            >
              <li
                :class="[
                  active ? 'bg-amber-100 text-amber-900' : 'text-gray-900',
                  'relative cursor-default select-none py-2 pl-10 pr-4',
                ]"
              >
                <span
                  :class="[
                    selected ? 'font-medium' : 'font-normal',
                    'block truncate',
                  ]"
                  >{{ option.label }}</span
                >
                <span
                  v-if="selected"
                  class="absolute inset-y-0 left-0 flex items-center pl-3 text-amber-600"
                >
                  <CheckIcon class="h-5 w-5" aria-hidden="true" />
                </span>
              </li>
            </ListboxOption>
          </ListboxOptions>
        </transition>
      </div>
    </Listbox>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import {
  Listbox,
  ListboxButton,
  ListboxOptions,
  ListboxOption,
} from '@headlessui/vue';
import CheckIcon from '@/components/Icons/CheckIcon.vue';
import ChevronUpDownIcon from '@/components/Icons/ChevronUpDownIcon.vue';

interface Option {
  label: string;
  value: string;
}

const props = defineProps({
  options: {
    type: Array as () => Option[],
    required: true,
    default: () => [],
  },
  modelValue: {
    type: String,
    default: '',
  },
  ariaLabel: {
    type: String,
    default: 'Select an option',
  },
});

const emit = defineEmits(['update:modelValue', 'change']);

const selectedValue = ref(
  props.options.find(option => option.value === props.modelValue) || props.options[0]
);

const selected = computed(() => selectedValue.value);

function handleChange(value: Option) {
  selectedValue.value = value;
  emit('update:modelValue', value.value);
  emit('change', value);
}
</script>

<style scoped>
/* Add custom styles if needed */
</style>
