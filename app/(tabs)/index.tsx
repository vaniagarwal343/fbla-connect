import React, { useRef } from 'react';
import { View, Text, Image, ScrollView, StyleSheet, TouchableOpacity, Linking, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import StoriesRow from '../../components/feed/StoriesRow';
import PostCard from '../../components/feed/PostCard';
import Card from '../../components/ui/Card';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { isAdmin } = useAuth();
  const { posts, toggleLike, toggleBookmark } = useData();
  const scrollRef = useRef<ScrollView>(null);

  const socialLinks = [
    { name: 'Instagram', icon: 'logo-instagram' as const, url: 'https://www.instagram.com/fbla_pbl/', color: '#E4405F' },
    { name: 'Twitter', icon: 'logo-twitter' as const, url: 'https://twitter.com/FBLA_National', color: '#1DA1F2' },
    { name: 'Website', icon: 'globe-outline' as const, url: 'https://www.fbla-pbl.org/', color: colors.primaryBlue },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.background, paddingTop: insets.top }]}>
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => scrollRef.current?.scrollTo({ y: 0, animated: true })} accessibilityLabel="Scroll to top">
          <Image source={require('../../assets/fbla-logo.png')} style={styles.headerLogo} resizeMode="contain" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => Alert.alert('Notifications', '3 new notifications:\n\n• Mrs. Williams liked your post\n• SLC Registration reminder\n• New message from Sophia')} accessibilityLabel="Notifications">
          <View>
            <Ionicons name="notifications-outline" size={24} color={colors.textPrimary} />
            <View style={[styles.notifBadge, { backgroundColor: colors.error }]}>
              <Text style={styles.notifCount}>3</Text>
            </View>
          </View>
        </TouchableOpacity>
      </View>

      <ScrollView ref={scrollRef} showsVerticalScrollIndicator={false}>
        <StoriesRow />
        {posts.map((post) => (
          <PostCard key={post.id} post={post} onLike={() => toggleLike(post.id)} onBookmark={() => toggleBookmark(post.id)} />
        ))}
        <Card style={styles.socialCard}>
          <Text style={[styles.socialTitle, { color: colors.textPrimary }]}>Follow FBLA</Text>
          <Text style={[styles.socialSubtitle, { color: colors.textSecondary }]}>Stay connected across platforms</Text>
          <View style={styles.socialLinks}>
            {socialLinks.map((link) => (
              <TouchableOpacity key={link.name} style={styles.socialButton} onPress={() => Linking.openURL(link.url)} accessibilityLabel={`Follow on ${link.name}`}>
                <Ionicons name={link.icon} size={24} color={link.color} />
                <Text style={[styles.socialLinkText, { color: colors.textSecondary }]}>{link.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </Card>
        <View style={{ height: 20 }} />
      </ScrollView>

      {isAdmin && (
        <TouchableOpacity style={[styles.fab, { backgroundColor: colors.primaryGold }]} onPress={() => Alert.alert('Compose Post', 'Post creation coming soon!')} accessibilityLabel="Create new post">
          <Ionicons name="add" size={28} color="#1A1A2E" />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1 },
  headerLogo: { width: 32, height: 32 },
  notifBadge: { position: 'absolute', top: -4, right: -6, minWidth: 18, height: 18, borderRadius: 9, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4 },
  notifCount: { color: '#FFFFFF', fontSize: 10, fontWeight: '700' },
  socialCard: { marginHorizontal: 16, marginTop: 8, alignItems: 'center' },
  socialTitle: { fontSize: 16, fontWeight: '700', marginBottom: 4 },
  socialSubtitle: { fontSize: 13, marginBottom: 16 },
  socialLinks: { flexDirection: 'row', gap: 24 },
  socialButton: { alignItems: 'center', gap: 4 },
  socialLinkText: { fontSize: 12, fontWeight: '500' },
  fab: { position: 'absolute', bottom: 24, right: 20, width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', elevation: 5 },
});
