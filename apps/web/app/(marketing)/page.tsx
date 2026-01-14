import { PageBody } from '@kit/ui/page';

import { withI18n } from '~/lib/i18n/with-i18n';

import { AdmissionMethods } from './_components/home/admission-methods';
import AreasFormacao from './_components/home/areas';
import { Financing } from './_components/home/financing';
import { Hero } from './_components/home/hero';
import { HighlightCourses } from './_components/home/highlight-courses';
import { Metrics } from './_components/home/metrics';
import { NewsSection } from './_components/home/news';
import { Opportunities } from './_components/home/opportunities';
import { WhyUs } from './_components/home/why-us';

function Home() {
  return (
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
  );
}

export default withI18n(Home);
