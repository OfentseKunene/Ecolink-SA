// app/index.tsx
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function WelcomeScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
<<<<<<< HEAD
      router.push('/BusinessSignIn');
=======
      router.push('/SupplierOrCustomer');
>>>>>>> ecb65509d8157a41115632faef6080e4e9dcc115
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <View style={style.container}>
      <Text style={style.title}>Ec🍀LinkSA</Text>
      <Text style={style.subtitle}>Connecting you to a greener future</Text>
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#2e7d32',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    fontStyle: 'italic',
    color: 'forestgreen',
    textAlign: 'center',
    marginBottom: 40,
  },
});
