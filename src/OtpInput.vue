<script setup>
import { ref, watch } from "vue";

const props = defineProps({
  length: {
    type: Number,
    default: 4,
    validator: (value) => value >= 4 && value <= 8,
  },
  modelValue: {
    type: String,
    default: "",
  },
});
const emit = defineEmits(["update:modelValue"]);

const otp = ref(Array(props.length).fill(""));
const inputRefs = ref([]);

const updateValue = () => {
  emit("update:modelValue", otp.value.join(""));
};

const handleKeyDown = (e, index) => {
  if (
    !/^[0-9]{1}$/.test(e.key) &&
    e.key !== "Backspace" &&
    e.key !== "Delete" &&
    e.key !== "Tab" &&
    !e.metaKey
  ) {
    e.preventDefault();
  }

  if ((e.key === "Delete" || e.key === "Backspace") && !otp.value[index]) {
    if (index > 0) {
      otp.value[index - 1] = "";
      inputRefs.value[index - 1]?.focus();
      updateValue();
    }
  }
};

const handleInput = (index, value) => {
  otp.value[index] = value.slice(-1);
  updateValue();

  if (value && index < otp.value.length - 1) {
    inputRefs.value[index + 1]?.focus();
  }
};

const handleFocus = (target) => {
  target.select();
};

const handlePaste = (e) => {
  e.preventDefault();
  const text = e.clipboardData.getData("text");

  if (!new RegExp(`^[0-9]{${otp.value.length}}$`).test(text)) return;

  otp.value = text.split("");
  updateValue();
  inputRefs.value[otp.value.length - 1]?.focus();
};

// Reset OTP if length changes
watch(
  () => props.length,
  (newLength) => {
    otp.value = Array(newLength).fill("");
    inputRefs.value = [];
  }
);
</script>

<template>
  <div class="flex gap-2">
    <input
      v-for="(digit, index) in otp"
      :key="index"
      :ref="(el) => (inputRefs[index] = el)"
      type="text"
      maxlength="1"
      class="shadow-xs flex w-[64px] items-center justify-center rounded-lg border border-stroke bg-white p-2 text-center text-2xl font-medium text-gray-5 outline-none sm:text-4xl dark:border-dark-3 dark:bg-white/5"
      :value="digit"
      @input="handleInput(index, $event.target.value)"
      @keydown="handleKeyDown($event, index)"
      @focus="handleFocus($event.target)"
      @paste="handlePaste($event)"
    />
  </div>
</template>
