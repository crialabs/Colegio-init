import { Footer } from '@kit/ui/marketing';
import { Trans } from '@kit/ui/trans';

import { AppLogo } from '~/components/app-logo';
import appConfig from '~/config/app.config';

export function SiteFooter() {
  return (
      <Footer
        logo={<AppLogo className="w-[85px] md:w-[95px]" />}
        description={<Trans i18nKey="marketing:footerDescription" />}
        copyright={
          <Trans
            i18nKey="marketing:copyright"
            values={{
              product: appConfig.name,
              year: new Date().getFullYear(),
            }}
          />
        }
        sections={[
          {
            heading: 'Institucional',
            links: [
              { label: 'Sobre', href: '/sobre' },
              { label: 'História', href: '/sobre/historia' },
              { label: 'Equipe', href: '/sobre/equipe' },
              { label: 'Missão & Visão', href: '/sobre/missao-visao' },
            ],
          },
          {
            heading: 'Cursos',
            links: [
              { label: 'Ver Todos', href: '/cursos' },
              { label: 'Ensino Médio', href: '/cursos/ensino-medio' },
              { label: 'Cursos Técnicos', href: '/cursos/tecnico' },
              { label: 'Graduação', href: '/cursos/graduacao' },
            ],
          },
          {
            heading: 'Admissão',
            links: [
              { label: 'Como Ingressar', href: '/admissao/processo-seletivo' },
              { label: 'Inscrição', href: '/admissao/inscricao' },
              { label: 'Bolsas', href: '/admissao/bolsas' },
              { label: 'FAQ', href: '/admissao/faq' },
            ],
          },
        ]}
      />
  );
}
