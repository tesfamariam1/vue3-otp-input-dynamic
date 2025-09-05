import { ref as f, watch as h, createElementBlock as s, openBlock as p, Fragment as x, renderList as w } from "vue";
const b = { class: "flex gap-2" }, D = ["value", "onInput", "onKeydown"], _ = {
  __name: "OtpInput",
  props: {
    length: {
      type: Number,
      default: 4,
      validator: (n) => n >= 4 && n <= 8
    },
    modelValue: {
      type: String,
      default: ""
    }
  },
  emits: ["update:modelValue"],
  setup(n, { emit: d }) {
    const c = n, i = d, l = f(Array(c.length).fill("")), o = f([]), r = () => {
      i("update:modelValue", l.value.join(""));
    }, m = (e, t) => {
      !/^[0-9]{1}$/.test(e.key) && e.key !== "Backspace" && e.key !== "Delete" && e.key !== "Tab" && !e.metaKey && e.preventDefault(), (e.key === "Delete" || e.key === "Backspace") && !l.value[t] && t > 0 && (l.value[t - 1] = "", o.value[t - 1]?.focus(), r());
    }, v = (e, t) => {
      l.value[e] = t.slice(-1), r(), t && e < l.value.length - 1 && o.value[e + 1]?.focus();
    }, g = (e) => {
      e.select();
    }, y = (e) => {
      e.preventDefault();
      const t = e.clipboardData.getData("text");
      new RegExp(`^[0-9]{${l.value.length}}$`).test(t) && (l.value = t.split(""), r(), o.value[l.value.length - 1]?.focus());
    };
    return h(
      () => c.length,
      (e) => {
        l.value = Array(e).fill(""), o.value = [];
      }
    ), (e, t) => (p(), s("div", b, [
      (p(!0), s(x, null, w(l.value, (k, u) => (p(), s("input", {
        key: u,
        ref_for: !0,
        ref: (a) => o.value[u] = a,
        type: "text",
        maxlength: "1",
        class: "shadow-xs flex w-[64px] items-center justify-center rounded-lg border border-stroke bg-white p-2 text-center text-2xl font-medium text-gray-5 outline-none sm:text-4xl dark:border-dark-3 dark:bg-white/5",
        value: k,
        onInput: (a) => v(u, a.target.value),
        onKeydown: (a) => m(a, u),
        onFocus: t[0] || (t[0] = (a) => g(a.target)),
        onPaste: t[1] || (t[1] = (a) => y(a))
      }, null, 40, D))), 128))
    ]));
  }
}, B = {
  install(n) {
    n.component("OtpInput", _);
  }
};
export {
  _ as OtpInput,
  B as default
};
