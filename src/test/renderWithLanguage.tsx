import { render } from "@testing-library/react";
import type { RenderResult } from "@testing-library/react";
import type { ReactNode } from "react";
import { LanguageProvider } from "../i18n/LanguageProvider";
import { ToastProvider } from "../shared/ToastProvider";

export const renderWithLanguage = (ui: ReactNode): RenderResult =>
  render(
    <LanguageProvider>
      <ToastProvider>{ui}</ToastProvider>
    </LanguageProvider>,
  );
