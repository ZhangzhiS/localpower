<template>
  <Combobox v-model="selected" :disabled="disabled">
    <div class="relative mt-1 sm:max-w-md">
      <div
        class="relative w-full cursor-default overflow-hidden rounded-lg bg-white text-left shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-indigo-600 sm:text-sm"
        :class="{
          'bg-gray-100': disabled,
          'cursor-not-allowed': disabled
        }"
      >
        <ComboboxInput
          class="w-full border-none py-2 pl-3 pr-10 text-sm leading-5 text-gray-900 focus:ring-0 disabled:bg-gray-100 disabled:cursor-not-allowed"
          :displayValue="(option: any) => option?.label || ''"
          @change="query = $event.target.value"
          :placeholder="placeholder"
          :disabled="disabled"
        />
        <ComboboxButton
          class="absolute inset-y-0 right-0 flex items-center pr-2"
          :disabled="disabled"
        >
          <ChevronUpDownIcon class="h-5 w-5 text-gray-400" aria-hidden="true" />
        </ComboboxButton>
      </div>
      <TransitionRoot
        leave="transition ease-in duration-100"
        leaveFrom="opacity-100"
        leaveTo="opacity-0"
        @after-leave="query = ''"
      >
        <ComboboxOptions
          class="absolute mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black/5 focus:outline-none sm:text-sm sm:max-w-md"
        >
          <div
            v-if="filteredOptions.length === 0"
            class="relative cursor-default select-none px-4 py-2 text-gray-700"
          >
            {{ emptyText }}
          </div>

          <ComboboxOption
            v-for="option in filteredOptions"
            as="template"
            :key="option.value"
            :value="option"
            v-slot="{ selected, active }"
            :disabled="option.disabled"
          >
            <li
              class="relative cursor-default select-none py-2 pl-10 pr-4"
              :class="{
                'bg-teal-600 text-white': active,
                'text-gray-900': !active,
                'opacity-50 cursor-not-allowed': option.disabled
              }"
            >
              <span
                class="block truncate"
                :class="{
                  'font-medium': selected,
                  'font-normal': !selected,
                }"
              >
                {{ option.label }}
              </span>
              <span
                v-if="selected"
                class="absolute inset-y-0 left-0 flex items-center pl-3"
                :class="{
                  'text-white': active,
                  'text-teal-600': !active,
                }"
              >
                <CheckIcon class="h-5 w-5" aria-hidden="true" />
              </span>
            </li>
          </ComboboxOption>
        </ComboboxOptions>
      </TransitionRoot>
    </div>
  </Combobox>
</template>

<script setup lang="ts">
import { computed, ref, watch } from "vue";
import {
  Combobox,
  ComboboxInput,
  ComboboxButton,
  ComboboxOptions,
  ComboboxOption,
  TransitionRoot,
} from "@headlessui/vue";
import CheckIcon from "@/components/Icons/CheckIcon.vue";
import ChevronUpDownIcon from "@/components/Icons/ChevronUpDownIcon.vue";

export interface Option {
  label: string;
  value: string;
  disabled?: boolean;
}

const props = defineProps({
  modelValue: {
    type: Object as () => Option | null,
    default: null
  },
  options: {
    type: Array as () => Option[],
    required: true,
  },
  placeholder: {
    type: String,
    default: '请选择'
  },
  disabled: {
    type: Boolean,
    default: false
  },
  emptyText: {
    type: String,
    default: '没有可选项'
  },
  filterFn: {
    type: Function,
    default: (option: Option, query: string) => 
      option.label.toLowerCase().includes(query.toLowerCase())
  }
});

const emit = defineEmits(['update:modelValue']);

const query = ref("");
const selected = ref(props.modelValue);

watch(selected, (newVal) => {
  emit('update:modelValue', newVal);
});

const filteredOptions = computed(() => {
  if (query.value === "") {
    return props.options;
  }
  return props.options.filter(option => 
    props.filterFn(option, query.value)
  );
});
</script>
