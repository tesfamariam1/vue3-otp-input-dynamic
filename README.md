# Vue 3 OTP Input

A lightweight, flexible OTP input component for Vue 3.

## Install

```bash
npm i vue3-otp-input-dynamic
# or
yarn add vue3-otp-input-dynamic
```

## Usage

### Plugin style

```js
import { createApp } from "vue";
import App from "./App.vue";
import Vue3OtpInput from "vue3-otp-input-dynamic";

const app = createApp(App);
app.use(Vue3OtpInput);
app.mount("#app");
```

### On-demand component

```vue
<script setup>
import { ref } from "vue";
import { OtpInput } from "vue3-otp-input-dynamic";

const otp = ref("");
</script>
```

### Inside your template

```vue
<template>
  <OtpInput v-model="otp" :length="6" />
  <p>Entered OTP: {{ otp }}</p>
</template>
```

## Props

| Prop      | Type   | Default | Description                    |
| --------- | ------ | ------- | ------------------------------ |
| `length`  | Number | 6       | Number of digits, min 4, max 8 |
| `v-model` | String | ""      | The OTP value                  |

## Features

- Auto focus next field
- Backspace support
- Paste full OTP
- Customizable length

---

## Repository

[GitHub Source Code](https://github.com/tesfamariam1/vue3-otp-input-dynamic)

## LICENSE

[MIT](https://choosealicense.com/licenses/mit/)

## Appendix

- Works for Vue 3 projects only
- Minimum OTP length: 4 digits, Maximum: 8 digits
- Supports keyboard navigation, paste, and auto-focus
- Can be used as a plugin (global) or as a local component
- **Demo Video:** [Watch on YouTube](https://youtu.be/SX0SEmbhR8g)
