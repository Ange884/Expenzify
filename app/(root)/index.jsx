import { SignedIn, SignedOut, useUser } from '@clerk/clerk-expo'
import { Link } from 'expo-router'
import { Text, View } from 'react-native'
import { SignOutButton } from '../../components/SIgnOutButton'
import { ClerkProvider} from '@clerk/clerk-expo';
import { isLoading, loadAsync } from 'expo-font';
import { useEffect } from 'react';

function Page() {
  const { user } = useUser();
  const {transactions,summary,isLoading,loadData,deleteTransaction} = useTransactions(user.id)
  
  useEffect(() =>{
    loadData();
  },[loadData]);
  console.log("transactions:",transactions);
  console.log("summary:", summary);
  console.log("userId",user.id);

  return (
    <View>
      <SignedIn>
        <Text>Hello {user?.emailAddresses[0].emailAddress}</Text>
        <Text>Income: {summary.income}</Text>
        <Text>Income: {summary.balance}</Text>
        <Text>Income: {summary.expenses}</Text>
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