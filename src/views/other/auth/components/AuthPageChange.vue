<template>
  <div class="pt-12 pb-12 text-center">
    <p>
      {{
        model === AuthPageEnum.Login
          ? "Don't have an account?"
          : "Already have account?"
      }}
      <a
        @click="onChangeModel"
        class="font-semibold underline cursor-pointer"
      >
        {{ model === AuthPageEnum.Login ? "Register here." : "Login here." }}
      </a>
    </p>
  </div>
</template>
<script lang="ts" setup>
import { AuthPageEnum } from "../dataSet";

const model = defineModel<string>();

const onChangeModel = () => {
  console.log("Model changed");
    model.value = model.value === AuthPageEnum.Login ? AuthPageEnum.Register : AuthPageEnum.Login;
};
</script>
