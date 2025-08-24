// app/(auth)/_layout.js
import { Stack } from "expo-router";

export default function AuthLayout() {
  return (
    <Stack>
      <Stack.Screen name="Welcome" options={{ title: 'Welcome' }} />
      <Stack.Screen name="CustomerRegistration" options={{ title: 'Customer Registration' }} />
      <Stack.Screen name="CustomerSignIn" options={{ title: 'Customer Sign In' }} />
      <Stack.Screen name="SupplierOrCustomer" options={{ title: 'Supplier or Customer' }} />
      <Stack.Screen name="SupplierRegistration" options={{ title: 'Supplier Registration' }} />
      <Stack.Screen name="SupplierRegistrationConfirmation" options={{ title: 'Registration Confirmation' }} />
      <Stack.Screen name="BusinessDocuments" options={{ title: 'Business Documents' }} />
    </Stack>
  );
}