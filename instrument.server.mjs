import * as Sentry from '@sentry/react-router';

Sentry.init({
  dsn: "https://bafef14fffe718a222433cc56a005e66@o4510655036325888.ingest.us.sentry.io/4510655040258048",

  // Adds request headers and IP for users, for more info visit:
  // https://docs.sentry.io/platforms/javascript/guides/react-router/configuration/options/#sendDefaultPii
  sendDefaultPii: true,
  tracesSampleRate: 0, 
});