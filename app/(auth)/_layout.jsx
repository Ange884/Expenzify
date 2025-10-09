// AuthRoutesLayout.jsx
import React from "react";
import { Stack, Redirect } from "expo-router";
import { ClerkProvider, useAuth } from "@clerk/clerk-expo";
import { HeaderShownContext } from "@react-navigation/elements";

// Inner component that uses the hook
function AuthContent() {
  const { isSignedIn } = useAuth();

  if (isSignedIn) {
    // Redirect signed-in users to home
    return <Redirect href="/" />;
  }

  // Otherwise, show auth stack (sign-in / sign-up pages)
  return <Stack screenOptions={{headerShown:false}}/>;
}
 
// Outer component wraps everything in ClerkProvider
export default function AuthRoutesLayout() {
  return (
    <ClerkProvider publishableKey="pk_test_YWxsb3dpbmctZ29zaGF3ay00NC5jbGVyay5hY2NvdW50cy5kZXYk">
      <AuthContent />
    </ClerkProvider>
  );
}
