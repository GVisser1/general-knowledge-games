import { Link, Outlet } from "@tanstack/react-router";
import { useLanguage } from "../i18n/languageContext";
import { LanguageSwitch } from "../i18n/LanguageSwitch";

export const AppLayout = (): React.JSX.Element => {
  const { messages } = useLanguage();

  return (
    <>
      <nav className="flex items-center gap-4 border-b bg-surface px-4 py-3">
        <Link to="/" className="font-heading font-semibold hover:underline">
          {messages.siteTitle}
        </Link>
        <div className="ml-auto">
          <LanguageSwitch />
        </div>
      </nav>
      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 pt-12 pb-4">
        <Outlet />
      </main>
    </>
  );
};

export const NotFoundPage = (): React.JSX.Element => {
  const { messages } = useLanguage();
  return <p>{messages.notFound}</p>;
};
