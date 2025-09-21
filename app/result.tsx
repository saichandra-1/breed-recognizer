import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet, SafeAreaView, Dimensions } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import Header from "./components/Header";

const { width } = Dimensions.get('window');

export default function Result() {
  const { image, breed, confidence, details, features, milkYield, origin } = useLocalSearchParams();
  const router = useRouter();

  const getConfidenceColor = (confidence: string) => {
    const conf = parseFloat(confidence);
    if (conf >= 90) return '#4CAF50';
    if (conf >= 70) return '#FF9800';
    return '#F44336';
  };

  const getConfidenceText = (confidence: string) => {
    const conf = parseFloat(confidence);
    if (conf >= 90) return 'Excellent';
    if (conf >= 70) return 'Good';
    return 'Fair';
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header 
        title="🐃 Breed Analysis" 
        showBackButton={true}
        onBackPress={() => router.back()}
      />
      <ScrollView contentContainerStyle={styles.scrollContent}>

        {/* Image Container */}
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: image as string }}
            style={styles.image}
            resizeMode="cover"
          />
          <View style={styles.imageOverlay}>
            <Text style={styles.imageLabel}>Captured Image</Text>
          </View>
        </View>

        {/* Results Card */}
        <View style={styles.resultsCard}>
          <View style={styles.breedContainer}>
            <Text style={styles.breedLabel}>Identified Breed</Text>
            <Text style={styles.breedName}>{breed}</Text>
          </View>

          <View style={styles.confidenceContainer}>
            <View style={styles.confidenceHeader}>
              <Text style={styles.confidenceLabel}>Confidence Level</Text>
              <Text style={[styles.confidenceText, { color: getConfidenceColor(confidence as string) }]}>
                {getConfidenceText(confidence as string)}
              </Text>
            </View>
            <View style={styles.progressBar}>
              <View 
                style={[
                  styles.progressFill, 
                  { 
                    width: `${confidence}%` as any,
                    backgroundColor: getConfidenceColor(confidence as string)
                  }
                ]} 
              />
            </View>
            <Text style={styles.confidencePercentage}>{confidence}%</Text>
          </View>
        </View>

        {/* Details Card */}
        <View style={styles.detailsCard}>
          <Text style={styles.detailsTitle}>📋 Breed Information</Text>
          <Text style={styles.detailsText}>{details}</Text>
          
          {/* Additional Information */}
          {(milkYield || origin) && (
            <View style={styles.additionalInfo}>
              {milkYield && (
                <View style={styles.infoItem}>
                  <Text style={styles.infoIcon}>🥛</Text>
                  <View style={styles.infoContent}>
                    <Text style={styles.infoLabel}>Milk Yield</Text>
                    <Text style={styles.infoValue}>{milkYield}</Text>
                  </View>
                </View>
              )}
              {origin && (
                <View style={styles.infoItem}>
                  <Text style={styles.infoIcon}>🌍</Text>
                  <View style={styles.infoContent}>
                    <Text style={styles.infoLabel}>Origin</Text>
                    <Text style={styles.infoValue}>{origin}</Text>
                  </View>
                </View>
              )}
            </View>
          )}
          
          {/* Features */}
          {features && (
            <View style={styles.featuresSection}>
              <Text style={styles.featuresTitle}>Key Features</Text>
              <View style={styles.breedFeatures}>
                {typeof features === 'string' && features.split(', ').map((feature, index) => (
                  <View key={index} style={styles.featureItem}>
                    <Text style={styles.featureIcon}>✓</Text>
                    <Text style={styles.featureText}>{feature}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity 
            style={styles.primaryButton} 
            onPress={() => router.replace("/")}
          >
            <Text style={styles.primaryButtonText}>🔁 Try Another Photo</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.secondaryButton} 
            onPress={() => router.back()}
          >
            <Text style={styles.secondaryButtonText}>← Back to Camera</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollContent: {
    paddingBottom: 30,
    paddingTop: 20,
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  image: {
    width: width * 0.8,
    height: width * 0.8,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  imageLabel: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  resultsCard: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  breedContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  breedLabel: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 5,
  },
  breedName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
  },
  confidenceContainer: {
    marginTop: 10,
  },
  confidenceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  confidenceLabel: {
    fontSize: 16,
    color: '#2c3e50',
    fontWeight: '600',
  },
  confidenceText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  confidencePercentage: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
  },
  detailsCard: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  detailsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
  },
  detailsText: {
    fontSize: 16,
    color: '#5a6c7d',
    lineHeight: 24,
    marginBottom: 20,
  },
  additionalInfo: {
    marginBottom: 20,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  infoIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 16,
    color: '#2c3e50',
    fontWeight: '600',
  },
  featuresSection: {
    marginTop: 10,
  },
  featuresTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 10,
  },
  breedFeatures: {
    gap: 8,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 10,
  },
  featureIcon: {
    fontSize: 18,
    marginRight: 12,
  },
  featureText: {
    fontSize: 16,
    color: '#2c3e50',
    fontWeight: '500',
  },
  actionButtons: {
    paddingHorizontal: 20,
    gap: 15,
  },
  primaryButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 16,
    paddingHorizontal: 30,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#4CAF50',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  primaryButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  secondaryButton: {
    backgroundColor: '#6c757d',
    paddingVertical: 16,
    paddingHorizontal: 30,
    borderRadius: 12,
    alignItems: 'center',
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
  },
});
