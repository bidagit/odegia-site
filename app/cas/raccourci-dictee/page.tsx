import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { SITE } from "@/lib/content";

/* Etude de cas interne, redigee le 01/12/2026 a la demande d Adib, a partir
   du raccourci de dictee qu il utilise sur son PC depuis le 18/11/2026.
   Programme C:\dev\dictee-claude, 154 lignes de C#. Le 01/12/2026, Adib
   chiffre le geste a 2 secondes, quelques centaines de fois par jour, ramene
   a une fraction de seconde, soit plus de 2 h par mois. Les dates des pannes
   viennent du journal du programme. Verifie le 01/12/2026, aucun outil publie
   sur GitHub ne declenche la dictee native de Claude Desktop sous Windows,
   les demandes faites a Anthropic ont ete fermees sans raccourci. */

/* Un nombre et son unite ne se separent jamais en fin de ligne. */
const nb = (s: string) => s.replace(/(\d) (?=\d|\u20ac|h\b|min|s\b|secondes|minutes|heures|lignes|jours)/g, "$1\u00a0");

const TITLE = "Le raccourci de dictée, étude de cas interne";
const DESCRIPTION =
  "Un geste de 2 secondes répété quelques centaines de fois par jour, remplacé par une touche. Plus de 2 heures rendues chaque mois, puis trois pannes en deux semaines, chacune notée et corrigée à la racine.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/cas/raccourci-dictee" },
  openGraph: {
    type: "article",
    siteName: "Odegia",
    title: `${TITLE} | Odegia`,
    description: DESCRIPTION,
    locale: "fr_FR",
  },
};

const CHIFFRES = [
  { valeur: "1 touche", legende: "pour lancer la dictée, la même pour l'arrêter" },
  { valeur: "+2 h", legende: "rendues chaque mois, quelques centaines de gestes par jour ramenés à une fraction de seconde" },
  { valeur: "3 pannes", legende: "relevées en deux semaines, chacune corrigée à la racine" },
];

const PANNES = [
  {
    date: "18 novembre",
    symptome: "Le programme s'arrête, sans message ni trace.",
    reponse:
      "Un journal note désormais chaque démarrage, chaque arrêt et chaque erreur. La panne suivante laissera une piste.",
  },
  {
    date: "19 novembre",
    symptome: "Nouvel arrêt, et le journal reste vide. Le programme a été coupé net de l'extérieur.",
    reponse:
      "Une tâche Windows le relance à l'ouverture de session puis toutes les 15 minutes. S'il tourne déjà, elle ne fait rien.",
  },
  {
    date: "1er décembre",
    symptome:
      "Le programme tourne, la touche ne répond plus. Windows lui a retiré l'écoute du clavier, la machine était saturée par 39 sessions restées ouvertes.",
    reponse:
      "Le programme se reconnecte au clavier toutes les 30 secondes, et les sessions inactives s'archivent au bout de 2 jours.",
  },
];

const LECONS = [
  {
    titre: "Le journal arrive avant la panne.",
    texte:
      "Sans journal, la première panne n'a rien appris. Avec lui, la troisième a été comprise en quelques minutes. Chez nos clients, la file d'exceptions joue ce rôle dès le premier jour.",
  },
  {
    titre: "La relance couvre ce qu'on ignore encore.",
    texte:
      "La deuxième panne reste inexpliquée. La relance automatique la rend sans effet pour l'utilisateur, en attendant d'en trouver la cause.",
  },
  {
    titre: "La cause est souvent à côté.",
    texte:
      "La troisième panne venait de la mémoire de la machine, pas du programme. La corriger a demandé de regarder tout le poste, au-delà de l'outil.",
  },
];

