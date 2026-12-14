import { Link } from "@tanstack/react-router";
import type { LinkProps } from "@tanstack/react-router";
import { useLanguage } from "../../i18n/languageContext";
import type { Messages } from "../../i18n/messages";
import { Heading } from "../../shared/Heading";
import { useDocumentTitle } from "../../shared/useDocumentTitle";

type Game = {
  to: LinkProps["to"];
  getTexts: (messages: Messages) => { title: string; description: string };
};

const GAMES: Game[] = [
  { to: "/flags", getTexts: (messages) => messages.flagGuesser },
  { to: "/capitals", getTexts: (messages) => messages.capitalGuesser },
  { to: "/locations", getTexts: (messages) => messages.locationGuesser },
];

export const HomePage = (): React.JSX.Element => {
  const { messages } = useLanguage();
  useDocumentTitle(messages.siteTitle);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Heading as="h1" className="text-title">
          {messages.siteTitle}
        </Heading>
        <p className="text-lead text-muted">{messages.homeIntro}</p>
      </div>
      <ul className="grid gap-4 sm:grid-cols-3">
        {GAMES.map((game) => {
          const { title, description } = game.getTexts(messages);
          return (
            <li key={game.to}>
              <Link
                to={game.to}
                className="flex h-full flex-col gap-2 rounded-xl border bg-surface p-4 hover:border-accent hover:bg-accent-subtle"
              >
                <Heading as="h2" className="text-heading">
                  {title}
                </Heading>
                <p className="text-small text-muted">{description}</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
