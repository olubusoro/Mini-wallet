import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
      <Image
        source={require('@/assets/images/wallet-logo.jpg')}
        style={styles.walletLogo}/>}>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Main Balance</ThemedText>
        <ThemedText type="title" style={{ color: 'green'}}> $0.00</ThemedText>
        <HelloWave />
      </ThemedView>
      <ThemedView style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 16, marginTop: 10 }}>
        <ThemedText type="subtitle">Welcome back, User!</ThemedText>
        <HelloWave />
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  walletLogo: {
    height: 100,
    width: 100,
    borderRadius: 50,
    marginBottom: 15,
    position: 'absolute',
  },
});