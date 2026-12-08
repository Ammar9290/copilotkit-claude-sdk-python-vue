/** "Convert a custom catalog" — the Vue tab's "After", verbatim (mounted by Demo.vue).
 * `z`, `Airport` and `Arrow` are never imported or defined on the page: FINDINGS.md. */
import {
  createGenerativeUI,
  standardUI,
} from "@copilotkit/vue/v2/generative-ui";

export const appUI = createGenerativeUI({
  id: "acme/flights@1",
  extends: [standardUI],
  components: {
    Airport: {
      component: Airport,
      description: "An airport by IATA code, with its city under it.",
      props: z.object({ code: z.string(), city: z.string() }),
    },
    Arrow: { component: Arrow, description: "An arrow between two airports." },
  },
});
