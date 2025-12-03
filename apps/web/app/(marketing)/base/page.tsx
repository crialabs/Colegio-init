import { Hero } from "../_components/home/hero";
import { AdmissionMethods } from "../_components/home/admission-methods";
import { Financing } from "../_components/home/financing";
import { HighlightCourses } from "../_components/home/highlight-courses";
import { Metrics } from "../_components/home/metrics";
import { NewsSection } from "../_components/home/news";
import { Opportunities } from "../_components/home/opportunities";
import { WhyUs } from "../_components/home/why-us";
import AreasFormacao from "../_components/home/areas";
import { PageBody } from "@kit/ui/page";
import { SitePageHeader } from "../_components/site-page-header";

export default function HomePage() {
    return (
        <>
            <PageBody>
                <div className="flex flex-col space-y-24">
                    <Hero />
                    <Opportunities />
                    <HighlightCourses />
                    <WhyUs />
                    <AreasFormacao />
                    <AdmissionMethods />
                    <NewsSection />
                    <Financing />
                    <Metrics />
                </div>
            </PageBody>
        </>
    )
  }
