import { faKitchenSet, faChartLine, faBowlFood } from "@fortawesome/free-solid-svg-icons";
import { ROUTES } from "@/lib/routes";

export type SurveyDef = {
  id: string;
  formId: string;
  title: string;
  description: string;
  src: string;
  height: number;
  icon: typeof faKitchenSet;
  to: string;
  next?: { label: string; to: string };
};

export const SURVEYS: SurveyDef[] = [
  {
    id: "vendor-survey-part-1",
    formId: "xXEv1J",
    title: "Vendor Survey \u2013 Part 1",
    description:
      "For home cooks, caterers, restaurants, bakeries, dessert businesses, and other food entrepreneurs. Share your business journey, challenges, and experiences.",
    src: "https://tally.so/embed/xXEv1J?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1",
    height: 4512,
    icon: faKitchenSet,
    to: ROUTES.surveyVendor1,
    next: { label: "Continue to Part 2", to: ROUTES.surveyVendor2 },
  },
  {
    id: "vendor-survey-part-2",
    formId: "obYQNX",
    title: "Vendor Survey \u2013 Part 2",
    description:
      "If you\u2019ve completed Part 1, continue with Part 2. This survey explores business growth, customer acquisition, trust, operations, and the tools that would help your business succeed.",
    src: "https://tally.so/embed/obYQNX?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1",
    height: 4788,
    icon: faChartLine,
    to: ROUTES.surveyVendor2,
  },
  {
    id: "consumer-survey",
    formId: "0Qzyr9",
    title: "Consumer Behaviour Survey",
    description:
      "For anyone who enjoys ordering food. Help us understand how people discover food businesses, what builds trust, and what makes ordering food a great experience.",
    src: "https://tally.so/embed/0Qzyr9?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1",
    height: 5913,
    icon: faBowlFood,
    to: ROUTES.surveyConsumer,
  },
] as const;
