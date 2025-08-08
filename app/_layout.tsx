import { Stack } from "expo-router";
import './globals.css';

export default function RootLayout() {
  return(
  <Stack>
    <Stack.Screen name="Welcome" options={{title: 'Welcome'}}/>
    <Stack.Screen name="Cart" options={{title: 'Cart'}}/>
    <Stack.Screen name="Checkout" options={{title: 'Check Out'}}/>
    <Stack.Screen name="BabyBottle" options={{title: 'Biodegradable Baby Bottle'}}/>
    <Stack.Screen name="DeliveryAddress" options={{title: 'Add Address'}}/>
    <Stack.Screen name="Deorderant" options={{title: 'Deorderant'}}/>
    <Stack.Screen name="BabyCare" options={{title: 'Baby Care'}}/>
    <Stack.Screen name="HealthCare" options={{title: 'Health Care & Wellness'}}/>
    <Stack.Screen name="Moringa" options={{title: 'Moringa Powder'}}/>
    <Stack.Screen name="OrderPlaced" options={{title: 'Order Information'}}/>
    <Stack.Screen name="PaymentMethod" options={{title: 'Payment Details'}}/>
    <Stack.Screen name="PersonalCare" options={{title: 'Personal Care & Beauty'}}/>
    <Stack.Screen name="account" options={{title: 'Account'}}/>
    <Stack.Screen name="ForgotPassword" options={{title: 'Forgot Password'}}/>
    <Stack.Screen name="HomePage" options={{title: 'Home Page'}}/>
<<<<<<< HEAD
    <Stack.Screen name="Registration" options={{title: 'Registration'}}/>
    <Stack.Screen name="Signin" options={{title: 'Sign In'}}/>
    <Stack.Screen name = "BusinessDocuments" options={{title: 'Business Documents'}}/>
=======
    <Stack.Screen name="CustomerRegistration" options={{title: 'Registration'}}/>
    <Stack.Screen name="CustomerSignIn" options={{title: 'Sign In'}}/>
    <Stack.Screen name="SupplierOrCustomer" options={{title: 'Supplier or Customer'}}/>
    <Stack.Screen name="SupplierRegistration" options={{title: 'Registration'}}/>
    <Stack.Screen name="SupplierRegistrationConfirmation" options={{title: 'Registration Confirmation'}}/>
>>>>>>> ecb65509d8157a41115632faef6080e4e9dcc115
    
  </Stack>
  );
}
