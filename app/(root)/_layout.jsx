// Layout.jsx
import { Stack, Redirect } from "expo-router";
import { ClerkProvider, useUser } from "@clerk/clerk-expo";
import React from "react";

// Inner component that actually uses Clerk hooks
function AuthenticatedStack() {
  const { isSignedIn } = useUser();

  if (!isSignedIn) {
    // If not signed in, redirect to sign-in page
    return <Redirect href="/sign-in" />;
  }

  // If signed in, show your app stack
  return <Stack screenOptions={{ headerShown: false }} />;
}

// Outer component wraps everything in ClerkProvider
export default function Layout() {
  return (
    <ClerkProvider publishableKey="pk_test_YWxsb3dpbmctZ29zaGF3ay00NC5jbGVyay5hY2NvdW50cy5kZXYk">
      <AuthenticatedStack />
    </ClerkProvider>
  );
}
