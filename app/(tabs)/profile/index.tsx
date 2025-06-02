import { View, Text, StyleSheet, Image, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { Settings, Award, Gift, CreditCard, MessageSquare, CircleHelp as HelpCircle, Mail, ExternalLink } from 'lucide-react-native';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';
import { SubscriptionBanner } from '@/components/profile/SubscriptionBanner';
import { ProfileMenuItem } from '@/components/profile/ProfileMenuItem';
import { useProgress } from '@/context/ProgressContext';

export default function ProfileScreen() {
  const { colors } = useTheme();
  const { user, logout, isAuthenticated } = useAuth();
  const { streak, totalMinutes } = useProgress();

  const handleLogout = () => {
    logout();
    router.replace('/');
  };

  const handleLogin = () => {
    router.push('/login');
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Profile</Text>
          <TouchableOpacity 
            onPress={() => router.push('/profile/settings')}
            style={styles.settingsButton}
          >
            <Settings size={24} color={colors.text} />
          </TouchableOpacity>
        </View>
        
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Profile Section */}
          <View style={[styles.profileSection, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}>
            <View style={styles.profileInfo}>
              {isAuthenticated ? (
                <>
                  <Image 
                    source={{ uri: user?.photoUrl || 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg' }} 
                    style={styles.profileImage} 
                  />
                  <View style={styles.profileDetails}>
                    <Text style={[styles.profileName, { color: colors.text }]}>
                      {user?.name || 'Anonymous User'}
                    </Text>
                    <Text style={[styles.profileEmail, { color: colors.textSecondary }]}>
                      {user?.email || 'user@example.com'}
                    </Text>
                  </View>
                </>
              ) : (
                <>
                  <View style={[styles.anonymousAvatar, { backgroundColor: colors.primary }]}>
                    <Text style={[styles.avatarLetter, { color: colors.white }]}>?</Text>
                  </View>
                  <View style={styles.profileDetails}>
                    <Text style={[styles.profileName, { color: colors.text }]}>Guest User</Text>
                    <TouchableOpacity onPress={handleLogin}>
                      <Text style={[styles.loginText, { color: colors.primary }]}>
                        Login or Create Account
                      </Text>
                    </TouchableOpacity>
                  </View>
                </>
              )}
            </View>
            
            {isAuthenticated && (
              <View style={styles.statsContainer}>
                <View style={styles.statItem}>
                  <Text style={[styles.statValue, { color: colors.text }]}>{streak}</Text>
                  <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Day Streak</Text>
                </View>
                <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
                <View style={styles.statItem}>
                  <Text style={[styles.statValue, { color: colors.text }]}>{totalMinutes}</Text>
                  <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Minutes</Text>
                </View>
                <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
                <View style={styles.statItem}>
                  <Text style={[styles.statValue, { color: colors.text }]}>12</Text>
                  <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Completed</Text>
                </View>
              </View>
            )}
          </View>
          
          {/* Subscription Banner */}
          {isAuthenticated && user?.subscription !== 'premium' && (
            <SubscriptionBanner />
          )}
          
          {/* Menu Sections */}
          <View style={styles.menuSection}>
            <Text style={[styles.menuTitle, { color: colors.text }]}>Account</Text>
            
            <ProfileMenuItem
              icon={<Award size={20} color={colors.primary} />}
              title="Achievements"
              onPress={() => router.push('/profile/achievements')}
            />
            
            {isAuthenticated && (
              <>
                <ProfileMenuItem
                  icon={<Gift size={20} color={colors.success} />}
                  title="Subscription & Benefits"
                  onPress={() => router.push('/profile/subscription')}
                />
                
                <ProfileMenuItem
                  icon={<CreditCard size={20} color={colors.warning} />}
                  title="Payment Methods"
                  onPress={() => router.push('/profile/payment')}
                />
                
                <ProfileMenuItem
                  icon={<MessageSquare size={20} color={colors.info} />}
                  title="My Questions"
                  badge={user?.subscription === 'premium' ? 3 : 1}
                  onPress={() => router.push('/profile/questions')}
                />
              </>
            )}
          </View>
          
          <View style={styles.menuSection}>
            <Text style={[styles.menuTitle, { color: colors.text }]}>Support</Text>
            
            <ProfileMenuItem
              icon={<HelpCircle size={20} color={colors.textSecondary} />}
              title="Help & FAQ"
              onPress={() => router.push('/profile/help')}
            />
            
            <ProfileMenuItem
              icon={<Mail size={20} color={colors.textSecondary} />}
              title="Contact Support"
              onPress={() => router.push('/profile/contact')}
            />
            
            <ProfileMenuItem
              icon={<ExternalLink size={20} color={colors.textSecondary} />}
              title="Terms & Privacy Policy"
              onPress={() => router.push('/profile/terms')}
            />
          </View>
          
          {/* Logout Button */}
          {isAuthenticated && (
            <TouchableOpacity
              style={[styles.logoutButton, { borderColor: colors.error }]}
              onPress={handleLogout}
            >
              <Text style={[styles.logoutText, { color: colors.error }]}>Log Out</Text>
            </TouchableOpacity>
          )}
          
          <View style={styles.versionInfo}>
            <Text style={[styles.versionText, { color: colors.textSecondary }]}>
              ByteMentor v1.0.0
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  headerTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 28,
  },
  settingsButton: {
    padding: 8,
  },
  profileSection: {
    margin: 16,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  profileImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  anonymousAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarLetter: {
    fontFamily: 'Inter-Bold',
    fontSize: 24,
  },
  profileDetails: {
    marginLeft: 16,
  },
  profileName: {
    fontFamily: 'Inter-Bold',
    fontSize: 18,
    marginBottom: 4,
  },
  profileEmail: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
  },
  loginText: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    paddingTop: 16,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontFamily: 'Inter-Bold',
    fontSize: 20,
    marginBottom: 4,
  },
  statLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
  },
  statDivider: {
    width: 1,
    height: '100%',
  },
  menuSection: {
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  menuTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 18,
    marginBottom: 12,
  },
  logoutButton: {
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
  },
  logoutText: {
    fontFamily: 'Inter-Medium',
    fontSize: 16,
  },
  versionInfo: {
    alignItems: 'center',
    marginBottom: 32,
  },
  versionText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
  },
});