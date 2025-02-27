<template>
  <div className="sm:grid sm:grid-cols-3 sm:items-start sm:gap-4 sm:py-6">
    <label
      :htmlFor="id"
      className="block text-sm font-medium leading-6 text-gray-900 sm:pt-1.5"
    >
      {{ label }}
    </label>
    <div className="mt-2 sm:col-span-2 sm:mt-0">
      <input
        :id="id"
        :name="name"
        :type="type"
        :placeholder="placeholder"
        :value="modelValue"
        @input="$emit('update:modelValue', $event.target.value)"
        className="block w-full rounded-md border-0 py-1.5 pl-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:outline-none focus:ring-indigo-600 sm:max-w-md sm:text-sm sm:leading-6"
      />
    </div>
  </div>
</template>

<script setup>
defineProps({
  id: {
    type: String,
    required: true
  },
  name: {
    type: String,
    required: true
  },
  type: {
    type: String,
    default: 'text'
  },
  label: {
    type: String,
    required: true
  },
  placeholder: {
    type: String,
    default: ''
  },
  modelValue: {
    type: [String, Number],
    default: ''
  }
})

defineEmits(['update:modelValue'])
</script>
