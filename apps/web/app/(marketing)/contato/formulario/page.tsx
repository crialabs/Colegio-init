// app/(marketing)/contato/formulario/page.tsx
import { Mail, Phone, MapPin } from 'lucide-react'
import { ContactForm } from '~/components/shared/contact-form'
import { Container } from '~/components/shared/container'
import { SectionHead } from '~/components/shared/section-header'


export default function ContatoPage() {
  return (
    <section className="py-12 md:py-16">
      <Container>
        <SectionHead
          title="Entre em contato"
          description="Tiraremos todas as suas dúvidas"
          centered={false}
          className="mb-10"
        />

        <div className="grid gap-10 lg:grid-cols-3">
          {/* Informações */}
          <div className="space-y-6">
            {[
              {
                icon: Phone,
                label: 'Telefone',
                value: '(31) 3555-1234',
                href: 'tel:+553135551234',
              },
              {
                icon: Mail,
                label: 'Email',
                value: 'contato@villarica.edu.br',
                href: 'mailto:contato@villarica.edu.br',
              },
              {
                icon: MapPin,
                label: 'Localização',
                value: 'Ouro Preto, MG',
              },
            ].map((info, i) => {
              const Icon = info.icon
              return (
                <div key={i} className="flex gap-4">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary flex-shrink-0">
                    <Icon className="size-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm">{info.label}</h3>
                    {info.href ? (
                      <a href={info.href} className="text-sm text-muted-foreground hover:text-foreground">
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-sm text-muted-foreground">{info.value}</p>
                    )}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Formulário */}
          <div className="lg:col-span-2 bg-muted/40 p-6 rounded-lg border">
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  )
}
