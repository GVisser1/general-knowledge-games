import { createRootRoute } from "@tanstack/react-router";
import { AppLayout, NotFoundPage } from "../layout/AppLayout";

export const Route = createRootRoute({
  component: AppLayout,
  notFoundComponent: NotFoundPage,
});
