import React from 'react';
import { View, Text, StyleSheet, StatusBar, Platform } from 'react-native';

interface HeaderProps {
  title?: string;
  showBackButton?: boolean;
  onBackPress?: () => void;
}

export default function Header({ 
  title = "🐃 Buffalo Breed Identifier", 
  showBackButton = false, 
  onBackPress 
}: HeaderProps) {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8f9fa" />
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        {showBackButton && (
          <Text style={styles.backButton} onPress={onBackPress}>
            ← Back
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f8f9fa',
    paddingTop: Platform.OS === 'ios' ? 50 : StatusBar.currentHeight || 0,
    paddingBottom: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    flex: 1,
  },
  backButton: {
    fontSize: 16,
    color: '#3498db',
    fontWeight: '600',
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
});
