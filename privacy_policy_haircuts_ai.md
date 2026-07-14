import { StyleSheet } from 'react-native';
import { Collapsible } from '@/components/Collapsible';
import { ExternalLink } from '@/components/ExternalLink';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { PremiumCard, PremiumHeader, premiumPalette } from '@/components/PremiumSurreal';
import { ThemedText } from '@/components/ThemedText';

export default function InfoScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={premiumPalette.sky}
      headerImage={
        <PremiumHeader
          eyebrow="Details"
          title="Trust, privacy, and support."
          subtitle="The useful fine print, presented with the same care as the studio."
          icon="info.circle.fill"
        />
      }>
      <PremiumCard style={styles.panelCard}>
      <Collapsible title="Technology Stack">
        <ThemedText>
          This app is built with modern technologies to ensure security, performance, and reliability:
        </ThemedText>
        <ThemedText>• Expo - Cross-platform mobile development framework</ThemedText>
        <ThemedText>• Supabase - Secure backend infrastructure</ThemedText>
        <ThemedText>• Cloudinary - Media management and optimization</ThemedText>
        <ThemedText>• Replicate & Flux Kontext - AI processing and context management</ThemedText>
      </Collapsible>
      </PremiumCard>

      <PremiumCard style={styles.panelCard}>
      <Collapsible title="Authentication">
        <ThemedText>
          We prioritize your security and convenience with trusted authentication methods:
        </ThemedText>
        <ThemedText>• Sign in with Apple - Secure, private authentication</ThemedText>
        <ThemedText>• Google Sign-in - Coming soon</ThemedText>
        <ExternalLink href="https://support.apple.com/en-us/102609">
          <ThemedText type="link">Learn more about Sign in with Apple</ThemedText>
        </ExternalLink>
      </Collapsible>
      </PremiumCard>

      <PremiumCard style={styles.panelCard}>
      <Collapsible title="Privacy">
        <ThemedText>
          Your privacy is important to us. We process and store your data securely:
        </ThemedText>
        <ThemedText>• Personal data is encrypted and stored securely on Supabase</ThemedText>
        <ThemedText>• Images are processed and stored safely on Cloudinary</ThemedText>
        <ThemedText>• AI processing is handled by Replicate with strict data protection</ThemedText>
        <ThemedText>• We never share your personal information with third parties</ThemedText>
      </Collapsible>
      </PremiumCard>

      <PremiumCard style={styles.panelCard}>
      <Collapsible title="Terms of Use">
        <ThemedText>
          By using this app, you agree to our terms of service:
        </ThemedText>
        <ThemedText>• The app is provided "as is" without warranty</ThemedText>
        <ThemedText>• You must be 13 or older to use this service</ThemedText>
        <ThemedText>• You are responsible for maintaining your account security</ThemedText>
        <ThemedText>• We reserve the right to modify or terminate service for any reason</ThemedText>
      </Collapsible>
      </PremiumCard>

      <PremiumCard style={styles.panelCard}>
      <Collapsible title="Developer Information">
        <ThemedText>
          This application is developed and maintained by:
        </ThemedText>
        <ExternalLink href="https://techdevprime.com/">
          <ThemedText type="link">TechDevPrime</ThemedText>
        </ExternalLink>
        <ThemedText>
          For inquiries or support, contact us at:
        </ThemedText>
        <ThemedText style={styles.email}>info@techdevprime.com</ThemedText>
      </Collapsible>
      </PremiumCard>

      <PremiumCard tone="ink" style={styles.footer}>
        <ThemedText style={styles.copyright}>© {new Date().getFullYear()} TechDevPrime. All rights reserved.</ThemedText>
      </PremiumCard>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  iconButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.72)',
  },
  email: {
    marginTop: 8,
    fontWeight: '500',
    color: premiumPalette.ink,
  },
  panelCard: {
    paddingVertical: 12,
  },
  footer: {
    paddingVertical: 18,
    alignItems: 'center',
  },
  copyright: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.72)',
    textAlign: 'center',
    fontWeight: '700',
  },
});
