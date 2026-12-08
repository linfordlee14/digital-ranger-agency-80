import type { Metadata } from "next";
import Image from "next/image";

import {
  ArrowRight,
  Check,
  Cloud,
  Database,
  ExternalLink,
  Globe2,
  ImageIcon,
  MessageCircle,
  Search,
  Server,
  ShieldCheck,
  Store,
  Wrench,
} from "lucide-react";

import { SectionHeading } from "@/components/home/section-heading";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Container, Section } from "@/components/ui/layout";
import { TextLink } from "@/components/ui/link";
import { Body, Display, Eyebrow, Heading, SmallText } from "@/components/ui/typography";

export const metadata: Metadata = {
  alternates: {
    canonical: "/case-studies/myfita",
  },
  description:
    "Explore MyFita, formerly PartMartHub, a live automotive-parts marketplace connecting buyers, mechanics, and vendors.",
  openGraph: {
    description:
      "Explore MyFita, formerly PartMartHub, a live automotive-parts marketplace connecting buyers, mechanics, and vendors.",
    title: "MyFita Case Study",
    type: "article",
    url: "/case-studies/myfita",
  },
  title: "MyFita Case Study",
};

const capabilities = [
  {
    description: "Browse public categories and listings for automotive parts.",
    icon: Search,
    title: "Discover parts",
  },
  {
    description: "Review the part details visible on a public listing.",
    icon: Check,
    title: "Review listings",
  },
  {
    description: "See available specification and compatibility information.",
    icon: ShieldCheck,
    title: "Check context",
  },
  {
    description: "Open a public vendor profile and its available parts.",
    icon: Store,
    title: "View vendors",
  },
  {
    description: "Use the available direct vendor contact options.",
    icon: MessageCircle,
    title: "Connect directly",
  },
];

const stack = [
  { description: "The web experience for the public marketplace.", icon: Globe2, title: "Next.js" },
  { description: "The application logic behind marketplace actions.", icon: Server, title: "Node.js" },
  { description: "Structured marketplace and product information.", icon: Database, title: "PostgreSQL" },
  { description: "Managed product and listing media.", icon: ImageIcon, title: "Cloudinary" },
  { description: "Hosting and delivery for the live application.", icon: Cloud, title: "Railway" },
];

const results = [
  {
    description: "Vendors marked as verified in the operations dashboard, not all registered users.",
    label: "Verified vendors",
    value: "210",
  },
  {
    description: "Listings shown as live in the selected dashboard view.",
    label: "Live listings",
    value: "1,389",
  },
  {
    description: "Recorded contact actions. This is not a count of completed sales.",
    label: "Contact actions",
    value: "74",
  },
  {
    description: "Searches where no matching listing was shown.",
    label: "Zero-result searches",
    value: "141",
  },
];

function ArtworkCaption({ children, href }: { children: React.ReactNode; href: string }) {
  return (
    <figcaption className="border-t border-border px-5 py-3 text-xs leading-5 text-muted-foreground sm:px-6">
      {children}{" "}
      <TextLink href={href} rel="noopener noreferrer" target="_blank">
        View full-size illustration (opens in a new tab)
      </TextLink>
    </figcaption>
  );
}

