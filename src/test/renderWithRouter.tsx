import { createMemoryHistory, createRootRoute, createRouter, RouterProvider } from "@tanstack/react-router";
import { render } from "@testing-library/react";
import type { RenderResult } from "@testing-library/react";
import { validateGameSearch } from "../features/game/gameSettings";
import { LanguageProvider } from "../i18n/LanguageProvider";
import { ToastProvider } from "../shared/ToastProvider";

/** Renders a game page as the app's only route, at `url`, so it can read and change its settings in the address bar. */
export const renderWithRouter = (component: () => React.JSX.Element, url = "/"): RenderResult => {
  const rootRoute = createRootRoute({ component, validateSearch: validateGameSearch });
  const router = createRouter({ routeTree: rootRoute, history: createMemoryHistory({ initialEntries: [url] }) });
  return render(
    <LanguageProvider>
      <ToastProvider>
        <RouterProvider router={router} />
      </ToastProvider>
    </LanguageProvider>,
  );
};
