import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView, Image } from 'react-native';
import { router } from 'expo-router';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';
import { OnboardingProgress } from '@/components/onboarding/OnboardingProgress';
import { InterestSelection } from '@/components/onboarding/InterestSelection';
import { GoalSelection } from '@/components/onboarding/GoalSelection';
import { LearningPreferences } from '@/components/onboarding/LearningPreferences';

type OnboardingStep = 'welcome' | 'interests' | 'goals' | 'preferences' | 'completed';

export default function OnboardingScreen() {
  const { colors } = useTheme();
  const { setOnboardingCompleted } = useAuth();
  const [currentStep, setCurrentStep] = useState<OnboardingStep>('welcome');
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [learningTime, setLearningTime] = useState(15);

  const goToNextStep = () => {
    switch (currentStep) {
      case 'welcome':
        setCurrentStep('interests');
        break;
      case 'interests':
        setCurrentStep('goals');
        break;
      case 'goals':
        setCurrentStep('preferences');
        break;
      case 'preferences':
        setCurrentStep('completed');
        break;
      case 'completed':
        completeOnboarding();
        break;
    }
  };

  const goToPreviousStep = () => {
    switch (currentStep) {
      case 'interests':
        setCurrentStep('welcome');
        break;
      case 'goals':
        setCurrentStep('interests');
        break;
      case 'preferences':
        setCurrentStep('goals');
        break;
      case 'completed':
        setCurrentStep('preferences');
        break;
    }
  };

  const completeOnboarding = () => {
    setOnboardingCompleted(true);
    router.replace('/home');
  };

  const skipOnboarding = () => {
    setOnboardingCompleted(true);
    router.replace('/explore');
  };

  const getProgressValue = () => {
    switch (currentStep) {
      case 'welcome':
        return 0;
      case 'interests':
        return 0.25;
      case 'goals':
        return 0.5;
      case 'preferences':
        return 0.75;
      case 'completed':
        return 1;
      default:
        return 0;
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 'welcome':
        return (
          <View style={styles.welcomeContainer}>
            <Image
              //source={{ uri: 'https://images.pexels.com/photos/7369/startup-photos.jpg' }}
              source={{ uri: './assets/images/startup-photos.jpg' }}
              style={styles.welcomeImage}
            />
            <Text style={[styles.welcomeTitle, { color: colors.text }]}>
              Welcome to ByteMentor
            </Text>
            <Text style={[styles.welcomeSubtitle, { color: colors.textSecondary }]}>
              Your personal guide to software career development
            </Text>
            <Text style={[styles.welcomeDescription, { color: colors.textSecondary }]}>
              We'll help you develop your skills through bite-sized daily learning tailored to your career goals.
            </Text>
          </View>
        );
      case 'interests':
        return (
          <InterestSelection
            selectedInterests={selectedInterests}
            onInterestsChange={setSelectedInterests}
          />
        );
      case 'goals':
        return (
          <GoalSelection
            selectedGoals={selectedGoals}
            onGoalsChange={setSelectedGoals}
          />
        );
      case 'preferences':
        return (
          <LearningPreferences
            learningTime={learningTime}
            onLearningTimeChange={setLearningTime}
          />
        );
      case 'completed':
        return (
          <View style={styles.completedContainer}>
            <Image
              //source={{ uri: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg' }}
              source={{ uri: './assets/images/completed-photo.jpeg' }}
              style={styles.completedImage}
            />
            <Text style={[styles.completedTitle, { color: colors.text }]}>
              You're all set!
            </Text>
            <Text style={[styles.completedSubtitle, { color: colors.textSecondary }]}>
              We've created your personalized learning path
            </Text>
            <View style={styles.completedDetails}>
              <Text style={[styles.completedDetailTitle, { color: colors.text }]}>
                Your learning focus:
              </Text>
              <View style={styles.tagContainer}>
                {selectedInterests.map((interest, index) => (
                  <View 
                    key={index}
                    style={[styles.tag, { backgroundColor: colors.primaryLight }]}
                  >
                    <Text style={[styles.tagText, { color: colors.primary }]}>
                      {interest}
                    </Text>
                  </View>
                ))}
              </View>
              
              <Text style={[styles.completedDetailTitle, { color: colors.text }]}>
                Your daily goal:
              </Text>
              <Text style={[styles.completedDetailText, { color: colors.textSecondary }]}>
                {learningTime} minutes of learning per day
              </Text>
            </View>
          </View>
        );
      default:
        return null;
    }
  };

  const isNextDisabled = () => {
    if (currentStep === 'interests' && selectedInterests.length === 0) {
      return true;
    }
    if (currentStep === 'goals' && selectedGoals.length === 0) {
      return true;
    }
    return false;
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        {currentStep !== 'welcome' && currentStep !== 'completed' && (
          <TouchableOpacity onPress={goToPreviousStep} style={styles.backButton}>
            <Text style={[styles.backButtonText, { color: colors.primary }]}>Back</Text>
          </TouchableOpacity>
        )}
        
        {currentStep !== 'completed' && (
          <TouchableOpacity onPress={skipOnboarding} style={styles.skipButton}>
            <Text style={[styles.skipButtonText, { color: colors.textSecondary }]}>Skip</Text>
          </TouchableOpacity>
        )}
      </View>
      
      <OnboardingProgress progress={getProgressValue()} />
      
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {renderStepContent()}
      </ScrollView>
      
      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.nextButton,
            { backgroundColor: colors.primary },
            isNextDisabled() && { opacity: 0.6 }
          ]}
          onPress={goToNextStep}
          disabled={isNextDisabled()}
        >
          <Text style={[styles.nextButtonText, { color: colors.white }]}>
            {currentStep === 'completed' ? 'Get Started' : 'Continue'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    fontFamily: 'Inter-Medium',
    fontSize: 16,
  },
  skipButton: {
    padding: 8,
  },
  skipButtonText: {
    fontFamily: 'Inter-Medium',
    fontSize: 16,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 16,
  },
  welcomeContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 40,
  },
  welcomeImage: {
    width: 240,
    height: 240,
    borderRadius: 20,
    marginBottom: 32,
  },
  welcomeTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 28,
    textAlign: 'center',
    marginBottom: 16,
  },
  welcomeSubtitle: {
    fontFamily: 'Inter-Medium',
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 16,
  },
  welcomeDescription: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
  completedContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 40,
  },
  completedImage: {
    width: 240,
    height: 160,
    borderRadius: 20,
    marginBottom: 32,
  },
  completedTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 28,
    textAlign: 'center',
    marginBottom: 16,
  },
  completedSubtitle: {
    fontFamily: 'Inter-Medium',
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 32,
  },
  completedDetails: {
    width: '100%',
  },
  completedDetailTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 18,
    marginBottom: 12,
  },
  completedDetailText: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    marginBottom: 24,
  },
  tagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 24,
  },
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 8,
  },
  tagText: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
  },
  footer: {
    padding: 16,
  },
  nextButton: {
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
  },
  nextButtonText: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
  },
});