import { WorkIds } from "work/lib/work.constants";
import { FC } from "react";
import { TWorkCompany } from "work/lib/work.types";

import dynamic from "next/dynamic";

const About = dynamic(() => import("./about")) as FC;
import { mtu } from "work/companies/idt/mtu";

export const idt: TWorkCompany = {
  id: WorkIds.idt,
  title: "IDT Corporation",
  tabs: [
    {
      id: "about",
      title: "About",
      component: About,
    },
    mtu
  ],
};
