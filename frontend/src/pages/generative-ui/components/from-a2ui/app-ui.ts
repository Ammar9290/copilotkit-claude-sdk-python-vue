// "Convert a custom catalog" (Vue tab), "After", verbatim apart from the ADDED imports. The page uses
// `z`, `Airport` and `Arrow` without importing or defining them: Airport and Arrow are the reader's
// existing renderers ("Your renderers stay as they are"), so they are harness stand-ins here.
import { z } from "zod"; // ADDED: not imported on the page
import Airport from "./Airport.vue"; // ADDED: stand-in for the reader's existing renderer
import Arrow from "./Arrow.vue"; // ADDED: stand-in for the reader's existing renderer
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
