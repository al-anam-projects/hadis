import { Stack } from 'expo-router';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 ,backgroundColor:"#000000"}}>
       
            <Stack
          screenOptions={{
            headerShown: false,
          }}
        />
   
      </SafeAreaView>
    </SafeAreaProvider>
  );
}