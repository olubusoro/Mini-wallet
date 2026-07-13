import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function LoginScreen() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const handleLogin = () => {
        setIsLoggedIn(true);
        router.replace('/(tabs)');
    };
    return (
        <ThemedView style={styles.container}>
            {isLoggedIn ? (
                <ThemedView style={styles.welcomeContainer}>
                    <ThemedText type="title">Welcome Back!, {username}!</ThemedText>
                </ThemedView>
            ):(
            
            <View style={styles.formContainer}>

                <Text style={styles.emailLabel}>Email</Text>
                <Text style={styles.usernameLabel}>Username</Text>
                <Text style={styles.passwordLabel}>Password</Text>
                <Text style={styles.title}>Sign In</Text>

                <TextInput style={styles.input}
                    placeholder="Email Address"
                    placeholderTextColor="black"
                    onChangeText={setEmail}
                    value={email}
                    autoCapitalize='none'
                    keyboardType="email-address" />

                <TextInput style={styles.input}
                    placeholder="Username"
                    placeholderTextColor="black"
                    onChangeText={setUsername}
                    value={username} />

                <TextInput style={styles.input}
                    placeholder="Password"
                    placeholderTextColor="black"
                    onChangeText={setPassword}
                    value={password}
                    secureTextEntry={true} />
                <TouchableOpacity style={styles.button} onPress={handleLogin}>
                <ThemedText type="defaultSemiBold" style={styles.buttonText}>Login
                </ThemedText>
                </TouchableOpacity>
            </View>
            )}
            </ThemedView>
            );
        }
     
        const styles= StyleSheet.create({
            container: {
                flex: 1,
                justifyContent: "center",
                padding: 20,
                backgroundColor: "white",
            },
            formContainer: {
                paddingHorizontal: 20,
            },
            usernameLabel: {
                fontSize: 16,
                marginBottom: 5,
                fontWeight: "semibold",
            },
            emailLabel: {
                fontSize: 16,
                marginBottom: 5,
                fontWeight: "semibold",
            },
            passwordLabel: {
                fontSize: 16,
                marginBottom: 5,
                fontWeight: "semibold",
            },
            title: {
                textAlign: "center",
                marginBottom: 10,
                fontSize: 25,
            },
            input: {
                height: 40,
                borderWidth: 3,
                borderColor: "red",
                borderRadius: 8,
                paddingHorizontal: 15,
                marginBottom: 15,
                backgroundColor: "white",
            },
            button: {
                backgroundColor: "red",
                height: 45,
                borderRadius: 8,
                justifyContent: "center",
                alignItems: "center",
                marginTop: 10,
            },
            buttonText: {
                color: "white",
                fontSize: 16,
            },
            welcomeContainer: {
                alignItems: "center",
                justifyContent: "center",
                padding: 24,
            },
        welcomeText: {
            fontSize: 24,
            fontWeight: "bold",
            color: "black",
            textAlign: "center",
        },
    });
            