export default function Page() {
  return (
    <div className="border-t border-ink/10">
      <section className="bg-vert-soft pb-16 pt-14 md:pb-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">
            Étude de cas interne
          </span>
          <h1 className="display mt-4 text-[34px] leading-[1.08] tracking-[-0.03em] md:text-[48px]">
            Le raccourci de dictée
            <br />
            <span className="text-vert">trois pannes et un Kaizen.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-[15px] leading-[1.7] text-ink-soft">
            Adib Bensalem, fondateur d&apos;Odegia, dicte une bonne partie de
            ses messages à Claude, l&apos;assistant d&apos;Anthropic. Pour
            lancer la dictée, il fallait aller cliquer sur un petit micro en bas
            de la fenêtre. Deux secondes à chaque fois, quelques centaines de
            fois par jour, soit plus de 2&nbsp;heures par mois. Ce
            cas raconte comment ce geste a disparu, et surtout comment
            l&apos;outil est devenu fiable.
          </p>
          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {CHIFFRES.map((c) => (
              <div key={c.valeur} className="ombre-dure-sm rounded-[20px] border-2 border-ink bg-paper p-5">
                <span className="display block text-[28px] leading-none tracking-[-0.02em]">{nb(c.valeur)}</span>
                <span className="mt-2 block text-[12.5px] leading-[1.5] text-ink-soft">{nb(c.legende)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h2 className="display text-[26px] leading-[1.12] tracking-[-0.02em] md:text-[32px]">
            Un geste qui n&apos;apporte rien au résultat
          </h2>
          <p className="mt-4 text-[14.5px] leading-[1.75] text-ink-soft">
            Chez Toyota, où Adib a coordonné les chantiers Kaizen, on
            apprenait à repérer ces gestes répétés qui coûtent quelques secondes
            et reviennent toute la journée. Celui-ci revenait des dizaines de
            fois par heure, et l&apos;application ne propose aucun raccourci sous
            Windows. Les demandes faites en ce sens à son éditeur ont été
            closes, et aucun outil publié ne déclenchait la dictée de
            l&apos;application elle-même.
          </p>
          <h2 className="display mt-12 text-[26px] leading-[1.12] tracking-[-0.02em] md:text-[32px]">
            Ce qui a été construit
          </h2>
          <p className="mt-4 text-[14.5px] leading-[1.75] text-ink-soft">
            Un appui bref sur la touche Ctrl droite lance la dictée, un second
            l&apos;arrête. Le texte arrive dans le champ de saisie, prêt à être
            relu ou envoyé. Le programme repère le bouton micro par les outils
            d&apos;accessibilité de Windows, ceux qu&apos;utilisent les lecteurs
            d&apos;écran, lui donne la main et l&apos;active au clavier. Il suit
            ainsi le bouton où qu&apos;il soit, même quand la fenêtre change de
            taille ou de place.
          </p>
          <p className="mt-4 text-[14.5px] leading-[1.75] text-ink-soft">
            La première version marchait le soir même. La fiabilité, elle, est
            venue des pannes.
          </p>
        </div>
      </section>

      <section className="border-t border-ink/10 bg-paper-alt/45 py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <h2 className="display text-[26px] leading-[1.12] tracking-[-0.02em] md:text-[32px]">
            Trois pannes en deux semaines
          </h2>
          <ol className="mt-8 flex flex-col items-stretch lg:flex-row">
            {PANNES.map((p, i) => (
              <li key={p.date} className="flex flex-col items-center lg:flex-1 lg:flex-row">
                <div className="flex w-full flex-1 flex-col rounded-[20px] border-2 border-ink bg-paper p-5 lg:h-full">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-ink bg-banane font-mono text-[12px] font-semibold">
                    {i + 1}
                  </span>
                  <span className="mt-3 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-vert">
                    {p.date}
                  </span>
                  <p className="mt-2 text-[14px] font-semibold leading-[1.45]">{nb(p.symptome)}</p>
                  <p className="mt-2 text-[13px] leading-[1.65] text-ink-soft">{nb(p.reponse)}</p>
                </div>
                {i < PANNES.length - 1 && (
                  <span aria-hidden="true" className="flex shrink-0 items-center justify-center py-2 text-ink lg:px-2 lg:py-0">
                    <ArrowDown className="h-6 w-6 lg:hidden" strokeWidth={2.5} />
                    <ArrowRight className="hidden h-6 w-6 lg:block" strokeWidth={2.5} />
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <h2 className="display text-[26px] leading-[1.12] tracking-[-0.02em] md:text-[32px]">
            Ce que ce petit outil dit des grands
          </h2>
          <p className="mt-4 max-w-2xl text-[14.5px] leading-[1.75] text-ink-soft">
            Les trois réponses sont celles qu&apos;Odegia installe chez chaque
            client, à une autre échelle.
          </p>
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {LECONS.map((l) => (
              <div key={l.titre} className="rounded-[20px] border-2 border-ink p-6">
                <h3 className="text-[15.5px] font-semibold leading-[1.35] tracking-[-0.01em]">{l.titre}</h3>
                <p className="mt-2 text-[13.5px] leading-[1.7] text-ink-soft">{nb(l.texte)}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-2xl text-[13px] leading-[1.7] text-ink-soft">
            Le jour où l&apos;application proposera son propre raccourci, ce
            programme pourra s&apos;arrêter, et ce sera une bonne nouvelle.
          </p>
        </div>
      </section>

      <section className="bg-vert-soft py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h2 className="display text-[26px] leading-[1.12] tracking-[-0.02em] md:text-[32px]">
            Vos gestes répétés, mesurés un par un.
          </h2>
          <p className="mt-4 text-[14.5px] leading-[1.7] text-ink-soft">
            Un entretien, un rapport sous 72 heures, une feuille de route datée.
            Vous voyez ce qui mérite d&apos;être construit, et ce qui tourne
            déjà très bien à la main.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={SITE.booking}
              target="_blank"
              rel="noopener noreferrer"
              className="bouton-relief ombre-dure-sm inline-block rounded-full border-2 border-ink bg-banane px-6 py-3.5 text-[14px] font-semibold text-ink"
            >
              Réserver 15 minutes
            </a>
            <Link
              href="/cas/chamil-france"
              className="inline-block rounded-full border border-ink/15 px-6 py-3.5 text-[14px] font-medium transition-colors hover:border-vert hover:text-vert"
            >
              Lire le cas Chamil France
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
