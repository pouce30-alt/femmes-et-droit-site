
"use client";
import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, ExternalLink, ArrowRight, Shield } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Toaster } from "@/components/ui/toaster";
import { useToast } from "@/components/ui/use-toast";

const Section = ({ id, children, className = "" }: any) => (
  <section id={id} className={`scroll-mt-24 py-16 md:py-24 ${className}`}>{children}</section>
);

const Container = ({ children, className = "" }: any) => (
  <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
);

const Anchor = ({ href, children }: any) => (
  <a href={href} className="text-black underline-offset-4 hover:underline focus:underline">
    {children}
  </a>
);

export default function FemmesEtDroitApp() {
  const { toast } = useToast();
  const [posts, setPosts] = useState<any[]>([]);
  const [loadingPosts, setLoadingPosts] = useState(true);
  const [errorPosts, setErrorPosts] = useState("");

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoadingPosts(true);
        setErrorPosts("");
        const res = await fetch("/api/linkedin", { method: "GET" });
        if (!res.ok) throw new Error("HTTP " + res.status);
        const data = await res.json();
        setPosts(Array.isArray(data) ? data : []);
      } catch (e) {
        setErrorPosts("Impossible de charger le flux LinkedIn pour le moment.");
      } finally {
        setLoadingPosts(false);
      }
    };
    fetchPosts();
  }, []);

  const MENU = useMemo(
    () => [
      { id: "a-propos", label: "A PROPOS" },
      { id: "evenements", label: "EVENEMENTS" },
      { id: "adhesion", label: "ADHESION" },
      { id: "partenaire", label: "PARTENAIRE" },
      { id: "contact", label: "CONTACT" },
    ],
    []
  );

  const LINKEDIN_URL = "https://www.linkedin.com";
  const HELLOASSO_URL = "https://www.helloasso.com/associations/femmes-et-droit/adhesions/adhesion-femmes-et-droit";
  const PARTNER_URL = "https://laplace-groupe.com/";
  const CONTACT_EMAIL = "";
  const CONTACT_PHONE = "";

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    // Real POST to /api/contact
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      toast({ title: "Message envoyé", description: "Nous vous répondrons rapidement." });
      form.reset();
    } else {
      const err = await res.json().catch(() => ({}));
      toast({ title: "Erreur", description: err?.error || "Envoi impossible", variant: "destructive" });
    }
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <header className="sticky top-0 z-40 w-full border-b bg-white/80 backdrop-blur">
        <Container className="flex h-16 items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2 font-semibold">
            <Shield className="h-5 w-5" />
            <span>Femmes & Droit</span>
          </a>
          <nav className="hidden gap-6 md:flex">
            {MENU.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="text-sm font-medium text-neutral-700 hover:text-black">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a href={LINKEDIN_URL} target="_blank" className="p-2" aria-label="LinkedIn">
              <Linkedin className="h-5 w-5" />
            </a>
            <a href={HELLOASSO_URL} target="_blank">
              <Button size="sm" className="gap-2">
                Adhérer <ArrowRight className="h-4 w-4" />
              </Button>
            </a>
          </div>
        </Container>
      </header>

      <div id="top" className="relative overflow-hidden border-b">
        <Container>
          <div className="grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
              <h1 className="text-3xl font-bold leading-tight md:text-5xl">
                Association pour la défense des droits des avocates
              </h1>
              <p className="mt-4 max-w-2xl text-lg text-neutral-700">
                Une association moderne, dynamique et épurée, dédiée à faire entendre la voix des avocates et à faire évoluer leurs droits.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#a-propos"><Button variant="outline">Découvrir</Button></a>
                <a href={HELLOASSO_URL} target="_blank"><Button>Adhérer maintenant</Button></a>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="relative">
              <div className="aspect-[4/3] w-full rounded-2xl border bg-gradient-to-br from-neutral-50 to-neutral-100 shadow-sm" />
            </motion.div>
          </div>
        </Container>
      </div>

      <Section id="a-propos">
        <Container>
          <div className="grid gap-10 md:grid-cols-3">
            <div className="md:col-span-2">
              <h2 className="text-2xl font-semibold">A PROPOS</h2>
              <div className="prose mt-4 max-w-none prose-neutral">
                <h3>L’association</h3>
                <p>
                  L’Association Femmes et Droit a été créée pour répondre aux besoins des avocates, faire entendre leurs voix et faire évoluer leurs droits au sein d’institutions représentatives de la profession et au sein de structures professionnelles.
                </p>
                <h4>Objet de l’association</h4>
                <ul>
                  <li>Toute étude, recherche, rencontre et action en justice afin de valoriser, défendre et promouvoir la place des avocates au sein du barreau français ;</li>
                  <li>Promouvoir la parité dans les organes représentatifs de la profession aux niveaux local et national ;</li>
                  <li>Réfléchir à la protection du statut, de la situation et des conditions d’exercice des femmes exerçant la profession d’avocat ;</li>
                  <li>Agir pour favoriser l’intégration puis le maintien pérenne des femmes dans le barreau français et les barreaux étrangers ;</li>
                  <li>Lutter contre la discrimination faite aux avocates dans l’exercice de leur profession ;</li>
                  <li>Réfléchir, débattre et agir dans le monde du droit pour élargir puis conforter la place des femmes ;</li>
                  <li>Contribuer et soutenir la transversalité des approches et les actions interprofessionnelles.</li>
                </ul>

                <h3>Le bureau</h3>
                <ul>
                  <li><strong>Clémence Amara Bettati</strong> — Présidente</li>
                  <li><strong>Caroline DUCLERCQ</strong> — Vice-Présidente</li>
                  <li><strong>Caroline DES YLOUSES</strong> — Trésorière</li>
                  <li><strong>Linda AIT MADI</strong> — Secrétaire générale</li>
                </ul>
                <p className="text-sm text-neutral-600">
                  Pouvez-vous m’envoyer une photo de vous ? Biographie en plus ?
                </p>

                <h3>Le Conseil d’administration</h3>
                <p className="text-sm text-neutral-600">(par ordre alphabétique ou par année de barreau)</p>
                <h4>Collège fondatrices</h4>
                <p>
                  Dominique ATTIAS • Catherine BRUN LORENZI • Dominique de la GARANDERIE • Aude du PARC • Marie-Claude HABAUZIT DETILLEUX • Mathilde JOUANNEAU • Laurence KIFFER • Nawel OUMER • Hélène POIVEY-LECLERCQ • Laurence TARTOUR
                </p>
                <h4>Mandat 2025 / 2027</h4>
                <p>
                  Linda AIT MADI • Clémence AMARA BETTATI • Gaëlle BONNET • Muriel CADIOU • Héléna CHRISTIDIS • Marion COUFFIGNAL • Anne-Sophie DEROME • Anne-Laure-Hélène DES YLOUSES • Caroline DUCLERCQ • Valérie DUEZ RUFF • Stéphanie ENCINAS • Aurélie IONESCU • Delphine PUJOS • Patricia SIMO • Isabelle STEYER • Laure TRIC
                </p>
              </div>
            </div>

            <div className="md:col-span-1">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>Documents utiles</CardTitle>
                  <CardDescription>Statuts, charte, mentions légales…</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <p>Ajoutez ici des liens de référence (PDF/Drive).</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </Container>
      </Section>

      <Section id="evenements" className="bg-neutral-50">
        <Container>
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold">ÉVÉNEMENTS</h2>
            <a href={LINKEDIN_URL} target="_blank" className="text-sm font-medium inline-flex items-center gap-1">
              Voir sur LinkedIn <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {loadingPosts && Array.from({ length: 3 }).map((_, i) => (
              <Card key={i} className="animate-pulse">
                <div className="aspect-video w-full rounded-t-2xl bg-neutral-200" />
                <CardContent className="space-y-2 py-4">
                  <div className="h-4 w-3/4 bg-neutral-200" />
                  <div className="h-4 w-5/6 bg-neutral-200" />
                </CardContent>
              </Card>
            ))}

            {!loadingPosts && errorPosts && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Flux indisponible</CardTitle>
                  <CardDescription>
                    {errorPosts} — Configurez l'API ou utilisez un connecteur (Zapier/Make) pour publier automatiquement.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <a href={LINKEDIN_URL} target="_blank" className="inline-flex items-center gap-2 text-sm">
                    Ouvrir la page LinkedIn <ExternalLink className="h-4 w-4" />
                  </a>
                </CardContent>
              </Card>
            )}

            {!loadingPosts && !errorPosts && posts.length === 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Aucun article pour l’instant</CardTitle>
                  <CardDescription>
                    Publiez sur LinkedIn : les contenus apparaîtront ici automatiquement lorsque l’intégration sera activée.
                  </CardDescription>
                </CardHeader>
              </Card>
            )}

            {!loadingPosts && posts.map((p) => (
              <Card key={p.id}>
                {p.image && (
                  <a href={p.url} target="_blank" rel="noreferrer">
                    <img src={p.image} alt={p.title || "Publication LinkedIn"} className="aspect-video w-full rounded-t-2xl object-cover" />
                  </a>
                )}
                <CardContent className="space-y-2 py-4">
                  <a href={p.url} target="_blank" rel="noreferrer" className="block">
                    <h3 className="line-clamp-2 font-medium hover:underline">{p.title || "Publication LinkedIn"}</h3>
                  </a>
                  {p.text && <p className="line-clamp-3 text-sm text-neutral-600">{p.text}</p>}
                  {p.createdAt && (
                    <p className="text-xs text-neutral-500">{new Date(p.createdAt).toLocaleDateString()}</p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="adhesion">
        <Container>
          <div className="grid items-center gap-8 rounded-2xl border bg-neutral-50 p-8 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-semibold">ADHÉSION</h2>
              <p className="mt-2 max-w-prose text-neutral-700">
                Rejoignez l’association et soutenez nos actions pour la parité et la défense des droits des avocates.
              </p>
              <a href={HELLOASSO_URL} target="_blank">
                <Button size="lg" className="mt-6">Accéder au formulaire HelloAsso</Button>
              </a>
            </div>
            <div className="aspect-[4/3] rounded-xl border bg-white" />
          </div>
        </Container>
      </Section>

      <Section id="partenaire" className="bg-neutral-50">
        <Container>
          <h2 className="text-2xl font-semibold">PARTENAIRE</h2>
          <p className="mt-2 text-neutral-700">L’association Femmes & Droit est heureuse de collaborer avec :</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            <a href={PARTNER_URL} target="_blank" rel="noreferrer" className="group">
              <Card className="transition-all group-hover:shadow-lg">
                <CardContent className="flex aspect-square items-center justify-center p-6">
                  <img src="/laplace-logo.png" alt="LA PLACE" className="max-h-24 object-contain" />
                </CardContent>
              </Card>
            </a>
          </div>
        </Container>
      </Section>

      <Section id="contact">
        <Container>
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-semibold">CONTACT</h2>
              <div className="mt-4 space-y-3 text-neutral-700">
                <p className="flex items-center gap-2">
                  <Linkedin className="h-5 w-5" />
                  <Anchor href={LINKEDIN_URL}>Lien LinkedIn</Anchor>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="h-5 w-5" />
                  {CONTACT_EMAIL ? (
                    <Anchor href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</Anchor>
                  ) : (
                    <span className="text-neutral-500">Adresse mail — à préciser</span>
                  )}
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  {CONTACT_PHONE ? (
                    <Anchor href={`tel:${CONTACT_PHONE}`}>{CONTACT_PHONE}</Anchor>
                  ) : (
                    <span className="text-neutral-500">Numéro de téléphone — à préciser</span>
                  )}
                </p>
              </div>
            </div>

            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Formulaire de contact</CardTitle>
                  <CardDescription>
                    Ce formulaire enverra un email à l’adresse de votre choix (à configurer côté serveur).
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="mb-1 block text-sm font-medium">Nom</label>
                      <Input name="name" placeholder="Votre nom" required />
                    </div>
                    <div>
                      <label className="mb-1 block text-sm font-medium">Email</label>
                      <Input type="email" name="email" placeholder="vous@exemple.fr" required />
                    </div>
                    <div>
                      <label className="mb-1 block text-sm font-medium">Message</label>
                      <Textarea name="message" placeholder="Votre message…" rows={5} required />
                    </div>
                    <Button type="submit" className="w-full">Envoyer</Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </Container>
      </Section>

      <footer className="border-t py-10 text-sm text-neutral-600">
        <Container className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p>© {new Date().getFullYear()} Association Femmes & Droit — Tous droits réservés.</p>
          <div className="flex items-center gap-4">
            <a href="#a-propos" className="hover:underline">À propos</a>
            <a href="#contact" className="hover:underline">Contact</a>
            <a href="#" className="hover:underline">Mentions légales</a>
          </div>
        </Container>
      </footer>

      <Toaster />
    </div>
  );
}
