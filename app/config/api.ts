// API Configuration for Buffalo Breed Recognition
export const API_CONFIG = {
  // Replace this with your actual backend URL
  BASE_URL: 'https://your-backend-api.com',
  
  // API Endpoints
  ENDPOINTS: {
    PREDICT: '/predict',
    HEALTH: '/health',
  },
  
  // Request configuration
  REQUEST_TIMEOUT: 30000, // 30 seconds
  
  // Supported image formats
  SUPPORTED_FORMATS: ['image/jpeg', 'image/png', 'image/jpg'],
  
  // Image processing settings
  IMAGE_SETTINGS: {
    MAX_WIDTH: 1024,
    MAX_HEIGHT: 1024,
    QUALITY: 0.8,
    COMPRESS: true,
  },
};

// Mock data for development/testing
export const MOCK_BREEDS = [
  {
    name: 'Murrah Buffalo',
    description: 'A high-yielding dairy buffalo breed known for its excellent milk production and adaptability to various climatic conditions.',
    features: ['High milk yield', 'Disease resistant', 'Good temperament'],
    milkYield: '2000-3000 liters per lactation',
    origin: 'Haryana, India',
    color: '#4CAF50'
  },
  {
    name: 'Nili-Ravi Buffalo',
    description: 'A dual-purpose buffalo breed valued for both milk and meat production, with distinctive white markings.',
    features: ['Dual purpose', 'Distinctive markings', 'Hardy nature'],
    milkYield: '1800-2500 liters per lactation',
    origin: 'Punjab, India',
    color: '#2196F3'
  },
  {
    name: 'Surti Buffalo',
    description: 'A medium-sized buffalo breed known for its good milk quality and efficient feed conversion.',
    features: ['Medium size', 'Good feed conversion', 'Quality milk'],
    milkYield: '1500-2000 liters per lactation',
    origin: 'Gujarat, India',
    color: '#FF9800'
  },
  {
    name: 'Mehsana Buffalo',
    description: 'A robust buffalo breed known for its strength and ability to work in agricultural fields.',
    features: ['Strong build', 'Work capability', 'Good milk yield'],
    milkYield: '1600-2200 liters per lactation',
    origin: 'Gujarat, India',
    color: '#9C27B0'
  },
  {
    name: 'Jaffarabadi Buffalo',
    description: 'A large-sized buffalo breed known for its massive body and high milk production potential.',
    features: ['Large size', 'High production potential', 'Strong constitution'],
    milkYield: '2000-2800 liters per lactation',
    origin: 'Gujarat, India',
    color: '#F44336'
  }
];

// Helper function to get random mock breed
export const getRandomMockBreed = () => {
  const randomIndex = Math.floor(Math.random() * MOCK_BREEDS.length);
  return MOCK_BREEDS[randomIndex];
};

// Helper function to get breed details by name
export const getBreedDetails = (breedName: string) => {
  return MOCK_BREEDS.find(breed => 
    breed.name.toLowerCase().includes(breedName.toLowerCase())
  ) || MOCK_BREEDS[0];
};
