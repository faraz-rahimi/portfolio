"use client";

import { GitForkIcon, Link2, Mail, ArrowUpRight } from "lucide-react";

const contacts = [
  {
    title: "Email",
    value: "fwebstack@gmail.com",
    description: "Let's talk about your ideas and opportunities.",
    href: "mailto:fwebstack@gmail.com",
    icon: Mail,
    external: false,
  },
  {
    title: "GitHub",
    value: "faraz-rahimi",
    description: "Explore my repositories and projects.",
    href: "https://github.com/faraz-rahimi",
    icon: GitForkIcon,
    external: true,
  },
  {
    title: "LinkedIn",
    value: "Faraz Rahimi",
    description: "Connect with me professionally.",
    href: "https://www.linkedin.com/in/faraz-rahimi-ab8560414/",
    icon: Link2,
    external: true,
  },
];

export default function ContactContent() {
  return (
    <section
      id="contact"
      className="min-h-100 w-full bg-background-blur py-12 text-foreground sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <header className="mb-10 text-center sm:mb-14">
          <span className="mb-3 block text-xs font-semibold tracking-[0.2em] text-primary sm:text-sm">
            GET IN TOUCH
          </span>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Let&apos;s Connect!
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
            Have a question, an idea, or an opportunity to collaborate? Feel
            free to reach out. I&apos;d be happy to connect with you!
          </p>
        </header>

        {/* Contact Cards */}
        <section
          aria-label="Contact information"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3"
        >
          {contacts.map((contact) => {
            const Icon = contact.icon;

            return (
              <a
                key={contact.title}
                href={contact.href}
                target={contact.external ? "_blank" : undefined}
                rel={contact.external ? "noopener noreferrer" : undefined}
                className="group flex min-w-0 flex-col rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 sm:p-6"
              >
                <div className="mb-5 flex items-center justify-between sm:mb-6">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary sm:size-12">
                    <Icon size={22} />
                  </div>

                  <ArrowUpRight
                    size={20}
                    className="text-muted-foreground transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary"
                  />
                </div>

                <h2 className="text-lg font-semibold">{contact.title}</h2>

                <p className="mt-2 break-all text-sm font-medium text-primary">
                  {contact.value}
                </p>

                <p className="mt-4 text-sm leading-6 text-muted-foreground">
                  {contact.description}
                </p>
              </a>
            );
          })}
        </section>

        {/* Footer */}
        <footer className="mt-12 text-center sm:mt-16">
          <p className="text-sm text-muted-foreground">
            Thanks for visiting my portfolio!
          </p>
        </footer>
      </div>
    </section>
  );
}
