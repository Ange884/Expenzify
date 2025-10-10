import { SignedIn, SignedOut, useUser } from '@clerk/clerk-expo'
import { Link } from 'expo-router'
import { Text, View } from 'react-native'
import { SignOutButton } from '../../components/SIgnOutButton'
import { ClerkProvider} from '@clerk/clerk-expo';

function Page() {
  const { user } = useUser()

  return (
    <View>
      <SignedIn>
        <Text>Hello {user?.emailAddresses[0].emailAddress}</Text>
        <SignOutButton />
      </SignedIn>
      <SignedOut>
        <Link href="/(auth)/sign-in">
          <Text>Sign in</Text>
        </Link>
        <Link href="/(auth)/sign-up">
          <Text>Sign up</Text>
        </Link>
      </SignedOut>
    </View>
  )
}

export default function App() {
  return (
    <ClerkProvider publishableKey="pk_test_YWxsb3dpbmctZ29zaGF3ay00NC5jbGVyay5hY2NvdW50cy5kZXYk">
      <Page />
    </ClerkProvider>
  );
}

//EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_YWxsb3dpbmctZ29zaGF3ay00NC5jbGVyay5hY2NvdW50cy5kZXYk