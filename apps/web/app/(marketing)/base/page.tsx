import { Hero } from "../_components/home/hero";
import { AdmissionMethods } from "../_components/home/admission-methods";
import { Financing } from "../_components/home/financing";
import { HighlightCourses } from "../_components/home/highlight-courses";
import { Metrics } from "../_components/home/metrics";
import { NewsSection } from "../_components/home/news";
import { Opportunities } from "../_components/home/opportunities";
import { WhyUs } from "../_components/home/why-us";
import AreasFormacao from "../_components/home/areas";

export default function HomePage() {
    return (
        <div className={'mt-4 flex flex-col space-y-24 py-14'}>
            <div className={'container mx-auto'}>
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
        </div>
    )
  }
