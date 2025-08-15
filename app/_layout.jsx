import { Stack } from 'expo-router';

export default function Layout() {
  return (
<Stack
      screenOptions={{
         headerShown: true,
        // headerStyle: {
        //   backgroundColor: '#9fa5f8ff',
        // },
        headerTintColor: '#111010ff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
         headerTitle: ' ', 
      }}
    />
  );
}



