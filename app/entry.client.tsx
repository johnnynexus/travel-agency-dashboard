import * as Sentry from "@sentry/react-router";
import { startTransition, StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import { HydratedRouter } from "react-router/dom";

Sentry.init({
  dsn: "https://bafef14fffe718a222433cc56a005e66@o4510655036325888.ingest.us.sentry.io/4510655040258048",
  sendDefaultPii: true,
  integrations: [],
  
  tracesSampleRate: 0,
});

startTransition(() => {
  hydrateRoot(
    document,
    <StrictMode>
      <HydratedRouter />
    </StrictMode>,
  );
});