export default function MyFitaCaseStudyPage() {
  return (
    <main id="main-content">
      <Section className="overflow-hidden bg-muted/60 py-14 sm:py-20 lg:py-24">
        <Container>
          <TextLink className="inline-flex" href="/case-studies">
            Case studies
            <ArrowRight aria-hidden="true" className="ml-2 size-4 rotate-180" />
          </TextLink>
          <div className="mt-8 grid items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(24rem,1.1fr)] lg:gap-16">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-3">
                <Eyebrow>Case study · Automotive marketplace</Eyebrow>
                <Badge variant="success">Live and in use</Badge>
              </div>
              <Display className="mt-4">Connecting Ghana&apos;s automotive parts marketplace.</Display>
              <Body className="mt-6 max-w-2xl text-lg leading-8">
                MyFita, formerly PartMartHub, is an automotive parts marketplace connecting mechanics, buyers, and vendors. I scoped the product, owned its direction, and built its frontend and backend.
              </Body>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <ButtonLink href="/assessment?source=case-study-myfita" size="large">
                  Book an Automation Audit
                  <ArrowRight aria-hidden="true" className="size-4" />
                </ButtonLink>
                <ButtonLink aria-label="Visit the live MyFita platform (opens in a new tab)" href="https://myfita.com" rel="noopener noreferrer" size="large" target="_blank" variant="secondary">
                  Visit the Live Platform
                  <ExternalLink aria-hidden="true" className="size-4" />
                </ButtonLink>
                <ButtonLink href="https://wa.me/27613960466" rel="noopener noreferrer" size="large" target="_blank" variant="secondary">
                  <MessageCircle aria-hidden="true" className="size-4" />
                  Chat with Linfy on WhatsApp
                </ButtonLink>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">Have a question before booking? Message us directly on WhatsApp.</p>
            </div>
            <figure className="overflow-hidden rounded-xl border border-border bg-card shadow-card">
              <Image
                alt="Illustrative MyFita marketplace composition showing desktop parts search and anonymised listing cards"
                className="h-auto w-full"
                height={900}
                priority
                sizes="(max-width: 1023px) calc(100vw - 2.5rem), 54vw"
                src="/case-studies/myfita/hero-marketplace.svg"
                width={1600}
              />
              <ArtworkCaption href="/case-studies/myfita/hero-marketplace.svg">
                Illustrative interface composition based on public MyFita screens. Marketplace details are anonymised.
              </ArtworkCaption>
            </figure>
          </div>
        </Container>
      </Section>

      <Section aria-labelledby="problem-heading">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div>
              <Eyebrow>The problem</Eyebrow>
              <Heading as="h2" className="mt-3" id="problem-heading">Finding the right part should not start with calling around.</Heading>
            </div>
            <div className="max-w-2xl">
              <Body>
                Mechanics and buyers need enough information to decide whether a part is worth pursuing. When parts, condition, compatibility, and vendor details are difficult to see in one place, the search becomes slower and less clear.
              </Body>
              <Body className="mt-5">
                Vendors also need a practical way to present available stock to people already looking for it. MyFita brings those public discovery paths into one marketplace without presenting contact as a completed purchase.
              </Body>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-muted/60" aria-labelledby="solution-heading">
        <Container>
          <SectionHeading
            description="The public marketplace brings parts discovery, listing context, vendor profiles, and direct contact options together in a clear browsing experience."
            eyebrow="The solution"
            id="solution-heading"
            title="One place to discover parts and the vendors behind them."
          />
          <figure className="mt-10 overflow-hidden rounded-xl border border-border bg-card shadow-card">
            <Image
              alt="Illustrative MyFita marketplace search results with anonymised parts listings, condition tags, and vendor context"
              className="h-auto w-full"
              height={960}
              sizes="(max-width: 1279px) calc(100vw - 2.5rem), 72rem"
              src="/case-studies/myfita/marketplace-discovery.svg"
              width={1440}
            />
            <ArtworkCaption href="/case-studies/myfita/marketplace-discovery.svg">
              Illustrative marketplace discovery composition recreated from verified public interface patterns.
            </ArtworkCaption>
          </figure>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            {capabilities.map((capability) => {
              const Icon = capability.icon;
              return (
                <Card className="h-full shadow-none" key={capability.title}>
                  <CardHeader>
                    <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                      <Icon aria-hidden="true" className="size-5 text-brand-blue" />
                    </div>
                    <CardTitle className="mt-4">{capability.title}</CardTitle>
                    <CardDescription>{capability.description}</CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </Container>
      </Section>

      <Section aria-labelledby="vendor-heading">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Eyebrow>Vendor context</Eyebrow>
              <Heading as="h2" className="mt-3" id="vendor-heading">A public profile gives a part more useful context.</Heading>
              <Body className="mt-5">
                Public vendor profiles show the shop context, available parts, location, verification state where displayed, and direct contact options. Buyers and mechanics can review that information before deciding whether to continue the conversation.
              </Body>
              <div className="mt-7 rounded-xl border border-brand-blue/35 bg-primary/5 p-5">
                <div className="flex items-start gap-3">
                  <ShieldCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand-blue" />
                  <SmallText className="text-foreground">The public flow leads to vendor contact. It does not claim payment, delivery, order tracking, or a completed transaction.</SmallText>
                </div>
              </div>
            </div>
            <figure className="overflow-hidden rounded-xl border border-border bg-card shadow-card">
              <Image
                alt="Illustrative anonymised MyFita public vendor profile with verification, shop context, and direct contact options"
                className="h-auto w-full"
                height={960}
                sizes="(max-width: 1023px) calc(100vw - 2.5rem), 62vw"
                src="/case-studies/myfita/vendor-experience.svg"
                width={1440}
              />
              <ArtworkCaption href="/case-studies/myfita/vendor-experience.svg">
                Illustrative public vendor profile. It does not depict the private vendor dashboard.
              </ArtworkCaption>
            </figure>
          </div>
        </Container>
      </Section>

      <Section className="bg-muted/60" aria-labelledby="workflow-heading">
        <Container>
          <SectionHeading
            align="center"
            description="The public marketplace journey stays clear about its boundaries: users browse, review listing context, and choose whether to contact a vendor directly."
            eyebrow="How it works"
            id="workflow-heading"
            title="Discover, review, and connect directly."
          />
          <figure className="mt-10 overflow-hidden rounded-xl border border-border bg-card shadow-card">
            <Image
              alt="Illustrative three-stage MyFita buyer journey: discover parts, review listing information, and connect with a vendor"
              className="h-auto w-full"
              height={800}
              sizes="(max-width: 1279px) calc(100vw - 2.5rem), 72rem"
              src="/case-studies/myfita/buyer-journey.svg"
              width={1600}
            />
            <ArtworkCaption href="/case-studies/myfita/buyer-journey.svg">
              Illustrative public journey. No automated matching, payment, delivery, or order completion is shown.
            </ArtworkCaption>
          </figure>
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              ["01", "Discover", "Browse categories or search for automotive parts."],
              ["02", "Review", "Inspect listing information, price, condition, vehicle compatibility, and vendor details."],
              ["03", "Connect", "Use the available vendor contact options to continue the purchase conversation directly."],
            ].map(([number, title, description]) => (
              <li className="rounded-xl border border-border bg-card p-6" key={number}>
                <span className="flex size-9 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-brand-blue">{number}</span>
                <Heading as="h3" className="mt-5">{title}</Heading>
                <SmallText className="mt-3">{description}</SmallText>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section aria-labelledby="mobile-heading">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-16">
            <figure className="order-2 overflow-hidden rounded-xl border border-border bg-card shadow-card lg:order-1">
              <Image
                alt="Illustrative MyFita responsive mobile screens showing search, marketplace results, product details, and bottom navigation"
                className="h-auto w-full"
                height={900}
                sizes="(max-width: 1023px) calc(100vw - 2.5rem), 62vw"
                src="/case-studies/myfita/mobile-experience.svg"
                width={1600}
              />
              <ArtworkCaption href="/case-studies/myfita/mobile-experience.svg">
                Illustrative mobile interface composition based on public MyFita mobile screens.
              </ArtworkCaption>
            </figure>
            <div className="order-1 flex flex-col justify-center lg:order-2">
              <Eyebrow>Mobile experience</Eyebrow>
              <Heading as="h2" className="mt-3" id="mobile-heading">Parts discovery remains clear on a smaller screen.</Heading>
              <Body className="mt-5">
                The public marketplace supports responsive browsing on mobile, including its homepage search experience, marketplace results, product presentation, and compact mobile navigation.
              </Body>
              <ul className="mt-7 space-y-3">
                {[
                  "Search and browse patterns scale down without losing the main discovery path.",
                  "Listing cards preserve condition, price, and vendor context in a single-column layout.",
                  "Product details remain available before a buyer chooses to contact a vendor.",
                ].map((item) => (
                  <li className="flex gap-3 text-sm leading-6 text-foreground" key={item}>
                    <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-brand-blue" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-muted/60" aria-labelledby="stack-heading">
        <Container>
          <SectionHeading
            description="The implementation combines a modern web application, structured marketplace data, media management, and live hosting."
            eyebrow="Technology stack"
            id="stack-heading"
            title="Built for a live marketplace experience."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {stack.map((item) => {
              const Icon = item.icon;
              return (
                <Card className="h-full" key={item.title}>
                  <CardHeader className="flex-row items-start gap-4 space-y-0 xl:flex-col xl:gap-0 xl:space-y-2">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <Icon aria-hidden="true" className="size-5 text-brand-blue" />
                    </div>
                    <div>
                      <CardTitle>{item.title}</CardTitle>
                      <CardDescription className="mt-2">{item.description}</CardDescription>
                    </div>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </Container>
      </Section>

      <Section aria-labelledby="results-heading">
        <Container>
          <SectionHeading
            description="All-time operational figures from the MyFita dashboard. They show marketplace availability and activity, not completed sales or revenue."
            eyebrow="Results"
            id="results-heading"
            title="Live marketplace activity, recorded over time."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {results.map((result) => (
              <Card className="h-full border-brand-blue/25 bg-card shadow-none" key={result.label}>
                <CardHeader>
                  <p className="font-display text-4xl font-semibold leading-none tracking-[-0.035em] text-brand-blue sm:text-5xl">{result.value}</p>
                  <CardTitle className="mt-5">{result.label}</CardTitle>
                  <CardDescription className="mt-3">{result.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
          <SmallText className="mt-6">All-time figures from the MyFita operations dashboard.</SmallText>
        </Container>
      </Section>

      <Section className="bg-slate-900 text-white" aria-labelledby="myfita-cta-heading">
        <Container className="max-w-4xl text-center">
          <Eyebrow className="text-brand-green">Start with the workflow</Eyebrow>
          <Heading as="h2" className="mt-3 text-white" id="myfita-cta-heading">Could a clearer marketplace workflow make your business easier to run?</Heading>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-300">
            An Automation Audit is Linfy&apos;s current starting point for understanding one workflow before deciding whether a technical next step is appropriate.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href="/assessment?source=case-study-myfita-final" size="large">
              Book an Automation Audit
              <ArrowRight aria-hidden="true" className="size-4" />
            </ButtonLink>
            <ButtonLink href="https://wa.me/27613960466" rel="noopener noreferrer" size="large" target="_blank" variant="secondary">
              <MessageCircle aria-hidden="true" className="size-4" />
              Chat with Linfy on WhatsApp
            </ButtonLink>
          </div>
        </Container>
      </Section>
    </main>
  );
}
