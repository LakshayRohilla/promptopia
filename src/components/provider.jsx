// We have this component for the provider, which is used to wrap our entire application in the _app.js file, 
// so that we can use the session and other auth related features throughout our application.

'use client';

import { SessionProvider } from "next-auth/react";

const Provider = ({ children, session }) => (
  <SessionProvider session={session}>
    {children}
  </SessionProvider>
)

export default Provider;

// Provider always goes to the layout file, because we want to wrap our entire application with the provider, 
// so that we can use the session and other auth related features throughout our application.